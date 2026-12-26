import {
  Crown,
  Package,
  MapPin,
  Heart,
  Settings,
  Award,
} from "lucide-react";

/* =========================================================
   EMPTY INITIAL DEFAULTS FOR USER, ORDERS & ADDRESSES
========================================================= */

export const defaultInitialAddresses = [];

export const defaultInitialOrders = [];

export const defaultUser = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  bio: "",
  avatar: "pizza-maestro",
  theme: "sunset",
  foodieTitle: "Food Explorer",
  vipCardNo: "",
  tasteDna: {
    spice: 50,
    cheese: 50,
    crunch: 50,
    midnight: 50,
    health: 50,
  },
};

export const defaultPreferences = {
  vegOnly: false,
  halalOnly: false,
  spicyFood: true,
  orderNotifications: true,
  whatsappAlerts: true,
  promotionalEmails: false,
};

export const profileTabItems = [
  {
    id: "settings",
    label: "Profile & Settings",
    shortLabel: "Profile",
    fullLabel: "Profile & Settings",
    icon: Settings,
    desc: "Personal info, dietary profile & preferences",
  },
  {
    id: "overview",
    label: "VIP Lounge & Hub",
    shortLabel: "VIP Lounge",
    fullLabel: "VIP Lounge & Hub",
    icon: Crown,
    desc: "3D VIP pass, mystery scratch perk & roulette",
  },
  {
    id: "quests",
    label: "Food Quests & XP",
    shortLabel: "Food Quests",
    fullLabel: "Food Quests & XP",
    icon: Award,
    desc: "Gamified badges & Crave Coins",
  },
  {
    id: "orders",
    label: "My Orders",
    shortLabel: "Orders",
    fullLabel: "My Orders",
    icon: Package,
    desc: "Order history, receipts & live tracking",
  },
  {
    id: "addresses",
    label: "Saved Addresses",
    shortLabel: "Addresses",
    fullLabel: "Saved Addresses",
    icon: MapPin,
    desc: "Delivery locations & address book",
  },
  {
    id: "favorites",
    label: "Saved Favorites",
    shortLabel: "Favorites",
    fullLabel: "Saved Favorites",
    icon: Heart,
    desc: "Handpicked dishes & rapid re-order",
  },
];

export const profileFormFields = [
  {
    id: "firstName",
    label: "First Name",
    type: "text",
    required: true,
  },
  {
    id: "lastName",
    label: "Last Name",
    type: "text",
    required: false,
  },
  {
    id: "email",
    label: "Email Address",
    type: "email",
    required: true,
  },
  {
    id: "phone",
    label: "Phone Number",
    type: "tel",
    required: false,
  },
];

export const passwordFormFields = [
  {
    id: "currentPassword",
    label: "Current Password",
    placeholder: "••••••••",
  },
  {
    id: "newPassword",
    label: "New Password",
    placeholder: "At least 6 characters",
  },
  {
    id: "confirmPassword",
    label: "Confirm Password",
    placeholder: "Confirm new password",
  },
];

export const dietaryPreferenceItems = [
  {
    key: "vegOnly",
    title: "Vegetarian Options Preferred",
    description: "Highlight vegetarian and plant-based dishes",
  },
  {
    key: "halalOnly",
    title: "Halal Certified Only",
    description: "Show only 100% Halal certified kitchens",
  },
  {
    key: "spicyFood",
    title: "Spicy Flavor Lover",
    description: "Recommend hot, bold and spicy dishes first",
  },
];

export const notificationPreferenceItems = [
  {
    key: "orderNotifications",
    title: "SMS Order Tracking Alerts",
    description: "Live SMS when your rider picks up and delivers",
  },
  {
    key: "whatsappAlerts",
    title: "WhatsApp Updates",
    description: "Receive order bills and dispatch links on WhatsApp",
  },
  {
    key: "promotionalEmails",
    title: "Special Offers & Deals",
    description: "Weekly coupon codes, festival specials and discounts",
  },
];
