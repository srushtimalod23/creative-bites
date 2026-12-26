import {
  Percent,
  ShoppingBag,
  Zap,
  Tag,
  Clock,
  Check,
} from "lucide-react";

export const getOfferIcon = (iconName) => {
  switch (iconName?.toLowerCase()) {
    case "shoppingbag":
    case "shopping-bag":
    case "bag":
      return ShoppingBag;
    case "zap":
    case "flash":
      return Zap;
    case "tag":
    case "coupon":
      return Tag;
    case "clock":
    case "time":
      return Clock;
    default:
      return Percent;
  }
};

export const heroPills = [
  { icon: Check, label: "Easy to redeem" },
  { icon: Tag, label: "Fresh deals" },
  { icon: ShoppingBag, label: "More savings" },
];

export const decorateOfferForUi = (offer) => {
  const accent =
    offer.discountType === "flat"
      ? "bg-emerald-500"
      : offer.discountType === "delivery"
        ? "bg-slate-900"
        : "bg-orange-500";

  const accentLight =
    offer.discountType === "flat"
      ? "bg-emerald-50"
      : offer.discountType === "delivery"
        ? "bg-slate-100"
        : "bg-orange-50";

  const accentText =
    offer.discountType === "flat"
      ? "text-emerald-600"
      : offer.discountType === "delivery"
        ? "text-slate-900"
        : "text-orange-500";

  return {
    ...offer,
    id: offer._id || offer.id,
    icon: getOfferIcon(offer.iconName),
    accent,
    accentLight,
    accentText,
    validity: offer.timing || "Limited time",
    details:
      offer.description || `Use code ${offer.code} on checkout to save.`,
  };
};
