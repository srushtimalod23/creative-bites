import { Heart, LogIn, Menu, ShoppingBag, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import DesktopAccountMenu from "./DesktopAccountMenu";

export default function NavbarActions({
  favoritesCount,
  onFavoritesClick,
  cartCount,
  onCartClick,
  currentUser,
  accountMenuOpen,
  setAccountMenuOpen,
  accountMenuRef,
  getUserInitial,
  getUserName,
  onLogout,
  onLoginClick,
  mobileMenuOpen,
  setMobileMenuOpen,
  navigate,
}) {
  return (
    <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
      {/* Desktop Favorites */}
      <Button
        type="button"
        variant="ghost"
        size="icon"
        onClick={onFavoritesClick}
        aria-label={`Open favorites with ${favoritesCount} items`}
        className="relative hidden h-9 w-9 cursor-pointer items-center justify-center rounded-xl p-0 text-slate-500 shadow-none transition-all duration-300 hover:bg-orange-50 hover:text-orange-500 active:scale-95 sm:h-10 sm:w-10 lg:flex"
      >
        <Heart size={17} strokeWidth={2.2} className="size-4.25 sm:size-4.5" />
        {favoritesCount > 0 && (
          <Badge className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-transparent bg-orange-500 px-1 text-[9px] font-black leading-none text-white shadow-none ring-2 ring-white hover:bg-orange-500 sm:text-[10px]">
            {favoritesCount}
          </Badge>
        )}
      </Button>

      {/* Cart */}
      <Button
        type="button"
        size="icon"
        onClick={onCartClick}
        aria-label={`Open cart with ${cartCount} items`}
        className="relative flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl bg-orange-500 p-0 text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 active:scale-95 sm:h-10 sm:w-10"
      >
        <ShoppingBag
          size={17}
          strokeWidth={2.2}
          className="size-4.25 sm:size-4.5"
        />
        <Badge className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full border-transparent bg-orange-500 px-1 text-[9px] font-black leading-none text-white shadow-none ring-2 ring-white hover:bg-orange-500 sm:text-[10px]">
          {cartCount}
        </Badge>
      </Button>

      {/* Desktop Account / Login */}
      {currentUser ? (
        <DesktopAccountMenu
          currentUser={currentUser}
          accountMenuOpen={accountMenuOpen}
          setAccountMenuOpen={setAccountMenuOpen}
          accountMenuRef={accountMenuRef}
          getUserInitial={getUserInitial}
          getUserName={getUserName}
          onLogout={onLogout}
          navigate={navigate}
        />
      ) : (
        <Button
          type="button"
          onClick={onLoginClick}
          className="hidden h-9 cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-2.5 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 active:scale-95 sm:h-10 sm:gap-2 sm:px-4 sm:text-sm lg:flex"
        >
          <LogIn size={15} strokeWidth={2.2} className="size-3.75 sm:size-4" />
          <span>Login</span>
        </Button>
      )}

      {/* Hamburger Toggle */}
      <Button
        type="button"
        variant="outline"
        size="icon"
        onClick={() => setMobileMenuOpen((open) => !open)}
        aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
        aria-expanded={mobileMenuOpen}
        className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-stone-200 bg-white p-0 text-slate-700 shadow-none transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500 sm:h-10 sm:w-10 lg:hidden"
      >
        {mobileMenuOpen ? (
          <X size={18} className="size-4.5" />
        ) : (
          <Menu size={18} className="size-4.5" />
        )}
      </Button>
    </div>
  );
}
