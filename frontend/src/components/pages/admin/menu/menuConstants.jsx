import React from "react";
import { FiTag } from "react-icons/fi";
import {
  Utensils,
  Pizza,
  Beef,
  IceCreamBowl,
  CupSoda,
} from "lucide-react";

// Available emoji icons for category creation
export const CATEGORY_EMOJI_OPTIONS = [
  "🍕", "🍔", "🍝", "🍟", "🍨", "🥤", "🍛", "🥗",
  "🥪", "🌮", "🍜", "🍰", "☕", "🥟", "🍣", "🍗",
  "🥘", "🥩", "🍩", "🥣", "🥨", "🧆", "🍱", "🍹",
  "🥑", "🧀", "🌭", "🥞", "🧇", "🍓", "🍫", "🧃"
];

// Fallback icon map for standard categories
export const DEFAULT_ICON_MAP = {
  all: Utensils,
  pizza: Pizza,
  burger: Beef,
  pasta: "🍝",
  starters: "🍟",
  dessert: IceCreamBowl,
  drinks: CupSoda,
  biryani: "🍛",
};

export const DEFAULT_PLACEHOLDER_IMAGE =
  "https://images.unsplash.com/photo-1546069901-ba9599a7e63c?auto=format&fit=crop&w=800&q=80";

export const DEFAULT_DISH_FORM = {
  name: "",
  description: "",
  price: "",
  category: "__new__",
  newCategoryName: "",
  newCategoryIcon: "🍽️",
  type: "veg",
  time: "15-20 min",
  image: "",
  popular: false,
  inStock: true,
};

// Helper to render category icon safely (emoji or Lucide icon)
export const renderCategoryIcon = (icon, catId) => {
  let resolvedIcon = icon;
  if (
    typeof resolvedIcon === "object" &&
    resolvedIcon !== null &&
    !resolvedIcon.$$typeof &&
    !resolvedIcon.render
  ) {
    resolvedIcon = catId ? DEFAULT_ICON_MAP[catId] : null;
  }
  if (!resolvedIcon) {
    resolvedIcon = (catId && DEFAULT_ICON_MAP[catId]) || "🍽️";
  }

  if (typeof resolvedIcon === "string") {
    return <span className="text-sm leading-none shrink-0">{resolvedIcon}</span>;
  }
  if (
    typeof resolvedIcon === "function" ||
    (typeof resolvedIcon === "object" &&
      resolvedIcon !== null &&
      (resolvedIcon.$$typeof || resolvedIcon.render))
  ) {
    const IconComp = resolvedIcon;
    return <IconComp className="h-3.5 w-3.5 shrink-0" />;
  }
  return <FiTag className="h-3.5 w-3.5 shrink-0" />;
};
