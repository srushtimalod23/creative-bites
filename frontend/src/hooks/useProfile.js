import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { apiRequest, normalizeCustomerOrder } from "@/lib/api";
import {
  defaultUser,
  defaultInitialAddresses,
  defaultInitialOrders,
  defaultPreferences,
} from "@/data/profileData";
import {
  getStoredUser,
  getStoredAddresses,
  getStoredOrders,
  getStoredPreferences,
  getUserInitials,
} from "@/utils/profileUtils";
import {
  avatarOptions,
  themeOptions,
} from "@/data/avatarStudioData";

const normalizeAddress = (addr) => ({
  ...addr,
  id: addr.id || addr._id,
});

export function useProfile({ setCart, openCart } = {}) {
  const navigate = useNavigate();

  // Read current user
  const [user, setUser] = useState(() => getStoredUser(defaultUser));

  // Profile Edit form state
  const [profileForm, setProfileForm] = useState({
    firstName: user?.firstName || "",
    lastName: user?.lastName || "",
    email: user?.email || "",
    phone: user?.phone || "",
    bio: user?.bio || "",
  });

  const [profileMessage, setProfileMessage] = useState("");
  const [profileError, setProfileError] = useState("");

  // Password change state
  const [passwordForm, setPasswordForm] = useState({
    currentPassword: "",
    newPassword: "",
    confirmPassword: "",
  });
  const [passwordMessage, setPasswordMessage] = useState("");
  const [passwordError, setPasswordError] = useState("");

  // Addresses state
  const [addresses, setAddresses] = useState(() =>
    getStoredAddresses(defaultInitialAddresses),
  );

  // Orders state
  const [orders, setOrders] = useState(() =>
    getStoredOrders(defaultInitialOrders),
  );

  // Selected Order for Receipt Modal
  const [selectedOrderReceipt, setSelectedOrderReceipt] = useState(null);

  // Address Dialog Modal
  const [addressDialogOpen, setAddressDialogOpen] = useState(false);
  const [editingAddressId, setEditingAddressId] = useState(null);
  const [addressForm, setAddressForm] = useState({
    type: "Home",
    name: "",
    phone: "",
    address: "",
    city: "",
    state: "",
    pincode: "",
    isDefault: false,
  });

  // Preferences state
  const [preferences, setPreferences] = useState(() =>
    getStoredPreferences(defaultPreferences),
  );

  // Logout confirm dialog
  const [logoutDialogOpen, setLogoutDialogOpen] = useState(false);

  // Avatar & Theme Studio Modal
  const [avatarStudioOpen, setAvatarStudioOpen] = useState(false);
  const [refreshingOrders, setRefreshingOrders] = useState(false);

  // Loyalty, Food Story, Quests & Daily Scratch Card state (from MongoDB)
  const [loyaltyData, setLoyaltyData] = useState({
    foodStory: null,
    quests: null,
    scratchCard: null,
  });

  const refreshLoyalty = useCallback(async () => {
    const token = localStorage.getItem("cravebite_token");
    if (!token) return;
    try {
      const loyaltyRes = await apiRequest("/profile/loyalty");
      setLoyaltyData({
        foodStory: loyaltyRes?.foodStory || null,
        quests: loyaltyRes?.quests || null,
        scratchCard: loyaltyRes?.scratchCard || null,
      });
    } catch {
      // Keep current loyalty state if request fails
    }
  }, []);

  const refreshOrders = useCallback(async () => {
    const token = localStorage.getItem("cravebite_token");
    if (!token) return;
    setRefreshingOrders(true);
    try {
      const ordersRes = await apiRequest("/orders/my");
      if (Array.isArray(ordersRes?.orders)) {
        const normalizedOrders = ordersRes.orders.map(normalizeCustomerOrder);
        setOrders(normalizedOrders);
        localStorage.setItem(
          "cravebite_orders",
          JSON.stringify(normalizedOrders),
        );
      }
      await refreshLoyalty();
    } catch {
      // Keep current orders if refresh fails
    } finally {
      setRefreshingOrders(false);
    }
  }, [refreshLoyalty]);

  // Poll live order status every 10s while user has active orders
  const hasActiveOrders = orders.some((o) =>
    ["PENDING", "PREPARING", "READY", "OUT_FOR_DELIVERY"].includes(
      o.rawStatus || o.status,
    ),
  );

  useEffect(() => {
    if (!hasActiveOrders || !localStorage.getItem("cravebite_token")) return;
    const timer = setInterval(() => {
      refreshOrders();
    }, 10000);
    return () => clearInterval(timer);
  }, [hasActiveOrders, refreshOrders]);

  // Sync profile and orders from MongoDB when authenticated
  useEffect(() => {
    const token = localStorage.getItem("cravebite_token");
    if (!token) return;

    let cancelled = false;

    const loadFromServer = async () => {
      try {
        const [profileRes, ordersRes, loyaltyRes] = await Promise.all([
          apiRequest("/profile"),
          apiRequest("/orders/my"),
          apiRequest("/profile/loyalty").catch(() => null),
        ]);

        if (cancelled) return;

        if (loyaltyRes) {
          setLoyaltyData({
            foodStory: loyaltyRes?.foodStory || null,
            quests: loyaltyRes?.quests || null,
            scratchCard: loyaltyRes?.scratchCard || null,
          });
        }

        if (profileRes?.user) {
          const u = profileRes.user;
          setUser(u);
          setProfileForm({
            firstName: u.firstName || "",
            lastName: u.lastName || "",
            email: u.email || "",
            phone: u.phone || "",
            bio: u.bio || "",
          });
          try {
            localStorage.setItem("cravebite_user", JSON.stringify(u));
          } catch {
            // Ignore localStorage quota errors when user has large profileImage
          }

          if (Array.isArray(u.addresses)) {
            const normalized = u.addresses.map(normalizeAddress);
            setAddresses(normalized);
            try {
              localStorage.setItem(
                "cravebite_addresses",
                JSON.stringify(normalized),
              );
            } catch {
              // ignore
            }
          }

          if (u.preferences) {
            setPreferences(u.preferences);
            try {
              localStorage.setItem(
                "cravebite_preferences",
                JSON.stringify(u.preferences),
              );
            } catch {
              // ignore
            }
          }
        }

        if (Array.isArray(ordersRes?.orders)) {
          const normalizedOrders = ordersRes.orders.map(normalizeCustomerOrder);
          setOrders(normalizedOrders);
          localStorage.setItem(
            "cravebite_orders",
            JSON.stringify(normalizedOrders),
          );
        }
      } catch {
        // Keep current state if request fails
      }
    };

    loadFromServer();
    return () => {
      cancelled = true;
    };
  }, []);

  // Listen to updates from other pages
  useEffect(() => {
    const handleStorageChange = () => {
      try {
        const savedUser = localStorage.getItem("cravebite_user");
        if (savedUser) setUser(JSON.parse(savedUser));
        const savedOrders = localStorage.getItem("cravebite_orders");
        if (savedOrders) setOrders(JSON.parse(savedOrders));
        const savedAddresses = localStorage.getItem("cravebite_addresses");
        if (savedAddresses) setAddresses(JSON.parse(savedAddresses));
      } catch {
        // ignore
      }
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("cravebite_user_updated", handleStorageChange);
    window.addEventListener("cravebite_user_updated", refreshLoyalty);
    window.addEventListener("cravebite_orders_updated", handleStorageChange);
    window.addEventListener("cravebite_orders_updated", refreshLoyalty);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("cravebite_user_updated", handleStorageChange);
      window.removeEventListener("cravebite_user_updated", refreshLoyalty);
      window.removeEventListener(
        "cravebite_orders_updated",
        handleStorageChange,
      );
      window.removeEventListener("cravebite_orders_updated", refreshLoyalty);
    };
  }, [refreshLoyalty]);

  // Save addresses to localStorage
  const saveAddresses = (newAddresses) => {
    const normalized = newAddresses.map(normalizeAddress);
    setAddresses(normalized);
    try {
      localStorage.setItem("cravebite_addresses", JSON.stringify(normalized));
    } catch {
      // ignore
    }
  };

  // Save preferences
  const handleTogglePreference = async (key) => {
    const previousPreferences = preferences;
    const updated = { ...preferences, [key]: !preferences[key] };
    setPreferences(updated);
    try {
      localStorage.setItem("cravebite_preferences", JSON.stringify(updated));
    } catch {
      // ignore
    }

    if (localStorage.getItem("cravebite_token")) {
      try {
        const res = await apiRequest("/profile/preferences", {
          method: "PUT",
          body: JSON.stringify(updated),
        });
        const persisted = res?.preferences || updated;
        setPreferences(persisted);
        setUser((prev) => {
          const nextUser = { ...prev, preferences: persisted };
          try {
            localStorage.setItem("cravebite_user", JSON.stringify(nextUser));
          } catch {
            // ignore
          }
          return nextUser;
        });
        localStorage.setItem("cravebite_preferences", JSON.stringify(persisted));
        window.dispatchEvent(new Event("cravebite_user_updated"));
      } catch {
        setPreferences(previousPreferences);
      }
    }
  };

  /* =========================================================
     HANDLE PROFILE SAVE
  ========================================================= */

  const handleProfileSave = async (e) => {
    e.preventDefault();
    setProfileMessage("");
    setProfileError("");

    if (!profileForm.firstName.trim()) {
      setProfileError("First name is required.");
      return;
    }

    if (!profileForm.email.trim()) {
      setProfileError("Email address is required.");
      return;
    }

    const payload = {
      firstName: profileForm.firstName.trim(),
      lastName: profileForm.lastName.trim(),
      email: profileForm.email.trim(),
      phone: profileForm.phone.trim(),
      bio: profileForm.bio.trim(),
    };

    try {
      const token = localStorage.getItem("cravebite_token");
      if (!token) {
        setProfileError("Please log in to save your profile changes.");
        return;
      }

      const res = await apiRequest("/profile", {
        method: "PUT",
        body: JSON.stringify(payload),
      });
      const updatedUser = res?.user || { ...user, ...payload };

      setUser(updatedUser);
      try {
        localStorage.setItem("cravebite_user", JSON.stringify(updatedUser));
      } catch {
        // Ignore storage quota errors once backend save succeeded
      }
      window.dispatchEvent(new Event("cravebite_user_updated"));
      setProfileMessage("Profile information updated successfully!");
      setTimeout(() => setProfileMessage(""), 4000);
    } catch (err) {
      setProfileError(err.message || "Failed to update profile.");
    }
  };

  /* =========================================================
     HANDLE CUSTOMIZATION (PROFILE PHOTO, AVATAR, THEME, TITLE)
  ========================================================= */

  const handleSaveCustomization = async ({ avatar, theme, foodieTitle, profileImage }) => {
    const token = localStorage.getItem("cravebite_token");
    if (!token) {
      throw new Error("Please log in to save your profile customization.");
    }

    const payload = {
      avatar,
      theme,
      foodieTitle,
      ...(profileImage !== undefined ? { profileImage } : {}),
    };

    const res = await apiRequest("/profile", {
      method: "PUT",
      body: JSON.stringify(payload),
    });
    const updatedUser = res?.user || {
      ...user,
      ...payload,
    };

    setUser(updatedUser);
    try {
      localStorage.setItem("cravebite_user", JSON.stringify(updatedUser));
    } catch {
      // ignore
    }
    window.dispatchEvent(new Event("cravebite_user_updated"));
    return updatedUser;
  };

  /* =========================================================
     HANDLE TASTE DNA SAVE
  ========================================================= */

  const handleUpdateTasteDna = async (tasteDna) => {
    let updatedUser = {
      ...user,
      tasteDna,
    };

    if (localStorage.getItem("cravebite_token")) {
      const res = await apiRequest("/profile", {
        method: "PUT",
        body: JSON.stringify({ tasteDna }),
      });
      if (res?.user) {
        updatedUser = res.user;
      }
    }

    setUser(updatedUser);
    localStorage.setItem("cravebite_user", JSON.stringify(updatedUser));
    window.dispatchEvent(new Event("cravebite_user_updated"));
    return updatedUser;
  };

  /* =========================================================
     HANDLE PASSWORD CHANGE
  ========================================================= */

  const handlePasswordSave = async (e) => {
    e.preventDefault();
    setPasswordMessage("");
    setPasswordError("");

    if (!passwordForm.currentPassword) {
      setPasswordError("Please enter your current password.");
      return;
    }

    if (passwordForm.newPassword.length < 6) {
      setPasswordError("New password must be at least 6 characters long.");
      return;
    }

    if (passwordForm.newPassword !== passwordForm.confirmPassword) {
      setPasswordError("New passwords do not match.");
      return;
    }

    try {
      if (localStorage.getItem("cravebite_token")) {
        await apiRequest("/profile/password", {
          method: "PUT",
          body: JSON.stringify(passwordForm),
        });
      }

      setPasswordMessage("Password updated successfully!");
      setPasswordForm({
        currentPassword: "",
        newPassword: "",
        confirmPassword: "",
      });
      setTimeout(() => setPasswordMessage(""), 4000);
    } catch (err) {
      setPasswordError(err.message || "Failed to update password.");
    }
  };

  /* =========================================================
     HANDLE ADDRESSES
  ========================================================= */

  const handleOpenAddAddress = () => {
    setEditingAddressId(null);
    setAddressForm({
      type: "Home",
      name: `${user.firstName} ${user.lastName}`.trim(),
      phone: user.phone || "",
      address: "",
      city: "",
      state: "",
      pincode: "",
      isDefault: addresses.length === 0,
    });
    setAddressDialogOpen(true);
  };

  const handleOpenEditAddress = (addr) => {
    setEditingAddressId(addr.id || addr._id);
    setAddressForm({ ...addr });
    setAddressDialogOpen(true);
  };

  const handleSaveAddress = async (e) => {
    e.preventDefault();
    if (!addressForm.address.trim() || !addressForm.pincode.trim()) {
      return;
    }

    if (localStorage.getItem("cravebite_token")) {
      const res = editingAddressId
        ? await apiRequest(`/profile/addresses/${editingAddressId}`, {
            method: "PUT",
            body: JSON.stringify(addressForm),
          })
        : await apiRequest("/profile/addresses", {
            method: "POST",
            body: JSON.stringify(addressForm),
          });

      if (Array.isArray(res?.addresses)) {
        saveAddresses(res.addresses);
        setAddressDialogOpen(false);
      }
      return;
    }

    let updated;
    if (editingAddressId) {
      updated = addresses.map((item) =>
        item.id === editingAddressId
          ? { ...addressForm, id: editingAddressId }
          : addressForm.isDefault
            ? { ...item, isDefault: false }
            : item,
      );
    } else {
      const newAddress = {
        ...addressForm,
        id: `addr-${Date.now()}`,
      };
      if (newAddress.isDefault) {
        updated = [
          newAddress,
          ...addresses.map((a) => ({ ...a, isDefault: false })),
        ];
      } else {
        updated = [...addresses, newAddress];
      }
    }

    saveAddresses(updated);
    setAddressDialogOpen(false);
  };

  const handleDeleteAddress = async (id) => {
    if (localStorage.getItem("cravebite_token")) {
      const res = await apiRequest(`/profile/addresses/${id}`, {
        method: "DELETE",
      });
      if (Array.isArray(res?.addresses)) {
        saveAddresses(res.addresses);
      }
      return;
    }

    const updated = addresses.filter((a) => a.id !== id);
    if (updated.length > 0 && !updated.some((a) => a.isDefault)) {
      updated[0].isDefault = true;
    }
    saveAddresses(updated);
  };

  const handleSetDefaultAddress = async (id) => {
    if (localStorage.getItem("cravebite_token")) {
      const res = await apiRequest(`/profile/addresses/${id}/default`, {
        method: "PATCH",
      });
      if (Array.isArray(res?.addresses)) {
        saveAddresses(res.addresses);
      }
      return;
    }

    const updated = addresses.map((a) => ({
      ...a,
      isDefault: a.id === id,
    }));
    saveAddresses(updated);
  };

  /* =========================================================
     HANDLE REORDER & CANCEL ORDER
  ========================================================= */

  const handleCancelOrder = async (orderId, reason) => {
    const res = await apiRequest(`/orders/${orderId}/cancel`, {
      method: "PATCH",
      body: JSON.stringify({ reason }),
    });

    if (res?.order) {
      const updatedOrder = normalizeCustomerOrder(res.order);
      setOrders((prev) => {
        const next = prev.map((o) =>
          o.id === orderId || o._id === orderId ? updatedOrder : o,
        );
        try {
          localStorage.setItem("cravebite_orders", JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
      setSelectedOrderReceipt((prev) =>
        prev && (prev.id === orderId || prev._id === orderId)
          ? updatedOrder
          : prev,
      );
      window.dispatchEvent(new Event("cravebite_orders_updated"));
      return updatedOrder;
    }
    return null;
  };

  const handleReorder = (order) => {
    if (!setCart) return;

    order.items.forEach((orderItem) => {
      setCart((current) => {
        const existing = current.find(
          (i) => i.id === orderItem.id || i.name === orderItem.name,
        );
        if (existing) {
          return current.map((i) =>
            i.id === orderItem.id || i.name === orderItem.name
              ? { ...i, quantity: i.quantity + orderItem.quantity }
              : i,
          );
        }
        return [...current, { ...orderItem, quantity: orderItem.quantity }];
      });
    });

    if (openCart) {
      openCart();
    }
  };

  /* =========================================================
     HANDLE DAILY SCRATCH CARD CLAIM
  ========================================================= */

  const handleClaimScratchCard = useCallback(async () => {
    const token = localStorage.getItem("cravebite_token");
    if (!token) return null;

    const res = await apiRequest("/profile/scratch/claim", {
      method: "POST",
    });

    if (res?.scratchCard) {
      setLoyaltyData((prev) => ({
        ...prev,
        scratchCard: res.scratchCard,
      }));
      return res.scratchCard;
    }
    return null;
  }, []);

  /* =========================================================
     HANDLE LOGOUT
  ========================================================= */

  const handleLogout = () => {
    const hasSavedLogin = Boolean(
      localStorage.getItem("cravebite_remember") === "true" ||
      localStorage.getItem("cravebite_saved_login"),
    );

    localStorage.removeItem("cravebite_user");
    localStorage.removeItem("cravebite_token");
    if (!hasSavedLogin) {
      localStorage.removeItem("cravebite_remember");
      localStorage.removeItem("cravebite_saved_login");
    }
    window.dispatchEvent(new Event("cravebite_user_updated"));
    setLogoutDialogOpen(false);

    if (hasSavedLogin) {
      navigate("/login");
    } else {
      navigate("/");
    }
  };

  // Find user avatar display
  const currentAvatarConfig = avatarOptions.find(
    (a) => a.id === user?.avatar,
  ) || {
    emoji: "🍕",
    label: "Pizza Maestro",
  };

  const currentThemeConfig = themeOptions.find((t) => t.id === user?.theme) || {
    bgClass: "from-orange-500 via-amber-500 to-rose-500",
  };

  // User initials
  const initials = getUserInitials(user);

  return {
    navigate,
    user,
    setUser,
    profileForm,
    setProfileForm,
    profileMessage,
    profileError,
    passwordForm,
    setPasswordForm,
    passwordMessage,
    passwordError,
    addresses,
    orders,
    preferences,
    selectedOrderReceipt,
    setSelectedOrderReceipt,
    addressDialogOpen,
    setAddressDialogOpen,
    editingAddressId,
    addressForm,
    setAddressForm,
    logoutDialogOpen,
    setLogoutDialogOpen,
    avatarStudioOpen,
    setAvatarStudioOpen,
    currentAvatarConfig,
    currentThemeConfig,
    initials,
    handleProfileSave,
    handleSaveCustomization,
    handleUpdateTasteDna,
    handlePasswordSave,
    handleOpenAddAddress,
    handleOpenEditAddress,
    handleSaveAddress,
    handleDeleteAddress,
    handleSetDefaultAddress,
    handleReorder,
    handleCancelOrder,
    refreshOrders,
    refreshingOrders,
    loyaltyData,
    handleClaimScratchCard,
    handleLogout,
    handleTogglePreference,
  };
}
