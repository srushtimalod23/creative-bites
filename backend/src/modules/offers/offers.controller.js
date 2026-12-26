import mongoose from "mongoose";
import Offer from "./offers.model.js";
import Order from "../orders/orders.model.js";
import { recordAdminAudit } from "../admin/admin.model.js";

const logOfferAudit = async (req, action, details = {}) => {
  await recordAdminAudit(req, action, "offers", details);
};

// Shared helper to compute discount for an offer & order subtotal
export const computeOfferDiscount = (offer, subtotal = 0, deliveryFee = 40) => {
  if (!offer) {
    return { valid: false, message: "Coupon code not found", discountAmount: 0 };
  }

  if (offer.status === "paused") {
    return {
      valid: false,
      message: `Offer ${offer.code} is currently paused`,
      discountAmount: 0,
    };
  }

  if (offer.usageLimit > 0 && offer.usedCount >= offer.usageLimit) {
    return {
      valid: false,
      message: `Offer ${offer.code} has reached its usage limit`,
      discountAmount: 0,
    };
  }

  if (subtotal < offer.minOrder) {
    return {
      valid: false,
      message: `Minimum order of ₹${offer.minOrder} required for ${offer.code}`,
      discountAmount: 0,
    };
  }

  let discountAmount = 0;
  if (offer.discountType === "percent") {
    const rawDiscount = Math.round((subtotal * offer.discountValue) / 100);
    discountAmount =
      offer.maxDiscountCap > 0
        ? Math.min(rawDiscount, offer.maxDiscountCap)
        : rawDiscount;
  } else if (offer.discountType === "bogo") {
    const pct = offer.discountValue > 0 ? offer.discountValue : 50;
    const rawDiscount = Math.round((subtotal * pct) / 100);
    discountAmount =
      offer.maxDiscountCap > 0
        ? Math.min(rawDiscount, offer.maxDiscountCap)
        : rawDiscount;
  } else if (offer.discountType === "flat") {
    discountAmount = Math.min(offer.discountValue, subtotal);
  } else if (offer.discountType === "delivery") {
    discountAmount = Math.min(offer.discountValue || deliveryFee, deliveryFee);
  }

  return {
    valid: true,
    discountAmount,
    message: `Coupon ${offer.code} applied! You save ₹${discountAmount}`,
  };
};

// Enforce both base rules and per-user redemption limits
export const validateOfferForUser = async (
  offer,
  userId,
  subtotal = 0,
  deliveryFee = 40
) => {
  const baseResult = computeOfferDiscount(offer, subtotal, deliveryFee);
  if (!baseResult.valid || !userId) {
    return baseResult;
  }

  const limitRule = offer.userLimit || "Unlimited";
  if (limitRule === "First order only") {
    const existingOrders = await Order.countDocuments({
      user: userId,
      status: { $ne: "CANCELLED" },
    });
    if (existingOrders > 0) {
      return {
        valid: false,
        message: `${offer.code} is valid on your first order only`,
        discountAmount: 0,
      };
    }
  } else if (limitRule === "1 per user" || limitRule === "2 per user") {
    const maxUses = limitRule === "2 per user" ? 2 : 1;
    const userUses = await Order.countDocuments({
      user: userId,
      couponCode: offer.code,
      status: { $ne: "CANCELLED" },
    });
    if (userUses >= maxUses) {
      return {
        valid: false,
        message: `You have already used ${offer.code} (${limitRule})`,
        discountAmount: 0,
      };
    }
  } else if (limitRule === "Once per day") {
    const startOfDay = new Date();
    startOfDay.setHours(0, 0, 0, 0);
    const todayUses = await Order.countDocuments({
      user: userId,
      couponCode: offer.code,
      status: { $ne: "CANCELLED" },
      createdAt: { $gte: startOfDay },
    });
    if (todayUses >= 1) {
      return {
        valid: false,
        message: `${offer.code} can only be used once per day`,
        discountAmount: 0,
      };
    }
  }

  return baseResult;
};

// Auto-generate display discount label consistently from discount model
const formatDiscountLabel = (type, value) => {
  if (type === "percent") return `${value}% OFF`;
  if (type === "flat") return `₹${value} OFF`;
  if (type === "delivery") return "FREE DELIVERY";
  if (type === "bogo") return "BUY 1 GET 1";
  return `${value}% OFF`;
};

const normalizeOfferValues = (body = {}, current = {}) => {
  const discountType = body.discountType ?? current.discountType ?? "percent";
  let discountValue = Number(body.discountValue ?? current.discountValue ?? 0);
  let maxDiscountCap = Number(body.maxDiscountCap ?? current.maxDiscountCap ?? 0);
  const minOrder = Math.max(0, Number(body.minOrder ?? current.minOrder ?? 0));

  if (discountType === "delivery") {
    discountValue = 40;
    maxDiscountCap = 0;
  } else if (discountType === "bogo") {
    discountValue = 50;
  } else if (discountType === "flat") {
    maxDiscountCap = 0;
  }

  return {
    discountType,
    discountValue,
    maxDiscountCap: Math.max(0, maxDiscountCap),
    minOrder,
    discount: formatDiscountLabel(discountType, discountValue),
    minimum: minOrder > 0 ? `Min. order ₹${minOrder}` : "No minimum",
  };
};

/* =========================================================
   @desc    Get offers (supports filtering)
   @route   GET /api/offers
   @access  Public
========================================================= */
export const getOffers = async (req, res, next) => {
  try {
    const { status, featured, discountType, search } = req.query;
    const filter = {};

    if (status && status !== "all") {
      filter.status = status;
    }

    if (featured === "true") {
      filter.featured = true;
    }

    if (discountType && discountType !== "all") {
      filter.discountType = discountType;
    }

    if (search && search.trim()) {
      const regex = new RegExp(search.trim(), "i");
      filter.$or = [
        { title: regex },
        { code: regex },
        { tag: regex },
        { description: regex },
      ];
    }

    const offers = await Offer.find(filter).sort({ featured: -1, createdAt: -1 });

    return res.status(200).json({
      status: "success",
      count: offers.length,
      offers,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Validate a coupon code for checkout
   @route   POST /api/offers/validate
   @access  Public
========================================================= */
export const validateCouponCode = async (req, res, next) => {
  try {
    const { code, subtotal = 0, deliveryFee = 40 } = req.body;
    const cleanCode = String(code).trim().toUpperCase();

    const offer = await Offer.findOne({ code: cleanCode });
    const result = await validateOfferForUser(
      offer,
      req.user?._id || null,
      Number(subtotal),
      Number(deliveryFee)
    );

    if (!result.valid) {
      return res.status(400).json({
        status: "fail",
        message: result.message,
      });
    }

    return res.status(200).json({
      status: "success",
      message: result.message,
      discountAmount: result.discountAmount,
      offer,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Create a new offer
   @route   POST /api/offers
   @access  Admin
========================================================= */
export const createOffer = async (req, res, next) => {
  try {
    const cleanCode = req.body.code.trim().toUpperCase();
    const existing = await Offer.findOne({ code: cleanCode });

    if (existing) {
      return res.status(409).json({
        status: "fail",
        message: `Coupon code "${cleanCode}" already exists`,
      });
    }

    const normalized = normalizeOfferValues(req.body);

    const offer = await Offer.create({
      tag: (req.body.tag || "LIMITED TIME").trim().toUpperCase(),
      title: req.body.title.trim(),
      description: req.body.description?.trim() || "",
      code: cleanCode,
      discount: normalized.discount,
      discountType: normalized.discountType,
      discountValue: normalized.discountValue,
      maxDiscountCap: normalized.maxDiscountCap,
      minOrder: normalized.minOrder,
      minimum: normalized.minimum,
      timing: req.body.timing?.trim() || "Limited time",
      usageLimit: Math.max(1, Number(req.body.usageLimit ?? 100)),
      usedCount: 0,
      userLimit: req.body.userLimit || "1 per user",
      status: req.body.status === "paused" ? "paused" : "active",
      featured: Boolean(req.body.featured),
      iconName: req.body.iconName || "percent",
    });

    await logOfferAudit(req, "OFFER_CREATED", { id: offer._id, code: offer.code });

    return res.status(201).json({
      status: "success",
      message: `Created new offer "${offer.code}" successfully`,
      offer,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Update an offer
   @route   PUT /api/offers/:id
   @access  Admin
========================================================= */
export const updateOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "fail", message: "Invalid offer ID" });
    }

    const offer = await Offer.findById(id);
    if (!offer) {
      return res.status(404).json({ status: "fail", message: "Offer not found" });
    }

    if (req.body.code !== undefined) {
      const cleanCode = req.body.code.trim().toUpperCase();
      if (cleanCode !== offer.code) {
        const duplicate = await Offer.findOne({ code: cleanCode });
        if (duplicate) {
          return res.status(409).json({
            status: "fail",
            message: `Coupon code "${cleanCode}" already exists`,
          });
        }
        offer.code = cleanCode;
      }
    }

    const normalized = normalizeOfferValues(req.body, offer);

    if (req.body.tag !== undefined) offer.tag = req.body.tag.trim().toUpperCase();
    if (req.body.title !== undefined) offer.title = req.body.title.trim();
    if (req.body.description !== undefined) offer.description = req.body.description.trim();
    if (req.body.timing !== undefined) offer.timing = req.body.timing.trim() || "Limited time";
    if (req.body.usageLimit !== undefined) offer.usageLimit = Math.max(1, Number(req.body.usageLimit));
    if (req.body.userLimit !== undefined) offer.userLimit = req.body.userLimit;
    if (req.body.status !== undefined) offer.status = req.body.status === "paused" ? "paused" : "active";
    if (req.body.featured !== undefined) offer.featured = Boolean(req.body.featured);
    if (req.body.iconName !== undefined) offer.iconName = req.body.iconName;

    offer.discountType = normalized.discountType;
    offer.discountValue = normalized.discountValue;
    offer.maxDiscountCap = normalized.maxDiscountCap;
    offer.minOrder = normalized.minOrder;
    offer.discount = normalized.discount;
    offer.minimum = normalized.minimum;

    await offer.save();
    await logOfferAudit(req, "OFFER_UPDATED", { id: offer._id, code: offer.code });

    return res.status(200).json({
      status: "success",
      message: `Updated offer "${offer.code}" successfully`,
      offer,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Toggle offer active/paused status
   @route   PATCH /api/offers/:id/status
   @access  Admin
========================================================= */
export const toggleOfferStatus = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "fail", message: "Invalid offer ID" });
    }

    const offer = await Offer.findById(id);
    if (!offer) {
      return res.status(404).json({ status: "fail", message: "Offer not found" });
    }

    offer.status =
      req.body?.status && ["active", "paused"].includes(req.body.status)
        ? req.body.status
        : offer.status === "paused"
          ? "active"
          : "paused";

    await offer.save();
    await logOfferAudit(req, "OFFER_STATUS_TOGGLED", {
      id: offer._id,
      code: offer.code,
      status: offer.status,
    });

    return res.status(200).json({
      status: "success",
      message: `Offer ${offer.code} is now ${offer.status === "active" ? "Active" : "Paused"}`,
      offer,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Toggle offer featured on homepage
   @route   PATCH /api/offers/:id/featured
   @access  Admin
========================================================= */
export const toggleOfferFeatured = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "fail", message: "Invalid offer ID" });
    }

    const offer = await Offer.findById(id);
    if (!offer) {
      return res.status(404).json({ status: "fail", message: "Offer not found" });
    }

    offer.featured =
      req.body?.featured !== undefined ? Boolean(req.body.featured) : !offer.featured;
    await offer.save();
    await logOfferAudit(req, "OFFER_FEATURED_TOGGLED", {
      id: offer._id,
      code: offer.code,
      featured: offer.featured,
    });

    return res.status(200).json({
      status: "success",
      message: `Offer ${offer.code} ${offer.featured ? "pinned to" : "unpinned from"} Homepage`,
      offer,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Delete an offer
   @route   DELETE /api/offers/:id
   @access  Admin
========================================================= */
export const deleteOffer = async (req, res, next) => {
  try {
    const { id } = req.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ status: "fail", message: "Invalid offer ID" });
    }

    const offer = await Offer.findByIdAndDelete(id);
    if (!offer) {
      return res.status(404).json({ status: "fail", message: "Offer not found" });
    }

    await logOfferAudit(req, "OFFER_DELETED", { id: offer._id, code: offer.code });

    return res.status(200).json({
      status: "success",
      message: `Deleted offer "${offer.code}"`,
    });
  } catch (error) {
    next(error);
  }
};
