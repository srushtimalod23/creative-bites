import { Heart, LogIn, LogOut, MapPin, Package } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function NavbarMobileMenu({
  mobileMenuOpen,
  navItems,
  activeSection,
  pathname,
  onNavClick,
  favoritesCount,
  onFavoritesClick,
  currentUser,
  getUserInitial,
  getUserName,
  onLogout,
  onLoginClick,
  onRegisterClick,
  navigate,
  setMobileMenuOpen,
}) {
  if (!mobileMenuOpen) return null;

  return (
    <div className="border-t border-stone-200/80 bg-white px-4 py-4 shadow-xl shadow-slate-900/5 sm:px-6 sm:py-5 md:px-8 lg:hidden">
      <nav className="space-y-1.5">
        {/* Navigation Links */}
        {navItems.map((item) => {
          const isActive = item.section
            ? pathname === "/" && activeSection === item.section
            : pathname === item.href;

          return (
            <a
              key={item.label}
              href={item.section ? `${item.href}${item.section}` : item.href}
              onClick={(event) => {
                event.preventDefault();
                onNavClick(item);
              }}
              aria-current={isActive ? "page" : undefined}
              className={`flex cursor-pointer items-center justify-between rounded-xl px-3.5 py-3 text-sm font-bold transition sm:px-4 sm:py-3.5 ${
                isActive
                  ? "bg-orange-50 text-orange-500"
                  : "text-slate-600 hover:bg-stone-50 hover:text-orange-500"
              }`}
            >
              <span>{item.label}</span>
              <span className="text-xs text-slate-300">→</span>
            </a>
          );
        })}

        {/* Mobile Favorites */}
        <Button
          type="button"
          variant="outline"
          onClick={onFavoritesClick}
          className="mt-2 flex h-auto w-full cursor-pointer items-center justify-between rounded-xl border border-orange-100 bg-orange-50 px-3.5 py-3 text-left text-sm font-bold text-orange-600 shadow-none transition hover:bg-orange-100 hover:text-orange-600 sm:px-4 sm:py-3.5"
        >
          <span className="flex items-center gap-3">
            <Heart
              size={17}
              fill={favoritesCount > 0 ? "currentColor" : "none"}
              className="size-4.25"
            />
            <span>Favorites</span>
          </span>

          {favoritesCount > 0 && (
            <Badge className="flex h-6 min-w-6 items-center justify-center rounded-full border-transparent bg-orange-500 px-1.5 text-[10px] font-black text-white shadow-none hover:bg-orange-500">
              {favoritesCount}
            </Badge>
          )}
        </Button>

        {/* Mobile Account */}
        {currentUser ? (
          <>
            {/* Profile */}
            <div
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/profile");
              }}
              className="mt-2 flex cursor-pointer items-center justify-between rounded-xl bg-stone-50 p-3.5 transition hover:bg-orange-50"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-500 text-xs font-black text-white">
                  {currentUser?.profileImage ? (
                    <img
                      src={currentUser.profileImage}
                      alt={getUserName()}
                      className="h-full w-full object-cover"
                    />
                  ) : (
                    getUserInitial()
                  )}
                </div>
                <div className="min-w-0">
                  <p className="truncate text-sm font-bold text-slate-900">
                    {getUserName()}
                  </p>
                  <p className="truncate text-[11px] text-slate-400">
                    {currentUser.email}
                  </p>
                </div>
              </div>
              <span className="text-xs font-bold text-orange-500">
                View Profile →
              </span>
            </div>

            {/* Orders Link */}
            <Button
              type="button"
              variant="outline"
              onClick={() => {
                setMobileMenuOpen(false);
                navigate("/profile?tab=orders");
              }}
              className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-left text-sm font-bold text-slate-700 shadow-none transition hover:bg-stone-50 hover:text-orange-500 sm:px-4 sm:py-3.5"
            >
              <Package size={17} className="size-4.25 text-slate-500" />
              <span>My Orders</span>
            </Button>

            {/* Logout */}
            <Button
              type="button"
              variant="outline"
              onClick={onLogout}
              className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-xl border border-stone-200 bg-white px-3.5 py-3 text-left text-sm font-bold text-red-600 shadow-none transition hover:bg-red-50 hover:text-red-700 sm:px-4 sm:py-3.5"
            >
              <LogOut size={17} className="size-4.25 text-red-500" />
              <span>Logout</span>
            </Button>
          </>
        ) : (
          <>
            {/* Mobile Login */}
            <Button
              type="button"
              onClick={onLoginClick}
              className="mt-2 flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-xl bg-orange-500 px-3.5 py-3 text-left text-sm font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 sm:px-4 sm:py-3.5"
            >
              <LogIn size={17} className="size-4.25" />
              <span>Login</span>
            </Button>

            {/* Mobile Create Account */}
            <Button
              type="button"
              variant="outline"
              onClick={onRegisterClick}
              className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-xl border border-orange-200 bg-orange-50 px-3.5 py-3 text-left text-sm font-bold text-orange-600 shadow-none transition hover:bg-orange-100 hover:text-orange-600 sm:px-4 sm:py-3.5"
            >
              <span>Create Account</span>
            </Button>
          </>
        )}
      </nav>

      {/* Delivery Info */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl bg-stone-50 p-3.5 sm:p-4">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500 sm:h-10 sm:w-10">
          <MapPin size={17} className="size-4.25" />
        </div>

        <div className="min-w-0">
          <p className="text-xs font-bold text-slate-900">
            Delivering fresh food
          </p>
          <p className="mt-0.5 text-[11px] text-slate-400">
            Fast delivery near you
          </p>
        </div>
      </div>
    </div>
  );
}
