import React from "react";
import { NavLink, useLocation } from "react-router-dom";
import {
  FiX,
  FiLogOut,
  FiUser,
  FiGrid,
  FiSettings,
  FiPercent,
  FiBookOpen,
  FiShoppingBag,
} from "react-icons/fi";

/**
 * DashboardSidebar Component
 * Navigation items matching website:
 * 1. Overview
 * 2. Orders
 * 3. Menu
 * 4. Offers
 * 5. Profile
 * 6. Setting
 * 7. Logout
 */
export default function DashboardSidebar({
  mobileOpen = false,
  onCloseMobile = () => {},
  onLogoutClick = () => {},
  restaurantProfile = {},
  liveOrdersCount = 0,
}) {
  const location = useLocation();

  // Overview is active when on /admin, /admin/, or /admin/overview
  const isOverviewActive =
    location.pathname === "/admin" ||
    location.pathname === "/admin/" ||
    location.pathname === "/admin/overview";

  return (
    <>
      {/* Mobile Backdrop */}
      {mobileOpen && (
        <div
          onClick={onCloseMobile}
          className="fixed inset-0 z-40 bg-slate-950/50 backdrop-blur-xs transition-opacity lg:hidden"
          aria-hidden="true"
        />
      )}

      {/* Sidebar Container */}
      <aside
        className={`fixed top-0 bottom-0 left-0 z-50 flex h-full w-64 shrink-0 flex-col border-r border-stone-200/80 bg-white transition-transform duration-300 ease-in-out lg:static lg:z-auto lg:translate-x-0 ${
          mobileOpen ? "translate-x-0 shadow-2xl" : "-translate-x-full"
        }`}
      >
        {/* Restaurant Header */}
        <div className="flex h-18 shrink-0 items-center justify-between border-b border-stone-100 px-6">
          <div className="min-w-0">
            <h2 className="truncate text-base font-black tracking-tight text-slate-900">
              {restaurantProfile.name || "Restaurant Admin"}
            </h2>
            <div className="flex items-center gap-1.5 mt-0.5">
              <span className="h-2 w-2 rounded-full bg-emerald-500 animate-pulse" />
              <p className="text-[11px] font-semibold text-emerald-600 uppercase tracking-wider">
                Admin Portal
              </p>
            </div>
          </div>

          {/* Mobile close button */}
          <button
            type="button"
            onClick={onCloseMobile}
            className="flex h-8 w-8 items-center justify-center rounded-lg text-slate-400 hover:bg-stone-100 hover:text-slate-600 lg:hidden"
            aria-label="Close sidebar"
          >
            <FiX className="h-5 w-5" />
          </button>
        </div>

        {/* Sidebar Navigation */}
        <div className="flex flex-1 flex-col justify-between overflow-y-auto p-4">
          <nav className="space-y-1.5" aria-label="Sidebar Navigation">
            {/* 1. Overview */}
            <NavLink
              to="/admin/overview"
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive || isOverviewActive
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/25 font-bold"
                    : "text-slate-700 hover:bg-stone-100/80 hover:text-orange-600"
                }`
              }
            >
              <FiGrid className="h-4 w-4 shrink-0" />
              <span>Overview</span>
            </NavLink>

            {/* 2. Orders */}
            <NavLink
              to="/admin/orders"
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/25 font-bold"
                    : "text-slate-700 hover:bg-stone-100/80 hover:text-orange-600"
                }`
              }
            >
              <div className="flex items-center gap-2.5">
                <FiShoppingBag className="h-4 w-4 shrink-0" />
                <span>Orders</span>
              </div>
              {liveOrdersCount > 0 && (
                <span
                  className={`rounded-full px-2 py-0.5 text-[10px] font-black transition-colors ${
                    location.pathname.startsWith("/admin/orders")
                      ? "bg-white/20 text-white"
                      : "bg-orange-100 text-orange-700"
                  }`}
                >
                  {liveOrdersCount}
                </span>
              )}
            </NavLink>

            {/* 3. Menu */}
            <NavLink
              to="/admin/menu"
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-500 text-white shadow-sm shadow-orange-500/25"
                    : "text-slate-700 hover:bg-stone-100/80 hover:text-orange-600"
                }`
              }
            >
              <FiBookOpen className="h-4 w-4 shrink-0" />
              <span>Menu</span>
            </NavLink>

            {/* 3. Offers */}
            <NavLink
              to="/admin/offers"
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-500 text-white shadow-sm shadow-orange-500/25"
                    : "text-slate-700 hover:bg-stone-100/80 hover:text-orange-600"
                }`
              }
            >
              <FiPercent className="h-4 w-4 shrink-0" />
              <span>Offers</span>
            </NavLink>

            {/* 4. Profile */}
            <NavLink
              to="/admin/profile"
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-500 text-white shadow-sm shadow-orange-500/25"
                    : "text-slate-700 hover:bg-stone-100/80 hover:text-orange-600"
                }`
              }
            >
              <FiUser className="h-4 w-4 shrink-0" />
              <span>Profile</span>
            </NavLink>

            {/* 5. Setting */}
            <NavLink
              to="/admin/settings"
              onClick={onCloseMobile}
              className={({ isActive }) =>
                `flex w-full items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold transition-all duration-200 ${
                  isActive
                    ? "bg-orange-500 text-white shadow-sm shadow-orange-500/25"
                    : "text-slate-700 hover:bg-stone-100/80 hover:text-orange-600"
                }`
              }
            >
              <FiSettings className="h-4 w-4 shrink-0" />
              <span>Setting</span>
            </NavLink>
          </nav>

          {/* 6. Logout (at last down of sidebar) */}
          <div className="pt-3 border-t border-stone-100">
            <button
              type="button"
              onClick={() => {
                onCloseMobile();
                onLogoutClick();
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-xl px-4 py-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 hover:text-red-700"
            >
              <FiLogOut className="h-4 w-4 shrink-0 text-red-500" />
              <span>Logout</span>
            </button>
          </div>
        </div>
      </aside>
    </>
  );
}
