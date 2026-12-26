export const FOODIE_QUEST_DEFAULTS = {
  currentXp: 880,
  targetXp: 1000,
  tierTitle: "GOLD VIP TIER",
  levelTitle: "Level 7 Foodie",
  nextTier: "Platinum VIP",
};

export const FOODIE_BADGES = [
  {
    id: "pizza-king",
    title: "Pizza Overlord",
    level: "Tier III",
    emoji: "🍕",
    unlocked: true,
    progress: "100%",
    xp: "+350 XP",
    desc: "Ordered 5+ handcrafted artisan pizzas from CraveBite oven.",
    iconBg:
      "bg-linear-to-br from-amber-50 via-orange-50 to-amber-100/70 border-amber-200/90 shadow-amber-500/10 ring-amber-400/25",
    glowBg: "from-amber-500/10 to-orange-500/5",
  },
  {
    id: "spice-master",
    title: "Fire Walker",
    level: "Tier II",
    emoji: "🌶️",
    unlocked: true,
    progress: "100%",
    xp: "+200 XP",
    desc: "Conquered 5-star spice without hesitation. Scoville approved.",
    iconBg:
      "bg-linear-to-br from-rose-50 via-red-50 to-orange-50/70 border-rose-200/90 shadow-rose-500/10 ring-rose-400/25",
    glowBg: "from-rose-500/10 to-red-500/5",
  },
  {
    id: "night-owl",
    title: "Midnight Voyager",
    level: "Tier II",
    emoji: "🌙",
    unlocked: true,
    progress: "100%",
    xp: "+180 XP",
    desc: "Satisfied cravings after 11:00 PM with night delivery.",
    iconBg:
      "bg-linear-to-br from-indigo-50 via-purple-50 to-violet-100/70 border-indigo-200/90 shadow-indigo-500/10 ring-indigo-400/25",
    glowBg: "from-indigo-500/10 to-purple-500/5",
  },
  {
    id: "speed-demon",
    title: "Lightning Feaster",
    level: "Tier II",
    emoji: "⚡",
    unlocked: true,
    progress: "100%",
    xp: "+150 XP",
    desc: "Received 3 consecutive orders in under 22 minutes.",
    iconBg:
      "bg-linear-to-br from-amber-50 via-yellow-50 to-amber-100/70 border-amber-200/90 shadow-amber-500/10 ring-yellow-400/25",
    glowBg: "from-amber-500/10 to-yellow-500/5",
  },
  {
    id: "vip-gold",
    title: "Gold Aristocrat",
    level: "Tier III",
    emoji: "👑",
    unlocked: true,
    progress: "100%",
    xp: "+500 XP",
    desc: "Achieved and maintained CraveBite Gold VIP membership status.",
    iconBg:
      "bg-linear-to-br from-amber-100/80 via-yellow-50 to-amber-200/60 border-amber-300 shadow-amber-500/20 ring-amber-300/40",
    glowBg: "from-amber-500/15 to-yellow-500/10",
  },
  {
    id: "green-zen",
    title: "Plant Pioneer",
    level: "Tier I",
    emoji: "🥗",
    unlocked: false,
    progress: "66%",
    currentCount: "2 of 3 Veg Orders",
    xp: "+120 XP",
    desc: "Order 3 distinct plant-powered vegetarian meals.",
    iconBg:
      "bg-linear-to-br from-emerald-50 via-green-50 to-teal-50/70 border-emerald-200/90 shadow-emerald-500/10 ring-emerald-400/25",
    lockedBg:
      "bg-linear-to-br from-emerald-50/50 to-stone-50/80 border-dashed border-emerald-200/70 text-stone-500",
    glowBg: "from-emerald-500/10 to-teal-500/5",
  },
  {
    id: "bounty-hunter",
    title: "Coupon Connoisseur",
    level: "Tier I",
    emoji: "🎟️",
    unlocked: false,
    progress: "50%",
    currentCount: "1 of 2 Codes Redeemed",
    xp: "+100 XP",
    desc: "Apply 2 mystery scratch rewards or promo vouchers at checkout.",
    iconBg:
      "bg-linear-to-br from-purple-50 via-fuchsia-50 to-pink-50/70 border-purple-200/90 shadow-purple-500/10 ring-purple-400/25",
    lockedBg:
      "bg-linear-to-br from-purple-50/50 to-stone-50/80 border-dashed border-purple-200/70 text-stone-500",
    glowBg: "from-purple-500/10 to-fuchsia-500/5",
  },
  {
    id: "dessert-diva",
    title: "Sugar Alchemist",
    level: "Tier I",
    emoji: "🍰",
    unlocked: false,
    progress: "33%",
    currentCount: "1 of 3 Sweet Orders",
    xp: "+110 XP",
    desc: "Indulge in 3 decadent desserts or cold shakes.",
    iconBg:
      "bg-linear-to-br from-pink-50 via-rose-50 to-amber-50/70 border-pink-200/90 shadow-pink-500/10 ring-pink-400/25",
    lockedBg:
      "bg-linear-to-br from-pink-50/50 to-stone-50/80 border-dashed border-pink-200/70 text-stone-500",
    glowBg: "from-pink-500/10 to-rose-500/5",
  },
];
