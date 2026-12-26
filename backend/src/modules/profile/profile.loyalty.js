const CATEGORY_DISPLAY = {
  pizza: { label: "Artisan Pizzas", emoji: "🍕", colorClass: "bg-orange-500" },
  burger: { label: "Burgers & Sliders", emoji: "🍔", colorClass: "bg-amber-500" },
  pasta: { label: "Pasta & Bowls", emoji: "🍝", colorClass: "bg-rose-500" },
  starters: { label: "Starters & Sides", emoji: "🍟", colorClass: "bg-yellow-500" },
  dessert: { label: "Desserts", emoji: "🍰", colorClass: "bg-pink-500" },
  drinks: { label: "Beverages & Shakes", emoji: "🥤", colorClass: "bg-sky-500" },
  biryani: { label: "Biryani & Rice", emoji: "🍛", colorClass: "bg-emerald-500" },
};

const QUEST_TEMPLATES = [
  {
    id: "pizza-king",
    title: "Pizza Overlord",
    level: "Tier III",
    emoji: "🍕",
    xpValue: 350,
    target: 5,
    unit: "Pizzas",
    desc: "Order 5 handcrafted artisan pizzas from the CraveBite oven.",
    iconBg:
      "bg-linear-to-br from-amber-50 via-orange-50 to-amber-100/70 border-amber-200/90 shadow-amber-500/10 ring-amber-400/25",
    glowBg: "from-amber-500/10 to-orange-500/5",
  },
  {
    id: "spice-master",
    title: "Fire Walker",
    level: "Tier II",
    emoji: "🌶️",
    xpValue: 200,
    target: 3,
    unit: "Bold Dishes",
    desc: "Order 3 bold non-veg, biryani, or starter favorites.",
    iconBg:
      "bg-linear-to-br from-rose-50 via-red-50 to-orange-50/70 border-rose-200/90 shadow-rose-500/10 ring-rose-400/25",
    glowBg: "from-rose-500/10 to-red-500/5",
  },
  {
    id: "night-owl",
    title: "Midnight Voyager",
    level: "Tier II",
    emoji: "🌙",
    xpValue: 180,
    target: 2,
    unit: "Late Orders",
    desc: "Place 2 orders after 9:00 PM for late-night cravings.",
    iconBg:
      "bg-linear-to-br from-indigo-50 via-purple-50 to-violet-100/70 border-indigo-200/90 shadow-indigo-500/10 ring-indigo-400/25",
    glowBg: "from-indigo-500/10 to-purple-500/5",
  },
  {
    id: "speed-demon",
    title: "Loyal Regular",
    level: "Tier II",
    emoji: "⚡",
    xpValue: 150,
    target: 3,
    unit: "Orders",
    desc: "Place 3 active or completed orders with CraveBite.",
    iconBg:
      "bg-linear-to-br from-amber-50 via-yellow-50 to-amber-100/70 border-amber-200/90 shadow-amber-500/10 ring-yellow-400/25",
    glowBg: "from-amber-500/10 to-yellow-500/5",
  },
  {
    id: "vip-gold",
    title: "Gold Aristocrat",
    level: "Tier III",
    emoji: "👑",
    xpValue: 500,
    target: 1500,
    unit: "₹ Spent",
    desc: "Spend ₹1,500+ across your orders to unlock Gold Aristocrat.",
    iconBg:
      "bg-linear-to-br from-amber-100/80 via-yellow-50 to-amber-200/60 border-amber-300 shadow-amber-500/20 ring-amber-300/40",
    glowBg: "from-amber-500/15 to-yellow-500/10",
  },
  {
    id: "green-zen",
    title: "Plant Pioneer",
    level: "Tier I",
    emoji: "🥗",
    xpValue: 120,
    target: 3,
    unit: "Veg Dishes",
    desc: "Order 3 plant-powered vegetarian dishes.",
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
    xpValue: 100,
    target: 2,
    unit: "Codes Used",
    desc: "Redeem 2 mystery scratch rewards or promo codes at checkout.",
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
    xpValue: 110,
    target: 3,
    unit: "Sweets",
    desc: "Indulge in 3 desserts or chilled beverages.",
    iconBg:
      "bg-linear-to-br from-pink-50 via-rose-50 to-amber-50/70 border-pink-200/90 shadow-pink-500/10 ring-pink-400/25",
    lockedBg:
      "bg-linear-to-br from-pink-50/50 to-stone-50/80 border-dashed border-pink-200/70 text-stone-500",
    glowBg: "from-pink-500/10 to-rose-500/5",
  },
];

export const getTodayDateKey = () => {
  return new Date().toLocaleDateString("en-CA");
};

const inferCategory = (item) => {
  if (item?.menuItem?.category) {
    return String(item.menuItem.category).toLowerCase();
  }
  const name = String(item?.name || "").toLowerCase();
  if (name.includes("pizza") || name.includes("margherita")) return "pizza";
  if (name.includes("burger")) return "burger";
  if (name.includes("pasta") || name.includes("alfredo") || name.includes("arrabbiata")) return "pasta";
  if (name.includes("biryani") || name.includes("bowl")) return "biryani";
  if (name.includes("cake") || name.includes("brownie") || name.includes("tiramisu") || name.includes("dessert")) return "dessert";
  if (name.includes("shake") || name.includes("mojito") || name.includes("coffee") || name.includes("cola")) return "drinks";
  return "starters";
};

const inferIsVeg = (item) => {
  if (item?.menuItem?.type) {
    return item.menuItem.type === "veg";
  }
  const name = String(item?.name || "").toLowerCase();
  return !(name.includes("chicken") || name.includes("pepperoni") || name.includes("mutton") || name.includes("fish"));
};

const formatHourWindow = (hour) => {
  const period = hour >= 12 ? "PM" : "AM";
  const displayHour = hour % 12 === 0 ? 12 : hour % 12;
  let slot = "Daytime craving";
  if (hour >= 5 && hour < 12) slot = "Morning starter";
  else if (hour >= 12 && hour < 17) slot = "Afternoon feast";
  else if (hour >= 17 && hour < 21) slot = "Evening ritual";
  else slot = "Late-night craving";
  return { label: `${displayHour}:00 ${period}`, subtext: slot };
};

export const pickDailyOfferForUser = (userId, dateKey, activeOffers = []) => {
  if (!activeOffers.length) {
    return null;
  }

  const seed = `${userId}-${dateKey}`;
  let hash = 0;
  for (let i = 0; i < seed.length; i++) {
    hash = (hash * 31 + seed.charCodeAt(i)) >>> 0;
  }
  const chosen = activeOffers[hash % activeOffers.length];
  return {
    offerId: chosen._id,
    voucherCode: chosen.code,
    voucherDiscount: chosen.discount || "SPECIAL PERK",
    minimum: chosen.minimum || (chosen.minOrder > 0 ? `Orders ≥ ₹${chosen.minOrder}` : "No minimum"),
  };
};

export const buildFoodStoryStats = (orders = []) => {
  const activeOrders = orders.filter((o) => o.status !== "CANCELLED");
  const totalSavings = activeOrders.reduce((sum, o) => sum + (o.discountAmount || 0), 0);
  const deliveredOrders = activeOrders.filter((o) => o.status === "COMPLETED").length;

  const dishCounts = {};
  const categoryCounts = {};
  const hourCounts = {};
  let totalItems = 0;
  let vegItems = 0;

  for (const order of activeOrders) {
    if (order.createdAt) {
      const hour = new Date(order.createdAt).getHours();
      hourCounts[hour] = (hourCounts[hour] || 0) + 1;
    }

    for (const item of order.items || []) {
      const qty = Number(item.quantity) || 1;
      const category = inferCategory(item);
      totalItems += qty;
      if (inferIsVeg(item)) vegItems += qty;

      categoryCounts[category] = (categoryCounts[category] || 0) + qty;
      const prev = dishCounts[item.name] || { name: item.name, count: 0, category };
      dishCounts[item.name] = {
        name: item.name,
        count: prev.count + qty,
        category: prev.category,
      };
    }
  }

  let peakHourLabel = "No orders yet";
  let peakHourSubtext = "Place your first order";
  const topHourEntry = Object.entries(hourCounts).sort((a, b) => b[1] - a[1])[0];
  if (topHourEntry) {
    const formatted = formatHourWindow(Number(topHourEntry[0]));
    peakHourLabel = formatted.label;
    peakHourSubtext = formatted.subtext;
  }

  const sortedDishes = Object.values(dishCounts).sort((a, b) => b.count - a.count);
  const topDishEntry = sortedDishes[0];
  const topDish = topDishEntry
    ? {
        name: topDishEntry.name,
        count: topDishEntry.count,
        emoji: CATEGORY_DISPLAY[topDishEntry.category]?.emoji || "🍽️",
      }
    : { name: "No orders yet", count: 0, emoji: "🍽️" };

  const sortedCategories = Object.entries(categoryCounts).sort((a, b) => b[1] - a[1]).slice(0, 3);
  const topThreeSum = sortedCategories.reduce((sum, [, qty]) => sum + qty, 0);
  const cuisineBreakdown = sortedCategories.map(([slug, qty], idx) => {
    const meta = CATEGORY_DISPLAY[slug] || {
      label: slug.charAt(0).toUpperCase() + slug.slice(1),
      colorClass: ["bg-orange-500", "bg-amber-500", "bg-pink-500"][idx] || "bg-orange-500",
    };
    const percent = topThreeSum > 0 ? Math.round((qty / topThreeSum) * 100) : 0;
    return {
      slug,
      label: meta.label,
      colorClass: ["bg-orange-500", "bg-amber-500", "bg-pink-500"][idx] || meta.colorClass,
      percent,
      count: qty,
    };
  });

  // Ensure displayed segment percentages sum cleanly to 100%
  if (cuisineBreakdown.length > 0) {
    const diff = 100 - cuisineBreakdown.reduce((s, c) => s + c.percent, 0);
    cuisineBreakdown[0].percent = Math.max(0, cuisineBreakdown[0].percent + diff);
  }

  const vegPercent = totalItems > 0 ? Math.round((vegItems / totalItems) * 100) : 0;

  return {
    totalSavings,
    totalOrders: activeOrders.length,
    deliveredOrders,
    totalItems,
    peakHourLabel,
    peakHourSubtext,
    topDish,
    cuisineBreakdown,
    vegPercent,
    snapshotYear: String(new Date().getFullYear()),
  };
};

const resolveTierMeta = (currentXp) => {
  const level = Math.floor(currentXp / 150) + 1;
  const levelTitle = `Level ${level} Foodie`;

  if (currentXp < 300) {
    return { tierTitle: "BRONZE TASTER", nextTier: "Silver Foodie", targetXp: 300, levelTitle };
  }
  if (currentXp < 700) {
    return { tierTitle: "SILVER FOODIE", nextTier: "Gold VIP", targetXp: 700, levelTitle };
  }
  if (currentXp < 1200) {
    return { tierTitle: "GOLD VIP TIER", nextTier: "Platinum VIP", targetXp: 1200, levelTitle };
  }
  return {
    tierTitle: "PLATINUM VIP",
    nextTier: "Crave Legend",
    targetXp: Math.max(1500, currentXp),
    levelTitle,
  };
};

export const buildFoodieQuests = (user, orders = []) => {
  const activeOrders = orders.filter((o) => o.status !== "CANCELLED");

  let pizzaCount = 0;
  let boldDishCount = 0;
  let vegDishCount = 0;
  let sweetDishCount = 0;
  let lateOrdersCount = 0;
  let couponOrdersCount = 0;
  let totalSpent = 0;

  for (const order of activeOrders) {
    totalSpent += Number(order.totalAmount) || 0;
    if (order.couponCode && order.couponCode.trim()) couponOrdersCount += 1;
    if (order.createdAt) {
      const hour = new Date(order.createdAt).getHours();
      if (hour >= 21 || hour < 4) lateOrdersCount += 1;
    }

    for (const item of order.items || []) {
      const qty = Number(item.quantity) || 1;
      const cat = inferCategory(item);
      const isVeg = inferIsVeg(item);

      if (cat === "pizza") pizzaCount += qty;
      if (!isVeg || cat === "biryani" || cat === "starters") boldDishCount += qty;
      if (isVeg) vegDishCount += qty;
      if (cat === "dessert" || cat === "drinks") sweetDishCount += qty;
    }
  }

  const metricByBadgeId = {
    "pizza-king": pizzaCount,
    "spice-master": boldDishCount,
    "night-owl": lateOrdersCount,
    "speed-demon": activeOrders.length,
    "vip-gold": Math.round(totalSpent),
    "green-zen": vegDishCount,
    "bounty-hunter": couponOrdersCount,
    "dessert-diva": sweetDishCount,
  };

  let badgeXp = 0;
  const badges = QUEST_TEMPLATES.map((tpl) => {
    const rawValue = metricByBadgeId[tpl.id] || 0;
    const clamped = Math.min(tpl.target, rawValue);
    const unlocked = rawValue >= tpl.target;
    const pct = Math.min(100, Math.round((clamped / tpl.target) * 100));
    if (unlocked) badgeXp += tpl.xpValue;

    return {
      ...tpl,
      unlocked,
      progress: `${pct}%`,
      currentCount:
        tpl.id === "vip-gold"
          ? `₹${clamped.toLocaleString()} of ₹${tpl.target.toLocaleString()}`
          : `${clamped} of ${tpl.target} ${tpl.unit}`,
      xp: `+${tpl.xpValue} XP`,
    };
  });

  const favoritesCount = Array.isArray(user?.favorites) ? user.favorites.length : 0;
  const currentXp = activeOrders.length * 50 + favoritesCount * 25 + badgeXp;
  const { tierTitle, nextTier, targetXp, levelTitle } = resolveTierMeta(currentXp);
  const progressPercent = Math.min(100, Math.round((currentXp / targetXp) * 100));
  const remainingXp = Math.max(0, targetXp - currentXp);

  const totalSavings = activeOrders.reduce((sum, o) => sum + (Number(o.discountAmount) || 0), 0);

  return {
    currentXp,
    targetXp,
    progressPercent,
    remainingXp,
    tierTitle,
    levelTitle,
    nextTier,
    badges,
    summary: {
      xp: currentXp,
      levelTitle,
      tierTitle,
      totalOrders: activeOrders.length,
      totalSpent: Math.round(totalSpent),
      totalSavings: Math.round(totalSavings),
      unlockedBadges: badges.filter((b) => b.unlocked).map((b) => b.id),
    },
  };
};
