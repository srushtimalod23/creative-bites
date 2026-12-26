import { Flame, Moon, Leaf } from "lucide-react";

export const DEFAULT_TASTE_DNA = {
  spice: 70,
  cheese: 85,
  crunch: 60,
  midnight: 80,
  health: 35,
};

export const RESET_TASTE_DNA = {
  spice: 65,
  cheese: 80,
  crunch: 60,
  midnight: 75,
  health: 40,
};

export function computeTasteArchetype(dna) {
  const { spice, cheese, crunch, midnight, health } = dna;

  if (health >= 70) {
    return {
      title: "Clean Green Epicurean",
      emoji: "🥗",
      badgeColor: "bg-emerald-500 text-white",
      desc: "You prioritize pure, vibrant, plant-forward ingredients without compromising on bold zest.",
    };
  }
  if (spice >= 75 && cheese >= 75) {
    return {
      title: "Volcano Cheddar Alchemist",
      emoji: "🌋",
      badgeColor: "bg-linear-to-r from-red-600 to-amber-500 text-white",
      desc: "Lover of molten fiery indulgence! You demand extreme chili warmth drenched in decadent cheesy goodness.",
    };
  }
  if (spice >= 75) {
    return {
      title: "Supreme Spice Explorer",
      emoji: "🌶️",
      badgeColor: "bg-red-500 text-white",
      desc: "You live on the edge of the Scoville scale. The hotter the pepper, the wider your smile.",
    };
  }
  if (cheese >= 80) {
    return {
      title: "Artisanal Cheese Connoisseur",
      emoji: "🧀",
      badgeColor: "bg-amber-500 text-white",
      desc: "Cheese isn't just an ingredient for you—it's a sacred way of living. More pull, more joy.",
    };
  }
  if (midnight >= 75) {
    return {
      title: "Midnight Moon Craver",
      emoji: "🌙",
      badgeColor: "bg-indigo-600 text-white",
      desc: "Food tastes 300% better under starry skies. Your best cravings awaken when the rest of the world sleeps.",
    };
  }
  if (crunch >= 75) {
    return {
      title: "Master of Crisp & Crackle",
      emoji: "🍟",
      badgeColor: "bg-orange-500 text-white",
      desc: "Texture is king! Every bite must deliver an audible, satisfying, golden crunch.",
    };
  }

  return {
    title: "Harmonious Flavor Alchemist",
    emoji: "✨",
    badgeColor: "bg-orange-500 text-white",
    desc: "An all-around gourmet palate that appreciates balanced flavors, velvety textures, and premium ingredients.",
  };
}

export function computeMatchedDishes(dna, items) {
  const pool = [...items];
  if (dna.cheese >= 60) {
    pool.sort(
      (a, b) => (b.category === "pizza" ? 1 : 0) - (a.category === "pizza" ? 1 : 0)
    );
  } else if (dna.crunch >= 60) {
    pool.sort(
      (a, b) => (b.category === "burger" ? 1 : 0) - (a.category === "burger" ? 1 : 0)
    );
  } else if (dna.health >= 60) {
    return pool.filter((item) => item.type === "veg").slice(0, 3);
  }
  return pool.slice(0, 3);
}

export const TASTE_SLIDERS_CONFIG = [
  {
    key: "spice",
    title: "Spice Heat Index",
    icon: <Flame size={15} className="text-red-500" />,
    valueColor: "text-red-600",
    accentClass: "accent-red-500",
    getStatus: (val) =>
      val > 80 ? "Nuclear Reaper 🔥" : val > 50 ? "Bold Zest 🌶️" : "Mild & Gentle 🌿",
    ticks: ["Zero Heat", "Balanced kick", "Inferno levels"],
  },
  {
    key: "cheese",
    title: "Cheese Meltdown Factor",
    icon: <span className="text-sm">🧀</span>,
    valueColor: "text-amber-600",
    accentClass: "accent-amber-500",
    getStatus: (val) =>
      val > 80 ? "Lava Fondue 🧀" : val > 50 ? "Generous Melt 🍕" : "Light Garnish 🍃",
    ticks: ["Minimal", "Classic Gooey", "Total Cheese Pull"],
  },
  {
    key: "crunch",
    title: "Crunch & Crispiness",
    icon: <span className="text-sm">🍟</span>,
    valueColor: "text-orange-600",
    accentClass: "accent-orange-500",
    getStatus: (val) =>
      val > 80 ? "Ultra Crackle 💥" : val > 50 ? "Golden Crispy 🍟" : "Soft & Pillowy 🍞",
    ticks: ["Soft bite", "Toasted gold", "Heavy crunch"],
  },
  {
    key: "midnight",
    title: "Midnight Munchies Index",
    icon: <Moon size={15} className="text-indigo-500" />,
    valueColor: "text-indigo-600",
    accentClass: "accent-indigo-600",
    getStatus: (val) =>
      val > 75 ? "3 AM Night Owl 🦉" : val > 45 ? "Evening Snacker 🌆" : "Early Bird 🌅",
    ticks: ["Day only", "Evening cravings", "Late night feasts"],
  },
  {
    key: "health",
    title: "Green & Freshness Balance",
    icon: <Leaf size={15} className="text-emerald-500" />,
    valueColor: "text-emerald-600",
    accentClass: "accent-emerald-500",
    getStatus: (val) =>
      val > 70 ? "Clean Superfood 🥗" : val > 40 ? "Guilt-Free Balance 🥑" : "Pure Cheat Day 🍔",
    ticks: ["Heavy indulgence", "Smart moderation", "100% Clean organic"],
  },
];
