import { ChevronDown, LogOut, Package, User } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function DesktopAccountMenu({
  currentUser,
  accountMenuOpen,
  setAccountMenuOpen,
  accountMenuRef,
  getUserInitial,
  getUserName,
  onLogout,
  navigate,
}) {
  return (
    <div ref={accountMenuRef} className="relative hidden lg:block">
      <Button
        type="button"
        onClick={() => setAccountMenuOpen((open) => !open)}
        className="flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-3 text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:bg-orange-600 hover:shadow-xl hover:shadow-orange-500/30 active:scale-95"
      >
        <div className="flex h-6 w-6 items-center justify-center overflow-hidden rounded-lg bg-white/20 text-[10px] font-black">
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
        <span className="max-w-24 truncate text-xs font-bold">
          {getUserName()}
        </span>
        <ChevronDown
          size={14}
          className={`size-3.5 transition-transform ${
            accountMenuOpen ? "rotate-180" : ""
          }`}
        />
      </Button>

      {/* Account Dropdown */}
      {accountMenuOpen && (
        <div className="absolute right-0 top-[calc(100%+10px)] z-100 w-72 overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-2xl shadow-slate-900/10">
          {/* Profile Header */}
          <div
            onClick={() => {
              setAccountMenuOpen(false);
              navigate("/profile");
            }}
            className="flex cursor-pointer items-center gap-3 border-b border-stone-100 bg-stone-50/80 p-4 transition hover:bg-orange-50/50"
          >
            <div className="flex h-11 w-11 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-orange-500 text-sm font-black text-white">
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
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-bold text-slate-900">
                {getUserName()}
              </p>
              <p className="truncate text-xs text-slate-400">
                {currentUser.email}
              </p>
            </div>
            <span className="text-xs font-bold text-orange-500">View →</span>
          </div>

          {/* Profile Link */}
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setAccountMenuOpen(false);
              navigate("/profile?tab=settings");
            }}
            className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-none border-b border-stone-100 px-4 py-3 text-left text-sm font-semibold text-slate-700 shadow-none transition hover:bg-orange-50/70 hover:text-orange-600"
          >
            <User size={16} className="size-4 text-slate-400" />
            <span>My Profile & Details</span>
          </Button>

          {/* Orders Link */}
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setAccountMenuOpen(false);
              navigate("/profile?tab=orders");
            }}
            className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-none border-b border-stone-100 px-4 py-3 text-left text-sm font-semibold text-slate-700 shadow-none transition hover:bg-orange-50/70 hover:text-orange-600"
          >
            <Package size={16} className="size-4 text-slate-400" />
            <span>My Orders</span>
          </Button>

          {/* Admin Portal Link */}
          <Button
            type="button"
            variant="ghost"
            onClick={() => {
              setAccountMenuOpen(false);
              navigate("/admin/overview");
            }}
            className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-none border-b border-stone-100 px-4 py-3 text-left text-sm font-semibold text-slate-700 shadow-none transition hover:bg-orange-50/70 hover:text-orange-600"
          >
            <span className="text-base leading-none">👨‍🍳</span>
            <span>Restaurant Admin Portal</span>
          </Button>

          {/* Logout */}
          <Button
            type="button"
            variant="ghost"
            onClick={onLogout}
            className="flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-none px-4 py-3 text-left text-sm font-semibold text-red-600 shadow-none transition hover:bg-red-50 hover:text-red-700"
          >
            <LogOut size={16} className="size-4 text-red-500" />
            <span>Logout</span>
          </Button>
        </div>
      )}
    </div>
  );
}
