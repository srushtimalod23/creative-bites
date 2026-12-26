export const TAG_PRESETS = [
  "LIMITED TIME",
  "FIRST ORDER",
  "WEEKEND",
  "BIG SAVING",
  "EXTRA DEAL",
  "LATE NIGHT",
  "DESSERTS",
  "NEW USER",
  "FESTIVAL SPECIAL",
  "CHEF PICKS",
];

export const USER_LIMIT_OPTIONS = [
  "1 per user",
  "2 per user",
  "First order only",
  "Once per day",
  "Unlimited",
];

export const DEFAULT_OFFER_FORM = {
  title: "",
  code: "",
  tag: "LIMITED TIME",
  discount: "20% OFF",
  discountType: "percent",
  discountValue: 20,
  maxDiscountCap: 150,
  minOrder: 199,
  minimum: "Min. order ₹199",
  timing: "Limited time",
  usageLimit: 100,
  usedCount: 0,
  userLimit: "1 per user",
  description: "",
  status: "active",
  featured: true,
  iconName: "percent",
};

// Simulator matching backend computeOfferDiscount math
export const calculateSimulatedDiscount = (formData, subtotal) => {
  const amount = Number(subtotal) || 0;
  const minOrderVal = Number(formData.minOrder) || 0;
  if (minOrderVal > 0 && amount < minOrderVal) {
    return {
      applied: 0,
      payable: amount,
      reason: `Cart subtotal (₹${amount}) is below the required minimum order threshold of ₹${minOrderVal}.`,
      capApplied: false,
      qualified: false,
    };
  }

  let discount = 0;
  let capApplied = false;

  if (formData.discountType === "percent" || formData.discountType === "bogo") {
    const pct =
      formData.discountType === "bogo"
        ? Number(formData.discountValue) || 50
        : Number(formData.discountValue) || 0;
    const rawDiscount = Math.round((amount * pct) / 100);
    const maxCap = Number(formData.maxDiscountCap) || 0;
    if (maxCap > 0 && rawDiscount > maxCap) {
      discount = maxCap;
      capApplied = true;
    } else {
      discount = rawDiscount;
    }
  } else if (formData.discountType === "flat") {
    discount = Math.min(amount, Number(formData.discountValue) || 0);
  } else if (formData.discountType === "delivery") {
    discount = 40;
  }

  return {
    applied: Math.round(discount),
    payable: Math.max(0, Math.round(amount - discount)),
    reason: capApplied
      ? `Capped at max discount safeguard of ₹${formData.maxDiscountCap}.`
      : formData.discountType === "delivery"
        ? "Saves ₹40 standard delivery fee at checkout!"
        : `Full ${formData.discount} applied successfully!`,
    capApplied,
    qualified: true,
  };
};

// Generate Random Code helper
export const generateRandomCode = () => {
  const prefixes = ["CRAVE", "TASTE", "YUMMY", "FEAST", "BITE", "SUPER", "CHEF"];
  const numbers = [20, 25, 30, 40, 50, 100, 150, 200];
  const prefix = prefixes[Math.floor(Math.random() * prefixes.length)];
  const num = numbers[Math.floor(Math.random() * numbers.length)];
  return `${prefix}${num}`;
};
