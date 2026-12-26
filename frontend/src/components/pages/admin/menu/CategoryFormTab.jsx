import { FiEye } from "react-icons/fi";
import { DialogFooter } from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { CATEGORY_EMOJI_OPTIONS } from "./menuConstants";

export default function CategoryFormTab({
  editingCatId,
  newCatName,
  setNewCatName,
  newCatIcon,
  setNewCatIcon,
  categoryFormError = "",
  savingCategory = false,
  onResetCatForm,
  onOpenChange,
  onSubmit,
}) {
  return (
    <form onSubmit={onSubmit} className="space-y-4 text-xs">
      {/* 50% Input and 50% Live Preview in Front */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 items-end">
        {/* Left (50%): Category Tab Name */}
        <div>
          <Label className="font-bold text-slate-800 flex items-center justify-between mb-1.5">
            <span>Category Tab Name *</span>
            {editingCatId && (
              <span className="text-[10px] text-amber-600 font-semibold">
                Editing ID: {editingCatId}
              </span>
            )}
          </Label>
          <Input
            type="text"
            placeholder="e.g. Pasta & Noodles, Chef's Specials..."
            value={newCatName}
            onChange={(e) => setNewCatName(e.target.value)}
            required
            className="text-xs h-9 bg-white"
            autoFocus
          />
        </div>

        {/* Right (50%): Live Preview in Front of Input */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="font-bold text-slate-800 flex items-center gap-1.5">
              <FiEye className="size-3.5 text-orange-500" />
              <span>Live Tab Preview</span>
            </span>
            <span className="text-[10px] text-slate-400 font-normal">
              Menu bar view
            </span>
          </div>
          <div className="h-9 px-3 rounded-xl border border-dashed border-stone-300 bg-stone-50/80 flex items-center">
            <div className="inline-flex items-center gap-1.5 rounded-lg bg-orange-500 text-white px-2.5 py-1 text-xs font-semibold shadow-xs max-w-full">
              <span className="text-sm shrink-0">{newCatIcon}</span>
              <span className="truncate max-w-35 sm:max-w-42.5">
                {newCatName.trim() || "Tab Name"}
              </span>
              <Badge
                variant="secondary"
                className="ml-0.5 bg-white/20 text-white text-[10px] font-black px-1.5 py-0 border-none shrink-0"
              >
                0
              </Badge>
            </div>
          </div>
        </div>
      </div>

      {/* Icon / Emoji Selection using Shadcn Button */}
      <div>
        <div className="flex items-center justify-between mb-1.5">
          <Label className="font-bold text-slate-800">
            Choose Icon / Emoji
          </Label>
          <span className="text-[11px] text-slate-500">
            Selected: <span className="text-base font-bold ml-1">{newCatIcon}</span>
          </span>
        </div>
        <div
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="grid grid-cols-8 gap-2 p-2.5 rounded-xl border border-stone-200 bg-stone-50/70 max-h-36 overflow-y-auto scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {CATEGORY_EMOJI_OPTIONS.map((emoji) => (
            <Button
              key={emoji}
              type="button"
              variant={newCatIcon === emoji ? "default" : "outline"}
              size="icon"
              onClick={() => setNewCatIcon(emoji)}
              className={`size-9 text-lg transition-transform ${
                newCatIcon === emoji
                  ? "bg-orange-500 text-white shadow-xs scale-105 hover:bg-orange-600"
                  : "bg-white hover:bg-stone-100 border-stone-200/60"
              }`}
            >
              {emoji}
            </Button>
          ))}
        </div>
      </div>

      {categoryFormError && (
        <div className="rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
          {categoryFormError}
        </div>
      )}

      {/* Form Footer */}
      <DialogFooter className="sticky bottom-0 -mx-6 -mb-5 px-6 py-3.5 border-t border-stone-200 bg-white/95 backdrop-blur-xs flex items-center justify-between gap-2 z-10 m-0">
        <div className="flex items-center gap-2">
          {editingCatId && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              disabled={savingCategory}
              onClick={onResetCatForm}
              className="text-xs text-slate-500 hover:text-slate-700"
            >
              Cancel Edit
            </Button>
          )}
        </div>
        <div className="flex items-center gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            disabled={savingCategory}
            onClick={() => {
              onResetCatForm();
              onOpenChange(false);
            }}
          >
            Close
          </Button>
          <Button
            type="submit"
            size="sm"
            disabled={savingCategory}
            className="bg-orange-500 text-white hover:bg-orange-600 font-bold disabled:opacity-60"
          >
            {savingCategory
              ? "Saving..."
              : editingCatId
                ? "Update Category Tab"
                : "Create Category Tab"}
          </Button>
        </div>
      </DialogFooter>
    </form>
  );
}
