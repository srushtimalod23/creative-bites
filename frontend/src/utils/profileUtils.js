/* =========================================================
   PROFILE UTILITIES & STORAGE HELPERS
========================================================= */

export const normalizeTabId = (tabId) => {
  if (
    !tabId ||
    tabId === "all" ||
    tabId === "profile" ||
    tabId === "settings"
  ) {
    return "settings";
  }
  if (tabId === "vip" || tabId === "taste-dna") {
    return "overview";
  }
  return tabId;
};

export const getStoredUser = (fallbackUser) => {
  try {
    const saved = localStorage.getItem("cravebite_user");
    const parsed = saved ? JSON.parse(saved) : {};
    return {
      firstName: parsed.firstName || fallbackUser.firstName,
      lastName: parsed.lastName || fallbackUser.lastName,
      email: parsed.email || fallbackUser.email,
      phone: parsed.phone || fallbackUser.phone,
      bio: parsed.bio || fallbackUser.bio,
      profileImage: parsed.profileImage || "",
      avatar: parsed.avatar || fallbackUser.avatar,
      theme: parsed.theme || fallbackUser.theme,
      foodieTitle: parsed.foodieTitle || fallbackUser.foodieTitle,
      vipCardNo: parsed.vipCardNo || fallbackUser.vipCardNo,
      tasteDna: parsed.tasteDna || fallbackUser.tasteDna,
    };
  } catch {
    return fallbackUser;
  }
};

export const getStoredAddresses = (fallbackAddresses = []) => {
  try {
    const saved = localStorage.getItem("cravebite_addresses");
    return saved ? JSON.parse(saved) : fallbackAddresses;
  } catch {
    return fallbackAddresses;
  }
};

export const getStoredOrders = (fallbackOrders = []) => {
  try {
    const saved = localStorage.getItem("cravebite_orders");
    return saved ? JSON.parse(saved) : fallbackOrders;
  } catch {
    return fallbackOrders;
  }
};

export const getStoredPreferences = (fallbackPreferences) => {
  try {
    const saved = localStorage.getItem("cravebite_preferences");
    return saved ? JSON.parse(saved) : fallbackPreferences;
  } catch {
    return fallbackPreferences;
  }
};

export const getUserInitials = (user) => {
  return `${user?.firstName?.charAt(0) || "U"}${
    user?.lastName?.charAt(0) || ""
  }`.toUpperCase();
};
