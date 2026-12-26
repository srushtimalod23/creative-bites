import React, { useState, useRef, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  FiSearch,
  FiMenu,
  FiX,
  FiUser,
  FiLogOut,
  FiSettings,
  FiChevronDown,
  FiBell,
  FiCheckCircle,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

/**
 * DashboardNavbar Component
 * - Left side: Search bar (with shortcut hint & icon), mobile sidebar toggle
 * - Right side: Profile avatar (name, profile btn, logout dropdown), notifications, store status
 */
const formatNotifTime = (dateStr) => {
  if (!dateStr) return "Just now";
  const mins = Math.max(0, Math.floor((Date.now() - new Date(dateStr).getTime()) / 60000));
  if (mins < 1) return "Just now";
  if (mins < 60) return `${mins}m ago`;
  const hrs = Math.floor(mins / 60);
  if (hrs < 24) return `${hrs}h ago`;
  return `${Math.floor(hrs / 24)}d ago`;
};

export default function DashboardNavbar({
  onToggleMobileSidebar = () => {},
  searchQuery = "",
  onSearchChange = () => {},
  onLogoutClick = () => {},
  restaurantProfile = {},
  isAcceptingOrders = true,
  onToggleAcceptingOrders = () => {},
  notifications = [],
  unreadCount = 0,
  onMarkNotificationRead = () => {},
  onMarkAllNotificationsRead = () => {},
}) {
  const navigate = useNavigate();
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const dropdownRef = useRef(null);
  const notifRef = useRef(null);
  const searchInputRef = useRef(null);

  // Close dropdowns when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false);
      }
      if (notifRef.current && !notifRef.current.contains(event.target)) {
        setNotificationsOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  // Keyboard shortcut Ctrl/Cmd + K to focus search
  useEffect(() => {
    function handleKeyDown(event) {
      if ((event.metaKey || event.ctrlKey) && event.key === "k") {
        event.preventDefault();
        searchInputRef.current?.focus();
      }
    }
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  const adminName = restaurantProfile.managerName || "Chef Marco";
  const restaurantName = restaurantProfile.name || "Rustic Spice Bistro";
  const initials = adminName
    .split(" ")
    .map((n) => n[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <header className="sticky top-0 z-30 shrink-0 flex h-18 w-full items-center justify-between border-b border-stone-200/80 bg-white/95 px-4 backdrop-blur-md sm:px-6 lg:px-8">
      {/* Left Side: Mobile Menu Button & Search Bar */}
      <div className="flex flex-1 items-center gap-3 md:gap-4">
        {/* Mobile Sidebar Hamburger Toggle */}
        <button
          type="button"
          onClick={onToggleMobileSidebar}
          className="flex h-10 w-10 items-center justify-center rounded-xl border border-stone-200 text-slate-600 transition hover:bg-stone-50 hover:text-slate-900 lg:hidden"
          aria-label="Open sidebar"
        >
          <FiMenu className="h-5 w-5" />
        </button>

        {/* Search Bar */}
        <div className="relative w-full max-w-md">
          <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3.5 text-slate-400">
            <FiSearch className="h-4 w-4" />
          </div>

          <input
            ref={searchInputRef}
            type="text"
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search orders, dishes, customers, tables... (⌘K)"
            className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/70 pl-10 pr-9 text-sm text-slate-800 placeholder-slate-400 transition-all focus:border-orange-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-orange-500/20"
          />

          {searchQuery ? (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              className="absolute inset-y-0 right-0 flex items-center pr-3 text-slate-400 hover:text-slate-600"
              aria-label="Clear search"
            >
              <FiX className="h-4 w-4" />
            </button>
          ) : (
            <div className="pointer-events-none absolute inset-y-0 right-0 hidden items-center pr-3 sm:flex">
              <kbd className="rounded-md border border-stone-200 bg-white px-1.5 py-0.5 text-[10px] font-semibold text-slate-400 shadow-xs">
                ⌘K
              </kbd>
            </div>
          )}
        </div>
      </div>

      {/* Right Side: Kitchen Status, Notifications & Profile Avatar */}
      <div className="flex items-center gap-2 sm:gap-3">
        {/* Live Orders Toggle Status */}
        <button
          type="button"
          onClick={onToggleAcceptingOrders}
          className={`hidden items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold transition-all sm:flex ${
            isAcceptingOrders
              ? "border-emerald-200 bg-emerald-50 text-emerald-700 hover:bg-emerald-100/80"
              : "border-amber-200 bg-amber-50 text-amber-700 hover:bg-amber-100/80"
          }`}
          title="Toggle online ordering status"
        >
          <span
            className={`h-2 w-2 rounded-full ${
              isAcceptingOrders ? "bg-emerald-500 animate-pulse" : "bg-amber-500"
            }`}
          />
          <span>{isAcceptingOrders ? "Accepting Orders" : "Orders Paused"}</span>
        </button>

        {/* Notifications Dropdown */}
        <div ref={notifRef} className="relative">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => setNotificationsOpen(!notificationsOpen)}
            className="relative h-10 w-10 rounded-xl text-slate-600 hover:bg-stone-100 hover:text-slate-900 cursor-pointer"
            aria-label="View notifications"
          >
            <FiBell className="h-4.5 w-4.5" />
            {unreadCount > 0 && (
              <span className="absolute -top-0.5 -right-0.5 flex h-4.5 min-w-4.5 items-center justify-center rounded-full bg-orange-500 px-1 text-[9px] font-black text-white ring-2 ring-white">
                {unreadCount > 9 ? "9+" : unreadCount}
              </span>
            )}
          </Button>

          {notificationsOpen && (
            <div className="absolute right-0 top-12 z-50 w-80 rounded-2xl border border-stone-200 bg-white p-3 shadow-xl">
              <div className="flex items-center justify-between border-b border-stone-100 pb-2 px-2">
                <div className="flex items-center gap-2">
                  <p className="text-xs font-bold text-slate-900">Notifications</p>
                  <Badge variant="secondary" className="text-[10px]">
                    {unreadCount > 0 ? `${unreadCount} New` : "All read"}
                  </Badge>
                </div>
                {unreadCount > 0 && (
                  <button
                    type="button"
                    onClick={onMarkAllNotificationsRead}
                    className="cursor-pointer text-[10px] font-bold text-orange-600 hover:underline"
                  >
                    Mark all read
                  </button>
                )}
              </div>
              <div className="max-h-72 overflow-y-auto divide-y divide-stone-100 text-xs">
                {notifications.length === 0 ? (
                  <p className="py-6 text-center text-[11px] text-slate-400">
                    No live alerts yet. New customer orders will appear here in real time.
                  </p>
                ) : (
                  notifications.map((notif) => (
                    <button
                      key={notif._id}
                      type="button"
                      onClick={() => {
                        if (!notif.read) onMarkNotificationRead(notif._id);
                        setNotificationsOpen(false);
                        navigate("/admin/orders");
                      }}
                      className={`w-full text-left py-2.5 px-2 hover:bg-stone-50 rounded-lg transition cursor-pointer flex items-start gap-2 ${
                        !notif.read ? "bg-orange-50/50" : ""
                      }`}
                    >
                      <span
                        className={`mt-1.5 h-2 w-2 shrink-0 rounded-full ${
                          notif.read ? "bg-stone-200" : "bg-orange-500"
                        }`}
                      />
                      <div className="min-w-0 flex-1">
                        <p className="font-semibold text-slate-800 truncate">
                          {notif.title}
                        </p>
                        <p className="text-slate-500 text-[11px] truncate">
                          {notif.message} · {formatNotifTime(notif.createdAt)}
                        </p>
                      </div>
                    </button>
                  ))
                )}
              </div>
            </div>
          )}
        </div>

        {/* Profile Avatar Section (Name, Profile Btn, Logout) */}
        <div ref={dropdownRef} className="relative">
          <button
            type="button"
            onClick={() => setDropdownOpen(!dropdownOpen)}
            className="flex items-center gap-2.5 rounded-xl border border-stone-200/80 bg-stone-50/60 p-1.5 pr-3 transition-all hover:border-orange-200 hover:bg-orange-50/50"
            aria-expanded={dropdownOpen}
            aria-haspopup="true"
          >
            {/* Avatar Circle */}
            <div className="relative flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-lg bg-orange-500 font-bold text-white shadow-xs text-xs">
              {restaurantProfile.logoImage ? (
                <img
                  src={restaurantProfile.logoImage}
                  alt={adminName}
                  className="h-full w-full object-cover"
                />
              ) : (
                <span>{initials}</span>
              )}
              <span className="absolute bottom-0 right-0 h-2 w-2 rounded-full bg-emerald-500 ring-1 ring-white" />
            </div>

            {/* Admin Name & Role */}
            <div className="hidden text-left sm:block">
              <p className="max-w-28 truncate text-xs font-bold text-slate-800 leading-tight">
                {adminName}
              </p>
              <p className="max-w-28 truncate text-[10px] font-medium text-slate-400">
                {restaurantName}
              </p>
            </div>

            <FiChevronDown
              className={`h-3.5 w-3.5 text-slate-400 transition-transform duration-200 ${
                dropdownOpen ? "rotate-180" : ""
              }`}
            />
          </button>

          {/* Profile Dropdown Menu: Name, Profile Btn, Logout */}
          {dropdownOpen && (
            <div className="absolute right-0 top-12 z-50 w-64 origin-top-right rounded-2xl border border-stone-200 bg-white p-2 shadow-2xl ring-1 ring-black/5 animate-in fade-in-0 zoom-in-95">
              {/* Header Info */}
              <div className="rounded-xl bg-stone-50 p-3">
                <div className="flex items-center gap-2.5">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-orange-500 text-xs font-bold text-white">
                    {initials}
                  </div>
                  <div className="min-w-0 flex-1">
                    <p className="truncate text-xs font-bold text-slate-900">
                      {adminName}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {restaurantProfile.businessEmail || "admin@rusticbistro.com"}
                    </p>
                  </div>
                </div>

                <div className="mt-2.5 flex items-center justify-between border-t border-stone-200/60 pt-2 text-[11px]">
                  <span className="font-medium text-slate-500">Role:</span>
                  <Badge variant="secondary" className="text-[10px] font-semibold text-orange-600 bg-orange-100/70">
                    Restaurant Admin
                  </Badge>
                </div>
              </div>

              {/* Action Links */}
              <div className="mt-2 space-y-1">
                {/* 1. Profile Btn */}
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate("/admin/profile");
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  <FiUser className="h-4 w-4 text-slate-400" />
                  <span>Profile</span>
                </button>

                {/* Settings Link */}
                <button
                  type="button"
                  onClick={() => {
                    setDropdownOpen(false);
                    navigate("/admin/settings");
                  }}
                  className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold text-slate-700 transition hover:bg-orange-50 hover:text-orange-600"
                >
                  <FiSettings className="h-4 w-4 text-slate-400" />
                  <span>Settings</span>
                </button>
              </div>

              {/* Divider */}
              <div className="my-1.5 border-t border-stone-100" />

              {/* 2. Logout Btn */}
              <button
                type="button"
                onClick={() => {
                  setDropdownOpen(false);
                  onLogoutClick();
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-left text-xs font-semibold text-red-600 transition hover:bg-red-50 hover:text-red-700"
              >
                <FiLogOut className="h-4 w-4 text-red-500" />
                <span>Logout</span>
              </button>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
