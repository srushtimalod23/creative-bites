/* =========================================================
   OFFERS & COUPONS VALIDATION MIDDLEWARES
========================================================= */

export const validateOffer = (req, res, next) => {
  const { title, code, discountType, discountValue, maxDiscountCap, minOrder, usageLimit } = req.body;
  const isUpdate = req.method === "PUT" || req.method === "PATCH";

  if (!isUpdate || title !== undefined) {
    if (!title || !String(title).trim()) {
      return res.status(400).json({
        status: "fail",
        message: "Offer title is required",
      });
    }
  }

  if (!isUpdate || code !== undefined) {
    const cleanCode = String(code || "").trim().toUpperCase();
    if (!cleanCode) {
      return res.status(400).json({
        status: "fail",
        message: "Coupon code is required",
      });
    }
    if (!/^[A-Z0-9_-]{3,24}$/.test(cleanCode)) {
      return res.status(400).json({
        status: "fail",
        message: "Coupon code must be 3-24 characters using only letters, numbers, - or _",
      });
    }
  }

  if (
    discountType !== undefined &&
    !["percent", "flat", "delivery", "bogo"].includes(discountType)
  ) {
    return res.status(400).json({
      status: "fail",
      message: "Invalid discountType. Allowed: percent, flat, delivery, bogo",
    });
  }

  const effectiveType = discountType || "percent";
  if (discountValue !== undefined) {
    const numVal = Number(discountValue);
    if (Number.isNaN(numVal) || numVal < 0) {
      return res.status(400).json({
        status: "fail",
        message: "Discount value cannot be negative",
      });
    }
    if (effectiveType === "percent" && (numVal < 1 || numVal > 100)) {
      return res.status(400).json({
        status: "fail",
        message: "Percentage discount must be between 1% and 100%",
      });
    }
    if (effectiveType === "flat" && numVal < 1) {
      return res.status(400).json({
        status: "fail",
        message: "Flat discount amount must be at least ₹1",
      });
    }
  }

  if (minOrder !== undefined && (Number.isNaN(Number(minOrder)) || Number(minOrder) < 0)) {
    return res.status(400).json({
      status: "fail",
      message: "Minimum order amount cannot be negative",
    });
  }

  if (
    maxDiscountCap !== undefined &&
    (Number.isNaN(Number(maxDiscountCap)) || Number(maxDiscountCap) < 0)
  ) {
    return res.status(400).json({
      status: "fail",
      message: "Max discount cap cannot be negative",
    });
  }

  if (usageLimit !== undefined && (Number.isNaN(Number(usageLimit)) || Number(usageLimit) < 1)) {
    return res.status(400).json({
      status: "fail",
      message: "Total claims limit must be at least 1",
    });
  }

  next();
};

export const validateApplyCoupon = (req, res, next) => {
  const { code, subtotal } = req.body;

  if (!code || !String(code).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Please provide a coupon code",
    });
  }

  if (subtotal !== undefined && (Number.isNaN(Number(subtotal)) || Number(subtotal) < 0)) {
    return res.status(400).json({
      status: "fail",
      message: "Invalid subtotal amount",
    });
  }

  next();
};
