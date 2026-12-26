import { Button } from "@/components/ui/button";

export default function AvatarStudioFooter({
  currentAvatar,
  selectedProfileImage = "",
  currentTheme,
  saving = false,
  onClose,
  onSave,
}) {
  return (
    <div className="shrink-0 bg-stone-50 border-t border-stone-200/80 p-4 sm:p-5 flex items-center justify-between gap-3">
      {/* Live mini indicator */}
      <div className="flex items-center gap-2.5 text-xs min-w-0">
        <span className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-xl bg-white shadow-xs border border-stone-200 text-xl">
          {selectedProfileImage ? (
            <img
              src={selectedProfileImage}
              alt="Profile"
              className="h-full w-full object-cover"
            />
          ) : (
            currentAvatar.emoji
          )}
        </span>
        <div className="truncate hidden sm:block">
          <span className="font-bold text-slate-900 block truncate">
            {selectedProfileImage ? "Profile Photo" : currentAvatar.label}
          </span>
          <span className="text-[10px] text-slate-400 block truncate">
            {currentTheme.label}
          </span>
        </div>
      </div>

      {/* Action Buttons: Cancel and Apply */}
      <div className="flex items-center gap-2.5 shrink-0">
        <Button
          type="button"
          variant="outline"
          disabled={saving}
          onClick={onClose}
          className="h-10 rounded-xl border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-100"
        >
          Cancel
        </Button>
        <Button
          type="button"
          disabled={saving}
          onClick={onSave}
          className="h-10 rounded-xl bg-orange-500 px-6 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600 sm:text-sm disabled:opacity-60"
        >
          {saving ? "Saving..." : "Apply My Style"}
        </Button>
      </div>
    </div>
  );
}
