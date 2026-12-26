import mongoose from "mongoose";
import User from "../auth/auth.model.js";
import Order from "../orders/orders.model.js";
import Offer from "../offers/offers.model.js";
import { sanitizeUser } from "../auth/auth.controller.js";
import {
  getTodayDateKey,
  pickDailyOfferForUser,
  buildFoodStoryStats,
  buildFoodieQuests,
} from "./profile.loyalty.js";
import {
  saveImageInput,
  deleteStoredImageIfUnused,
} from "../../utils/imageStorage.js";

/* =========================================================
   @desc    Get current user's full profile
   @route   GET /api/profile
   @access  Private
========================================================= */
export const getProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("favorites");
    return res.status(200).json({
      status: "success",
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update profile info, avatar, theme, tasteDna
   @route   PUT /api/profile
   @access  Private
========================================================= */
export const updateProfile = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    const {
      firstName,
      lastName,
      email,
      phone,
      bio,
      profileImage,
      avatar,
      theme,
      foodieTitle,
      tasteDna,
    } = req.body;

    if (email !== undefined) {
      const normalizedEmail = email.trim().toLowerCase();
      if (normalizedEmail !== user.email) {
        const exists = await User.findOne({
          email: normalizedEmail,
          role: user.role,
          _id: { $ne: user._id },
        });
        if (exists) {
          return res.status(409).json({
            status: "fail",
            message: "This email is already in use by another account",
          });
        }
        user.email = normalizedEmail;
      }
    }

    if (phone !== undefined && phone.trim()) {
      const cleanedPhone = phone.replace(/\D/g, "").slice(-10);
      if (cleanedPhone !== user.phone) {
        const exists = await User.findOne({
          phone: cleanedPhone,
          role: user.role,
          _id: { $ne: user._id },
        });
        if (exists) {
          return res.status(409).json({
            status: "fail",
            message: "This phone number is already in use by another account",
          });
        }
        user.phone = cleanedPhone;
      }
    }

    const previousProfileImage = user.profileImage;

    if (firstName !== undefined) user.firstName = firstName.trim();
    if (lastName !== undefined) user.lastName = lastName.trim();
    if (bio !== undefined) user.bio = bio.trim();
    if (profileImage !== undefined) {
      user.profileImage = await saveImageInput(String(profileImage), {
        req,
        folder: "profiles",
        prefix: `user-${user._id}`,
      });
    }
    if (avatar !== undefined) user.avatar = avatar;
    if (theme !== undefined) user.theme = theme;
    if (foodieTitle !== undefined) user.foodieTitle = foodieTitle.trim();
    if (tasteDna && typeof tasteDna === "object") {
      user.tasteDna = { ...user.tasteDna.toObject(), ...tasteDna };
    }

    await user.save();

    if (previousProfileImage && previousProfileImage !== user.profileImage) {
      await deleteStoredImageIfUnused(previousProfileImage);
    }

    return res.status(200).json({
      status: "success",
      message: "Profile information updated successfully",
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update dietary & notification preferences
   @route   PUT /api/profile/preferences
   @access  Private
========================================================= */
export const updatePreferences = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }
    const allowedKeys = [
      "vegOnly",
      "halalOnly",
      "spicyFood",
      "orderNotifications",
      "whatsappAlerts",
      "promotionalEmails",
    ];

    for (const key of allowedKeys) {
      if (req.body[key] !== undefined) {
        user.preferences[key] = Boolean(req.body[key]);
      }
    }

    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Preferences updated successfully",
      preferences: user.preferences,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Change password
   @route   PUT /api/profile/password
   @access  Private
========================================================= */
export const changePassword = async (req, res, next) => {
  try {
    const { currentPassword, newPassword } = req.body;
    const user = await User.findById(req.user._id).select("+password");

    const isMatch = await user.matchPassword(currentPassword);
    if (!isMatch) {
      return res.status(401).json({
        status: "fail",
        message: "Current password is incorrect",
      });
    }

    user.password = newPassword;
    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Password updated successfully",
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get saved delivery addresses
   @route   GET /api/profile/addresses
   @access  Private
========================================================= */
export const getAddresses = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    return res.status(200).json({
      status: "success",
      addresses: user.addresses,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Add a new delivery address
   @route   POST /api/profile/addresses
   @access  Private
========================================================= */
export const addAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const { type, name, phone, address, city, state, pincode, isDefault } =
      req.body;

    const shouldBeDefault = Boolean(isDefault) || user.addresses.length === 0;
    if (shouldBeDefault) {
      user.addresses.forEach((addr) => {
        addr.isDefault = false;
      });
    }

    user.addresses.push({
      type: type || "Home",
      name: name.trim(),
      phone: phone.trim(),
      address: address.trim(),
      city: city.trim(),
      state: state.trim(),
      pincode: pincode.trim(),
      isDefault: shouldBeDefault,
    });

    await user.save();

    return res.status(201).json({
      status: "success",
      message: "Address added successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update a delivery address
   @route   PUT /api/profile/addresses/:addressId
   @access  Private
========================================================= */
export const updateAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const addr = user.addresses.id(req.params.addressId);

    if (!addr) {
      return res.status(404).json({
        status: "fail",
        message: "Address not found",
      });
    }

    const { type, name, phone, address, city, state, pincode, isDefault } =
      req.body;

    if (isDefault) {
      user.addresses.forEach((item) => {
        item.isDefault = false;
      });
    }

    if (type !== undefined) addr.type = type;
    if (name !== undefined) addr.name = name.trim();
    if (phone !== undefined) addr.phone = phone.trim();
    if (address !== undefined) addr.address = address.trim();
    if (city !== undefined) addr.city = city.trim();
    if (state !== undefined) addr.state = state.trim();
    if (pincode !== undefined) addr.pincode = pincode.trim();
    if (isDefault !== undefined) addr.isDefault = Boolean(isDefault);

    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Address updated successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Delete a delivery address
   @route   DELETE /api/profile/addresses/:addressId
   @access  Private
========================================================= */
export const deleteAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const addr = user.addresses.id(req.params.addressId);

    if (!addr) {
      return res.status(404).json({
        status: "fail",
        message: "Address not found",
      });
    }

    const wasDefault = addr.isDefault;
    addr.deleteOne();

    if (wasDefault && user.addresses.length > 0) {
      user.addresses[0].isDefault = true;
    }

    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Address deleted successfully",
      addresses: user.addresses,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Set default delivery address
   @route   PATCH /api/profile/addresses/:addressId/default
   @access  Private
========================================================= */
export const setDefaultAddress = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    const target = user.addresses.id(req.params.addressId);

    if (!target) {
      return res.status(404).json({
        status: "fail",
        message: "Address not found",
      });
    }

    user.addresses.forEach((item) => {
      item.isDefault = item._id.toString() === req.params.addressId;
    });

    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Default address updated",
      addresses: user.addresses,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get user's favorite dishes
   @route   GET /api/profile/favorites
   @access  Private
========================================================= */
export const getFavorites = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id).populate("favorites");
    return res.status(200).json({
      status: "success",
      favorites: user.favorites,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Toggle a dish in user's favorites
   @route   POST /api/profile/favorites/:menuItemId
   @access  Private
========================================================= */
export const toggleFavorite = async (req, res, next) => {
  try {
    const { menuItemId } = req.params;
    if (!mongoose.Types.ObjectId.isValid(menuItemId)) {
      return res.status(400).json({
        status: "fail",
        message: "Invalid menu item ID",
      });
    }

    const user = await User.findById(req.user._id);
    const existingIndex = user.favorites.findIndex(
      (id) => id.toString() === menuItemId
    );

    let action;
    if (existingIndex > -1) {
      user.favorites.splice(existingIndex, 1);
      action = "removed";
    } else {
      user.favorites.push(menuItemId);
      action = "added";
    }

    await user.save();
    await user.populate("favorites");

    // Keep loyalty XP/tier snapshot synced in User document
    const orders = await Order.find({ user: req.user._id }).populate("items.menuItem", "category type");
    const quests = buildFoodieQuests(user, orders);
    user.loyalty = quests.summary;
    await user.save();

    return res.status(200).json({
      status: "success",
      message: `Dish ${action} ${action === "added" ? "to" : "from"} favorites`,
      action,
      favorites: user.favorites,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get saved cart items from User document
   @route   GET /api/profile/cart
   @access  Private
========================================================= */
export const getCart = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ status: "fail", message: "User not found" });
    }
    return res.status(200).json({
      status: "success",
      cart: user.cart || [],
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Sync/save cart items inside User document
   @route   PUT /api/profile/cart
   @access  Private
========================================================= */
export const syncCart = async (req, res, next) => {
  try {
    const user = await User.findById(req.user._id);
    if (!user) {
      return res.status(404).json({ status: "fail", message: "User not found" });
    }

    const rawItems = Array.isArray(req.body?.items) ? req.body.items : [];
    const validItems = rawItems.filter(
      (item) => item && item.name && Number(item.quantity) > 0
    );

    user.cart = await Promise.all(
      validItems.map(async (item) => {
        const rawId = String(item._id || item.menuItem || item.id || "");
        const resolvedImage =
          item.image && String(item.image).trim().toLowerCase().startsWith("data:")
            ? await saveImageInput(item.image, {
                req,
                folder: "menu",
                prefix: String(item.name),
              })
            : item.image || "";

        return {
          menuItem: mongoose.Types.ObjectId.isValid(rawId) ? rawId : null,
          id: rawId || String(item.name),
          name: String(item.name).trim(),
          price: Math.max(0, Number(item.price) || 0),
          quantity: Math.max(1, Math.floor(Number(item.quantity) || 1)),
          image: resolvedImage,
          category: item.category || "",
          type: item.type || "veg",
        };
      })
    );

    await user.save();

    return res.status(200).json({
      status: "success",
      cart: user.cart,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get computed Food Story stats, Foodie Quests & Daily Scratch Card
   @route   GET /api/profile/loyalty
   @access  Private
========================================================= */
export const getLoyaltyData = async (req, res, next) => {
  try {
    const [user, orders, activeOffers] = await Promise.all([
      User.findById(req.user._id),
      Order.find({ user: req.user._id })
        .populate("items.menuItem", "category type")
        .sort({ createdAt: -1 }),
      Offer.find({ status: "active" }).sort({ featured: -1, createdAt: 1 }),
    ]);

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    const todayKey = getTodayDateKey();
    const claimedToday =
      user.dailyScratch?.claimedDate === todayKey && Boolean(user.dailyScratch?.code);

    const pickedOffer = pickDailyOfferForUser(user._id, todayKey, activeOffers);
    const scratchCard = claimedToday
      ? {
          available: true,
          isRevealed: true,
          claimedDate: user.dailyScratch.claimedDate,
          voucherCode: user.dailyScratch.code,
          voucherDiscount: user.dailyScratch.discount,
          minimum: user.dailyScratch.minimum,
          offerId: user.dailyScratch.offerId,
        }
      : pickedOffer
        ? {
            available: true,
            isRevealed: false,
            claimedDate: todayKey,
            ...pickedOffer,
          }
        : {
            available: false,
            isRevealed: false,
            claimedDate: todayKey,
            voucherCode: "",
            voucherDiscount: "",
            minimum: "",
            offerId: null,
          };

    const foodStory = buildFoodStoryStats(orders);
    const quests = buildFoodieQuests(user, orders);

    // Keep loyalty snapshot synced in User document
    user.loyalty = quests.summary;
    await user.save();

    return res.status(200).json({
      status: "success",
      foodStory,
      quests,
      scratchCard,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Claim today's Daily Mystery Scratch Card in MongoDB
   @route   POST /api/profile/scratch/claim
   @access  Private
========================================================= */
export const claimDailyScratch = async (req, res, next) => {
  try {
    const [user, activeOffers] = await Promise.all([
      User.findById(req.user._id),
      Offer.find({ status: "active" }).sort({ featured: -1, createdAt: 1 }),
    ]);

    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "User not found",
      });
    }

    const todayKey = getTodayDateKey();
    if (user.dailyScratch?.claimedDate === todayKey && user.dailyScratch?.code) {
      return res.status(200).json({
        status: "success",
        message: "Daily scratch reward already claimed today",
        scratchCard: {
          isRevealed: true,
          claimedDate: user.dailyScratch.claimedDate,
          voucherCode: user.dailyScratch.code,
          voucherDiscount: user.dailyScratch.discount,
          minimum: user.dailyScratch.minimum,
          offerId: user.dailyScratch.offerId,
        },
      });
    }

    const picked = pickDailyOfferForUser(user._id, todayKey, activeOffers);
    if (!picked) {
      return res.status(404).json({
        status: "fail",
        message: "No active promotional offers are available to claim right now.",
      });
    }

    user.dailyScratch = {
      claimedDate: todayKey,
      code: picked.voucherCode,
      discount: picked.voucherDiscount,
      minimum: picked.minimum,
      offerId: picked.offerId || null,
      claimedAt: new Date(),
    };
    await user.save();

    return res.status(200).json({
      status: "success",
      message: "Daily mystery scratch reward claimed!",
      scratchCard: {
        available: true,
        isRevealed: true,
        claimedDate: todayKey,
        voucherCode: picked.voucherCode,
        voucherDiscount: picked.voucherDiscount,
        minimum: picked.minimum,
        offerId: picked.offerId,
      },
    });
  } catch (error) {
    next(error);
  }
};
