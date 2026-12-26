import Restaurant from "./restaurant.model.js";
import { recordAdminAudit } from "../admin/admin.model.js";
import {
  saveImageInput,
  deleteStoredImageIfUnused,
} from "../../utils/imageStorage.js";

const logRestaurantAudit = async (req, action, details = {}) => {
  await recordAdminAudit(req, action, "restaurants", details);
};

// Ensure singleton restaurant document always exists (and backfill whySection if missing in DB)
export const getOrCreateRestaurant = async () => {
  let doc = await Restaurant.findOne({ key: "default" });
  if (!doc) {
    doc = await Restaurant.create({ key: "default" });
    return doc;
  }

  const rawDoc = await Restaurant.collection.findOne(
    { _id: doc._id },
    { projection: { whySection: 1 } }
  );
  if (!rawDoc?.whySection) {
    doc.markModified("whySection");
    await doc.save();
  }

  return doc;
};

/* =========================================================
   @desc    Get restaurant profile, settings and whySection
   @route   GET /api/restaurant
   @access  Public
========================================================= */
export const getRestaurant = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    return res.status(200).json({
      status: "success",
      profile: restaurant.profile,
      settings: restaurant.settings,
      whySection: restaurant.whySection,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update restaurant profile
   @route   PUT /api/restaurant/profile
   @access  Admin
========================================================= */
export const updateRestaurantProfile = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    const currentProfile = restaurant.profile.toObject();
    const previousBanner = currentProfile.bannerImage;
    const previousLogo = currentProfile.logoImage;

    const nextPayload = { ...req.body };
    if (req.body.bannerImage !== undefined) {
      nextPayload.bannerImage = await saveImageInput(req.body.bannerImage, {
        req,
        folder: "restaurant",
        prefix: "banner",
      });
    }
    if (req.body.logoImage !== undefined) {
      nextPayload.logoImage = await saveImageInput(req.body.logoImage, {
        req,
        folder: "restaurant",
        prefix: "logo",
      });
    }

    const updatedProfile = {
      ...currentProfile,
      ...nextPayload,
      socialLinks: {
        ...currentProfile.socialLinks,
        ...(req.body.socialLinks || {}),
      },
    };

    restaurant.profile = updatedProfile;
    await restaurant.save();

    if (previousBanner && previousBanner !== restaurant.profile.bannerImage) {
      await deleteStoredImageIfUnused(previousBanner);
    }
    if (previousLogo && previousLogo !== restaurant.profile.logoImage) {
      await deleteStoredImageIfUnused(previousLogo);
    }
    await logRestaurantAudit(req, "RESTAURANT_PROFILE_UPDATED", {
      name: restaurant.profile.name,
    });

    return res.status(200).json({
      status: "success",
      message: "Restaurant profile updated successfully",
      profile: restaurant.profile,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update restaurant operational settings
   @route   PUT /api/restaurant/settings
   @access  Admin
========================================================= */
export const updateRestaurantSettings = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    const currentSettings = restaurant.settings.toObject();

    restaurant.settings = {
      ...currentSettings,
      ...req.body,
    };
    await restaurant.save();
    await logRestaurantAudit(req, "RESTAURANT_SETTINGS_UPDATED", {
      acceptingOrders: restaurant.settings.acceptingOrders,
      gstPercentage: restaurant.settings.gstPercentage,
    });

    return res.status(200).json({
      status: "success",
      message: "Restaurant settings updated successfully",
      settings: restaurant.settings,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Toggle accepting orders status
   @route   PATCH /api/restaurant/toggle-orders
   @access  Admin
========================================================= */
export const toggleAcceptingOrders = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    const nextState =
      req.body?.acceptingOrders !== undefined
        ? Boolean(req.body.acceptingOrders)
        : !restaurant.settings.acceptingOrders;

    restaurant.settings.acceptingOrders = nextState;
    await restaurant.save();
    await logRestaurantAudit(req, "RESTAURANT_ACCEPTING_ORDERS_TOGGLED", {
      acceptingOrders: nextState,
    });

    return res.status(200).json({
      status: "success",
      message: nextState
        ? "Restaurant is now accepting live orders"
        : "Restaurant has paused incoming orders",
      acceptingOrders: restaurant.settings.acceptingOrders,
      settings: restaurant.settings,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get "Why CraveBite" homepage section content
   @route   GET /api/restaurant/why-section
   @access  Public
========================================================= */
export const getWhySection = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    return res.status(200).json({
      status: "success",
      whySection: restaurant.whySection,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update "Why CraveBite" homepage section content
   @route   PUT /api/restaurant/why-section
   @access  Admin
========================================================= */
export const updateWhySection = async (req, res, next) => {
  try {
    const restaurant = await getOrCreateRestaurant();
    const current = restaurant.whySection?.toObject
      ? restaurant.whySection.toObject()
      : restaurant.whySection || {};

    const nextWhy = { ...current };

    for (const key of [
      "badge",
      "headingPrefix",
      "headingHighlight",
      "description",
    ]) {
      if (req.body[key] !== undefined) {
        nextWhy[key] = String(req.body[key]).trim();
      }
    }

    if (req.body.stats !== undefined) {
      if (!Array.isArray(req.body.stats)) {
        return res.status(400).json({
          status: "fail",
          message: "stats must be an array of { value, label }",
        });
      }
      const cleanedStats = req.body.stats.map((item) => ({
        value: String(item?.value || "").trim(),
        label: String(item?.label || "").trim(),
      }));
      if (cleanedStats.some((s) => !s.value || !s.label)) {
        return res.status(400).json({
          status: "fail",
          message: "Each stat requires both a value and a label",
        });
      }
      nextWhy.stats = cleanedStats;
    }

    if (req.body.features !== undefined) {
      if (!Array.isArray(req.body.features)) {
        return res.status(400).json({
          status: "fail",
          message: "features must be an array of highlight cards",
        });
      }
      const cleanedFeatures = req.body.features.map((item) => ({
        icon: String(item?.icon || "sparkles").trim(),
        badge: String(item?.badge || "").trim(),
        title: String(item?.title || "").trim(),
        description: String(item?.description || "").trim(),
      }));
      if (cleanedFeatures.some((f) => !f.title || !f.description)) {
        return res.status(400).json({
          status: "fail",
          message: "Each feature card requires both a title and a description",
        });
      }
      nextWhy.features = cleanedFeatures;
    }

    restaurant.whySection = nextWhy;
    await restaurant.save();
    await logRestaurantAudit(req, "RESTAURANT_WHY_SECTION_UPDATED", {
      statsCount: restaurant.whySection.stats.length,
      featuresCount: restaurant.whySection.features.length,
    });

    return res.status(200).json({
      status: "success",
      message: "Why section updated successfully",
      whySection: restaurant.whySection,
    });
  } catch (error) {
    next(error);
  }
};
