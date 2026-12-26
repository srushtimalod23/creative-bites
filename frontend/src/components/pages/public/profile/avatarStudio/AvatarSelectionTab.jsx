import { useRef } from "react";
import { Check, Camera, X } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AvatarSelectionTab({
  avatarOptions,
  selectedAvatar,
  setSelectedAvatar,
  selectedProfileImage = "",
  onSelectPhotoFile,
  onRemovePhoto,
  currentAvatar,
}) {
  const fileInputRef = useRef(null);

  return (
    <div className="space-y-3.5">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div>
          <h4 className="text-sm font-black text-slate-900">
            Select Your Foodie Icon
          </h4>
          <p className="text-xs text-slate-500">
            Currently selected:{" "}
            <span className="font-bold text-orange-600">
              {selectedProfileImage
                ? "Uploaded Profile Photo"
                : `${currentAvatar.emoji} ${currentAvatar.label}`}
            </span>
          </p>
        </div>

        <div className="flex items-center gap-2">
          <input
            ref={fileInputRef}
            type="file"
            accept="image/*"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) onSelectPhotoFile?.(file);
              e.target.value = "";
            }}
            className="hidden"
          />
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => fileInputRef.current?.click()}
            className="h-7 cursor-pointer gap-1 rounded-full border-orange-200 bg-orange-50 px-2.5 text-[10px] font-bold text-orange-600 hover:bg-orange-100"
          >
            <Camera size={12} />
            <span>{selectedProfileImage ? "Change Photo" : "Upload Photo"}</span>
          </Button>
          {selectedProfileImage && (
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onRemovePhoto}
              className="h-7 cursor-pointer gap-1 rounded-full px-2 text-[10px] font-bold text-rose-600 hover:bg-rose-50"
            >
              <X size={12} />
              <span>Remove</span>
            </Button>
          )}
          <Badge className="bg-orange-50 text-orange-600 border border-orange-200 text-[10px] font-bold">
            {avatarOptions.length} Foodie Icons
          </Badge>
        </div>
      </div>

      {/* CLEAN ICON-ONLY GRID */}
      <div className="grid grid-cols-4 sm:grid-cols-5 md:grid-cols-6 lg:grid-cols-7 gap-2.5 sm:gap-3">
        {avatarOptions.map((opt) => {
          const isSelected = !selectedProfileImage && selectedAvatar === opt.id;
          return (
            <button
              key={opt.id}
              type="button"
              onClick={() => setSelectedAvatar(opt.id)}
              title={opt.label}
              className={`group relative flex aspect-square cursor-pointer flex-col items-center justify-center rounded-2xl border transition-all duration-200 ${
                isSelected
                  ? "border-orange-500 bg-orange-50/80 shadow-md ring-2 ring-orange-500/30 scale-105"
                  : "border-stone-200 bg-white hover:border-orange-200 hover:bg-stone-50/80 hover:scale-105"
              }`}
            >
              {isSelected && (
                <span className="absolute top-1.5 right-1.5 flex h-4 w-4 items-center justify-center rounded-full bg-orange-500 text-white shadow-xs">
                  <Check size={10} strokeWidth={3} />
                </span>
              )}

              <span className="text-3xl sm:text-4xl transition-transform duration-200 group-hover:scale-110 select-none">
                {opt.emoji}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
