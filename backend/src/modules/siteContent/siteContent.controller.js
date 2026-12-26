import { SiteContent, NewsletterSubscriber } from "./siteContent.model.js";
import { recordAdminAudit } from "../admin/admin.model.js";
import {
  saveImageInput,
  deleteStoredImageIfUnused,
} from "../../utils/imageStorage.js";

const SITE_SECTIONS = [
  "navbar",
  "hero",
  "menuSection",
  "offersSection",
  "whySection",
  "promoBanner",
  "testimonials",
  "appPromo",
  "footer",
];

const isPlainObject = (val) =>
  Boolean(val) && typeof val === "object" && !Array.isArray(val);

const deepMergeObjects = (base, patch) => {
  const result = { ...base };
  for (const [key, value] of Object.entries(patch || {})) {
    if (value === undefined) continue;
    if (isPlainObject(value) && isPlainObject(result[key])) {
      result[key] = deepMergeObjects(result[key], value);
    } else {
      result[key] = value;
    }
  }
  return result;
};

/**
 * Ensure singleton SiteContent document exists in `site_contents` collection
 * and backfill any sections not yet persisted in MongoDB.
 */
export const getOrCreateSiteContent = async () => {
  let doc = await SiteContent.findOne({ key: "default" });
  if (!doc) {
    doc = await SiteContent.create({ key: "default" });
    return doc;
  }

  const rawDoc = await SiteContent.collection.findOne({ _id: doc._id });
  let needsSave = false;
  for (const section of SITE_SECTIONS) {
    if (!rawDoc?.[section]) {
      doc.markModified(section);
      needsSave = true;
    }
  }
  if (needsSave) {
    await doc.save();
  }

  return doc;
};

/* =========================================================
   @desc    Get all Home, Navbar, Menu headers, Offers headers & Footer content
   @route   GET /api/site-content
   @access  Public
========================================================= */
export const getSiteContent = async (req, res, next) => {
  try {
    const siteContent = await getOrCreateSiteContent();
    return res.status(200).json({
      status: "success",
      siteContent,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update Home / Navbar / Menu / Footer content in MongoDB
   @route   PUT /api/site-content
   @access  Admin
========================================================= */
export const updateSiteContent = async (req, res, next) => {
  try {
    const siteContent = await getOrCreateSiteContent();
    const current = siteContent.toObject();
    const body = req.body || {};

    const previousImages = [
      current.hero?.featuredItem?.imageUrl,
      current.promoBanner?.imageUrl,
      current.appPromo?.mockup?.featuredItem?.imageUrl,
    ];

    const updated = {};
    for (const section of SITE_SECTIONS) {
      if (isPlainObject(body[section])) {
        updated[section] = deepMergeObjects(current[section] || {}, body[section]);
      }
    }

    if (updated.hero?.featuredItem?.imageUrl !== undefined) {
      updated.hero.featuredItem.imageUrl = await saveImageInput(
        updated.hero.featuredItem.imageUrl,
        { req, folder: "restaurant", prefix: "hero-featured" }
      );
    }

    if (updated.promoBanner?.imageUrl !== undefined) {
      updated.promoBanner.imageUrl = await saveImageInput(
        updated.promoBanner.imageUrl,
        { req, folder: "restaurant", prefix: "promo-banner" }
      );
    }

    if (updated.appPromo?.mockup?.featuredItem?.imageUrl !== undefined) {
      updated.appPromo.mockup.featuredItem.imageUrl = await saveImageInput(
        updated.appPromo.mockup.featuredItem.imageUrl,
        { req, folder: "restaurant", prefix: "app-promo" }
      );
    }

    for (const [section, value] of Object.entries(updated)) {
      siteContent[section] = value;
      siteContent.markModified(section);
    }

    await siteContent.save();

    const nextImages = [
      siteContent.hero?.featuredItem?.imageUrl,
      siteContent.promoBanner?.imageUrl,
      siteContent.appPromo?.mockup?.featuredItem?.imageUrl,
    ];
    for (let i = 0; i < previousImages.length; i += 1) {
      if (previousImages[i] && previousImages[i] !== nextImages[i]) {
        await deleteStoredImageIfUnused(previousImages[i]);
      }
    }

    await recordAdminAudit(req, "SITE_CONTENT_UPDATED", "site_contents", {
      sections: Object.keys(updated),
    });

    return res.status(200).json({
      status: "success",
      message: "Site content updated successfully",
      siteContent,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Subscribe an email to the footer newsletter
   @route   POST /api/site-content/newsletter
   @access  Public
========================================================= */
export const subscribeNewsletter = async (req, res, next) => {
  try {
    const email = String(req.body?.email || "").trim().toLowerCase();
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

    if (!email || !emailRegex.test(email)) {
      return res.status(400).json({
        status: "fail",
        message: "Please enter a valid email address.",
      });
    }

    const existing = await NewsletterSubscriber.findOne({ email });
    if (existing) {
      return res.status(200).json({
        status: "success",
        alreadySubscribed: true,
        message: "You're already subscribed to CraveBite updates!",
        subscriber: existing,
      });
    }

    const subscriber = await NewsletterSubscriber.create({
      email,
      source: String(req.body?.source || "footer").trim() || "footer",
    });

    return res.status(201).json({
      status: "success",
      alreadySubscribed: false,
      message: "Subscribed successfully! Watch your inbox for deals.",
      subscriber,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get all newsletter subscribers
   @route   GET /api/site-content/newsletter
   @access  Admin
========================================================= */
export const getNewsletterSubscribers = async (req, res, next) => {
  try {
    const subscribers = await NewsletterSubscriber.find().sort({ createdAt: -1 });
    return res.status(200).json({
      status: "success",
      count: subscribers.length,
      subscribers,
    });
  } catch (error) {
    next(error);
  }
};
