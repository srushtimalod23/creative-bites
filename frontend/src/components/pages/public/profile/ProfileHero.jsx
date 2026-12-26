import {
  ArrowLeft,
  Crown,
  Palette,
  Edit2,
  ShieldCheck,
  Sparkles,
  Mail,
  Phone,
  LogOut,
  Package,
  Heart,
  MapPin,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import VipCard3D from "./VipCard3D";

export default function ProfileHero({
  user,
  ordersCount,
  favoritesCount,
  addressesCount,
  currentAvatarConfig,
  currentThemeConfig,
  initials,
  onNavigateHome,
  onSelectTab,
  onOpenAvatarStudio,
  onOpenLogout,
}) {
  return (
    <section
      className={`relative overflow-hidden bg-linear-to-r ${currentThemeConfig.bgClass} px-4 pt-4 pb-12 text-white transition-colors duration-500 sm:px-6 sm:pt-5 sm:pb-14 md:px-8 lg:px-12`}
    >
      {/* Soft Ambient Glow & Modern Lighting Layers */}
      <div className="pointer-events-none absolute inset-0 bg-linear-to-b from-white/20 via-transparent to-black/15" />
      <div className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-rose-400/25 blur-3xl sm:h-96 sm:w-96" />
      <div className="pointer-events-none absolute -bottom-24 left-1/3 h-72 w-72 rounded-full bg-amber-300/25 blur-3xl" />

      <div className="relative mx-auto max-w-6xl">
        {/* Top Bar: Back to Menu & Persona Customizer */}
        <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
          <Button
            type="button"
            variant="outline"
            onClick={onNavigateHome}
            className="flex h-auto cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/15 px-3 py-1.5 text-xs font-bold text-white shadow-sm backdrop-blur-md transition hover:bg-white/25 hover:text-white"
          >
            <ArrowLeft
              size={14}
              className="size-3.5 transition-transform duration-200 hover:-translate-x-0.5"
            />
            <span>Back to Menu</span>
          </Button>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              onClick={onOpenAvatarStudio}
              className="flex h-auto cursor-pointer items-center gap-1.5 rounded-full border border-white/30 bg-white/20 px-3 py-1.5 text-xs font-bold text-white shadow-sm backdrop-blur-md transition hover:bg-white hover:text-stone-900"
            >
              <Palette size={13} />
              <span>Customize Style & Aura</span>
            </Button>

            <Badge className="inline-flex h-auto items-center gap-1.5 rounded-full border border-amber-300/40 bg-amber-400/25 px-3 py-1.5 text-xs font-black text-amber-100 shadow-sm backdrop-blur-md">
              <Crown size={12} className="text-amber-200 fill-amber-300" />
              <span>CraveBite Gold VIP</span>
            </Badge>
          </div>
        </div>

        {/* Profile Identity Card & 3D VIP Pass Row */}
        <div className="grid grid-cols-1 items-center gap-5 sm:gap-6 lg:gap-8 lg:grid-cols-12">
          {/* Left Column: Avatar & User Info (7 cols) */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center lg:col-span-7">
            {/* Dynamic Illustrated Foodie Avatar or Uploaded Profile Photo */}
            <div className="relative flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl border-2 border-white/60 bg-white/25 shadow-2xl backdrop-blur-md sm:h-24 sm:w-24">
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.firstName || "Profile"}
                  className="h-full w-full rounded-[22px] object-cover"
                />
              ) : user?.avatar && user.avatar !== "monogram" ? (
                <span className="text-4xl sm:text-5xl drop-shadow-md">
                  {currentAvatarConfig.emoji}
                </span>
              ) : (
                <span className="text-2xl font-black text-white sm:text-3xl">
                  {initials}
                </span>
              )}

              {/* Verified Crown Badge */}
              <button
                type="button"
                onClick={onOpenAvatarStudio}
                className="group absolute -bottom-1 -right-1 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-linear-to-tr from-amber-400 to-yellow-300 text-stone-900 shadow-lg ring-2 ring-white transition hover:scale-110"
                title="Change Avatar & Style"
              >
                <Edit2 size={13} className="text-stone-900" />
              </button>
            </div>

            {/* Name, Persona Title & Details */}
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2">
                <h1 className="text-2xl font-black tracking-tight sm:text-3xl text-white drop-shadow-xs">
                  {user.firstName} {user.lastName}
                </h1>
                <Badge className="flex h-auto items-center gap-1 rounded-full border-none bg-emerald-500/90 px-2 py-0.5 text-[10px] font-black text-white shadow-xs">
                  <ShieldCheck size={11} className="text-white" />
                  <span>Verified VIP</span>
                </Badge>
              </div>

              {/* Foodie Custom Persona Tag */}
              <div className="mt-1.5 flex items-center gap-2">
                <Badge className="border border-white/40 bg-black/20 text-xs font-bold text-white backdrop-blur-md shadow-xs">
                  <Sparkles size={11} className="mr-1 text-amber-200" />
                  {user?.foodieTitle ||
                    "Supreme Spice Explorer & Pizza Connoisseur"}
                </Badge>
              </div>

              <div className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-white/85 sm:text-sm">
                <span className="flex items-center gap-1">
                  <Mail size={13} />
                  <span className="truncate">{user.email}</span>
                </span>
                {user.phone && (
                  <span className="flex items-center gap-1">
                    <Phone size={13} />
                    <span>{user.phone}</span>
                  </span>
                )}
              </div>

              <p className="mt-2 line-clamp-1 max-w-xl text-xs text-white/80 sm:text-sm">
                {user.bio}
              </p>

              {/* Action Buttons */}
              <div className="mt-2.5 flex flex-wrap items-center gap-2">
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onSelectTab("settings")}
                  className="flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-white/30 bg-white/20 px-3 text-xs font-bold text-white shadow-sm backdrop-blur-md transition hover:bg-white hover:text-stone-900"
                >
                  <Edit2 size={13} />
                  <span>Edit Profile Info</span>
                </Button>

                <Button
                  type="button"
                  size="sm"
                  variant="outline"
                  onClick={onOpenLogout}
                  className="flex h-8 cursor-pointer items-center gap-1.5 rounded-xl border border-white/25 bg-black/20 px-3 text-xs font-bold text-white shadow-sm backdrop-blur-md transition hover:bg-red-500 hover:border-red-500 hover:text-white"
                >
                  <LogOut size={13} />
                  <span>Logout</span>
                </Button>
              </div>
            </div>
          </div>

          {/* Right Column: Interactive 3D VIP Holographic Card (5 cols) */}
          <div className="lg:col-span-5">
            <VipCard3D user={user} theme={user?.theme || "sunset"} />
          </div>
        </div>

        {/* Quick Stat Cards Grid */}
        <div className="mt-7 sm:mt-9 grid grid-cols-2 gap-2.5 sm:grid-cols-4 sm:gap-3">
          <button
            type="button"
            onClick={() => onSelectTab("orders")}
            className="group flex cursor-pointer flex-col rounded-2xl border border-white/30 bg-white/20 p-2.5 sm:p-3 text-left backdrop-blur-md transition hover:bg-white/30 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-white drop-shadow-xs sm:text-xs">
                Orders Placed
              </span>
              <Package
                size={16}
                className="text-white transition-transform group-hover:scale-110"
              />
            </div>
            <p className="mt-0.5 text-xl font-black text-white sm:text-2xl drop-shadow-xs">
              {ordersCount}
            </p>
            <span className="mt-0.5 text-[9px] text-white/90 sm:text-[10px] font-semibold">
              View complete history →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("favorites")}
            className="group flex cursor-pointer flex-col rounded-2xl border border-white/30 bg-white/20 p-2.5 sm:p-3 text-left backdrop-blur-md transition hover:bg-white/30 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-white drop-shadow-xs sm:text-xs">
                Saved Favorites
              </span>
              <Heart
                size={16}
                className="text-white transition-transform group-hover:scale-110"
              />
            </div>
            <p className="mt-0.5 text-xl font-black text-white sm:text-2xl drop-shadow-xs">
              {favoritesCount}
            </p>
            <span className="mt-0.5 text-[9px] text-white/90 sm:text-[10px] font-semibold">
              Your favorite dishes →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("addresses")}
            className="group flex cursor-pointer flex-col rounded-2xl border border-white/30 bg-white/20 p-2.5 sm:p-3 text-left backdrop-blur-md transition hover:bg-white/30 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-white drop-shadow-xs sm:text-xs">
                Saved Locations
              </span>
              <MapPin
                size={16}
                className="text-white transition-transform group-hover:scale-110"
              />
            </div>
            <p className="mt-0.5 text-xl font-black text-white sm:text-2xl drop-shadow-xs">
              {addressesCount}
            </p>
            <span className="mt-0.5 text-[9px] text-white/90 sm:text-[10px] font-semibold">
              Manage locations →
            </span>
          </button>

          <button
            type="button"
            onClick={() => onSelectTab("quests")}
            className="group flex cursor-pointer flex-col rounded-2xl border border-white/30 bg-white/20 p-2.5 sm:p-3 text-left backdrop-blur-md transition hover:bg-white/30 shadow-xs"
          >
            <div className="flex items-center justify-between">
              <span className="text-[10px] font-black uppercase tracking-wider text-white drop-shadow-xs sm:text-xs">
                Crave Coins & XP
              </span>
              <Sparkles
                size={16}
                className="text-amber-100 transition-transform group-hover:scale-110"
              />
            </div>
            <p className="mt-0.5 text-xl font-black text-white sm:text-2xl drop-shadow-xs">
              {user?.loyalty?.xp ?? 0} pts
            </p>
            <span className="mt-0.5 text-[9px] text-amber-100 font-bold sm:text-[10px]">
              {user?.loyalty?.tierTitle || "Track your quests & rewards"} →
            </span>
          </button>
        </div>
      </div>
    </section>
  );
}
