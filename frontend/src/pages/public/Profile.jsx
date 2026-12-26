import { useEffect, useState, useRef } from "react";
import { useLocation, useOutletContext } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";

// Custom Hook & Data
import { useProfile } from "@/hooks/useProfile";
import { profileTabItems } from "@/data/profileData";
import { normalizeTabId } from "@/utils/profileUtils";

// Modular Profile Sections & Components
import ProfileHero from "@/components/pages/public/profile/ProfileHero";
import ProfileTabsNav from "@/components/pages/public/profile/ProfileTabsNav";
import OrdersSection from "@/components/pages/public/profile/OrdersSection";
import AddressesSection from "@/components/pages/public/profile/AddressesSection";
import FavoritesSection from "@/components/pages/public/profile/FavoritesSection";
import SettingsSection from "@/components/pages/public/profile/SettingsSection";

// Interactive Features & Experience Modules
import CravingRoulette from "@/components/pages/public/profile/CravingRoulette";
import DailyScratchCard from "@/components/pages/public/profile/DailyScratchCard";
import FoodieBadgesQuest from "@/components/pages/public/profile/FoodieBadgesQuest";
import FoodStoryStats from "@/components/pages/public/profile/FoodStoryStats";
import TasteDnaMatrix from "@/components/pages/public/profile/TasteDnaMatrix";

// Profile Dialogs / Modals
import AvatarStudioModal from "@/components/pages/public/profile/AvatarStudioModal";
import AddressModal from "@/components/pages/public/profile/AddressModal";
import OrderReceiptModal from "@/components/pages/public/profile/OrderReceiptModal";
import LogoutModal from "@/components/pages/public/profile/LogoutModal";

/* =========================================================
   USER PROFILE PAGE COMPONENT
========================================================= */

export default function Profile() {
  const location = useLocation();
  const outletContext = useOutletContext() || {};

  const {
    cart = [],
    setCart,
    favorites = [],
    onAddToCart,
    onOrder,
    onToggleFavorite,
    openCart,
  } = outletContext;

  // Active tab state (synced with URL query param if present, defaulting to Profile tab first)
  const queryTab = new URLSearchParams(location.search).get("tab");
  const [userSelectedTab, setUserSelectedTab] = useState(null);
  const [prevQueryTab, setPrevQueryTab] = useState(queryTab);

  if (prevQueryTab !== queryTab) {
    setPrevQueryTab(queryTab);
    setUserSelectedTab(null);
  }

  const activeTab = userSelectedTab ?? normalizeTabId(queryTab);

  // Business logic, state, and handlers extracted to useProfile hook
  const {
    navigate,
    user,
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
  } = useProfile({ setCart, openCart });

  // Scroll container and button refs for horizontal tabs row
  const tabsScrollRef = useRef(null);
  const tabButtonRefs = useRef({});
  const tabsBarRef = useRef(null);

  // Smoothly scroll the clicked/active tab into full view if half-hidden or outside bounds
  const scrollToTab = (tabId) => {
    const container = tabsScrollRef.current;
    const tabEl = tabButtonRefs.current[tabId];
    if (!container || !tabEl) return;

    const containerRect = container.getBoundingClientRect();
    const tabRect = tabEl.getBoundingClientRect();

    if (tabRect.right > containerRect.right) {
      const offset = tabRect.right - containerRect.right + 16;
      container.scrollBy({ left: offset, behavior: "smooth" });
    } else if (tabRect.left < containerRect.left) {
      const offset = containerRect.left - tabRect.left + 16;
      container.scrollBy({ left: -offset, behavior: "smooth" });
    }
  };

  // Ensure active tab is scrolled into full view whenever activeTab changes
  useEffect(() => {
    const timer = setTimeout(() => {
      scrollToTab(activeTab);
    }, 50);
    return () => clearTimeout(timer);
  }, [activeTab]);

  // Select tab and smoothly scroll up so the section content is immediately in full view
  const handleSelectTab = (tabId) => {
    setUserSelectedTab(tabId);
    if (tabsBarRef.current) {
      const isMobile = window.innerWidth < 640;
      const navbarHeight = isMobile ? 68 : 106;
      const rect = tabsBarRef.current.getBoundingClientRect();
      const targetY = window.pageYOffset + rect.top - navbarHeight - 12;

      window.scrollTo({
        top: Math.max(0, targetY),
        behavior: "smooth",
      });
    }

    setTimeout(() => {
      scrollToTab(tabId);
    }, 40);
  };

  return (
    <div className="bg-stone-50/70 pb-8 sm:pb-10">
      {/* =====================================================
          HERO PROFILE BANNER WITH DYNAMIC AURA THEME
      ===================================================== */}
      <ProfileHero
        user={user}
        ordersCount={orders.length}
        favoritesCount={favorites.length}
        addressesCount={addresses.length}
        currentAvatarConfig={currentAvatarConfig}
        currentThemeConfig={currentThemeConfig}
        initials={initials}
        onNavigateHome={() => navigate("/")}
        onSelectTab={handleSelectTab}
        onOpenAvatarStudio={() => setAvatarStudioOpen(true)}
        onOpenLogout={() => setLogoutDialogOpen(true)}
      />

      {/* =====================================================
          MAIN CONTAINER WITH INTERACTIVE TABS & SECTIONS
      ===================================================== */}
      <main className="mx-auto -mt-4 sm:-mt-5 max-w-6xl px-4 sm:px-6 md:px-8 lg:px-12">
        {/* Navigation Tabs Pill Bar with 'All' Dropdown */}
        <ProfileTabsNav
          tabItems={profileTabItems}
          activeTab={activeTab}
          onSelectTab={handleSelectTab}
          tabsBarRef={tabsBarRef}
          tabsScrollRef={tabsScrollRef}
          tabButtonRefs={tabButtonRefs}
        />

        {/* Tab Content Display */}
        <div className="mt-3.5 sm:mt-4">
          <AnimatePresence mode="wait">
            {/* VIP LOUNGE & HUB */}
            {activeTab === "overview" && (
              <motion.div
                key="overview"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
                className="space-y-4"
              >
                <DailyScratchCard
                  scratchCard={loyaltyData?.scratchCard}
                  onClaimScratch={handleClaimScratchCard}
                />
                <CravingRoulette
                  onAddToCart={onAddToCart}
                  openCart={openCart}
                />
                <TasteDnaMatrix
                  user={user}
                  onUpdateTasteDna={handleUpdateTasteDna}
                  onAddToCart={onAddToCart}
                  openCart={openCart}
                />
                <FoodStoryStats foodStory={loyaltyData?.foodStory} />
              </motion.div>
            )}

            {/* FOOD QUESTS & XP */}
            {activeTab === "quests" && (
              <motion.div
                key="quests"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <FoodieBadgesQuest quests={loyaltyData?.quests} />
              </motion.div>
            )}

            {/* MY ORDERS */}
            {activeTab === "orders" && (
              <motion.div
                key="orders"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <OrdersSection
                  orders={orders}
                  onNavigateHome={() => navigate("/")}
                  onReorder={handleReorder}
                  onViewReceipt={setSelectedOrderReceipt}
                  onCancelOrder={handleCancelOrder}
                  onRefreshOrders={refreshOrders}
                  refreshingOrders={refreshingOrders}
                />
              </motion.div>
            )}

            {/* SAVED ADDRESSES */}
            {activeTab === "addresses" && (
              <motion.div
                key="addresses"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <AddressesSection
                  addresses={addresses}
                  onOpenAddAddress={handleOpenAddAddress}
                  onOpenEditAddress={handleOpenEditAddress}
                  onDeleteAddress={handleDeleteAddress}
                  onSetDefaultAddress={handleSetDefaultAddress}
                />
              </motion.div>
            )}

            {/* SAVED FAVORITES */}
            {activeTab === "favorites" && (
              <motion.div
                key="favorites"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <FavoritesSection
                  favorites={favorites}
                  cart={cart}
                  setCart={setCart}
                  onAddToCart={onAddToCart}
                  onOrder={onOrder}
                  onToggleFavorite={onToggleFavorite}
                  onNavigateHome={() => navigate("/")}
                />
              </motion.div>
            )}

            {/* PROFILE & SETTINGS */}
            {activeTab === "settings" && (
              <motion.div
                key="settings"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                transition={{ duration: 0.25 }}
              >
                <SettingsSection
                  user={user}
                  currentAvatarConfig={currentAvatarConfig}
                  onOpenAvatarStudio={() => setAvatarStudioOpen(true)}
                  profileForm={profileForm}
                  setProfileForm={setProfileForm}
                  onProfileSave={handleProfileSave}
                  profileMessage={profileMessage}
                  profileError={profileError}
                  passwordForm={passwordForm}
                  setPasswordForm={setPasswordForm}
                  onPasswordSave={handlePasswordSave}
                  passwordMessage={passwordMessage}
                  passwordError={passwordError}
                  preferences={preferences}
                  onTogglePreference={handleTogglePreference}
                  onOpenLogout={() => setLogoutDialogOpen(true)}
                />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* =====================================================
          MODALS / DIALOGS
      ===================================================== */}
      <AvatarStudioModal
        open={avatarStudioOpen}
        onOpenChange={setAvatarStudioOpen}
        user={user}
        onSaveCustomization={handleSaveCustomization}
      />

      <AddressModal
        open={addressDialogOpen}
        onOpenChange={setAddressDialogOpen}
        editingAddressId={editingAddressId}
        addressForm={addressForm}
        setAddressForm={setAddressForm}
        onSaveAddress={handleSaveAddress}
      />

      <OrderReceiptModal
        order={selectedOrderReceipt}
        onClose={() => setSelectedOrderReceipt(null)}
      />

      <LogoutModal
        open={logoutDialogOpen}
        onOpenChange={setLogoutDialogOpen}
        onConfirmLogout={handleLogout}
      />
    </div>
  );
}
