import { Sparkles } from "lucide-react";
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

const STUDIO_TABS = [
  { id: "avatar", icon: "👤", label: "Foodie Avatar" },
  { id: "theme", icon: "🎨", label: "Aura Theme" },
  { id: "title", icon: "✨", label: "Persona Title" },
];

export default function AvatarStudioHeader({
  activeTab,
  setActiveTab,
  selectedAvatar,
  selectedProfileImage = "",
  currentAvatar,
  currentTheme,
}) {
  return (
    <div className="shrink-0 bg-white border-b border-stone-100 p-5 pb-3 sm:p-6 sm:pb-4">
      {/* Header Info */}
      <div className="flex items-start justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl bg-orange-100 text-orange-600 shadow-sm">
            <Sparkles size={20} />
          </div>
          <DialogHeader className="gap-0 text-left">
            <DialogTitle className="text-lg font-black text-slate-900 sm:text-xl">
              Foodie Persona & Theme Studio
            </DialogTitle>
            <DialogDescription className="mt-0.5 text-xs text-slate-500">
              Personalize your foodie avatar, profile aura banner, and custom
              title badge.
            </DialogDescription>
          </DialogHeader>
        </div>
      </div>

      {/* Tabular Navigation Pills */}
      <div className="mt-4 flex gap-1.5 rounded-xl bg-stone-100/90 p-1 sm:gap-2">
        {STUDIO_TABS.map((tab) => {
          const isActive = activeTab === tab.id;

          return (
            <Button
              key={tab.id}
              type="button"
              variant="ghost"
              onClick={() => setActiveTab(tab.id)}
              className={`flex flex-1 h-auto cursor-pointer items-center justify-center gap-1.5 rounded-lg py-2 text-xs font-bold transition-all sm:text-sm ${
                isActive
                  ? "bg-white text-orange-600 shadow-sm hover:bg-white hover:text-orange-600"
                  : "text-slate-600 hover:text-slate-900 hover:bg-transparent"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>

              {tab.id === "avatar" && (selectedProfileImage || selectedAvatar) && (
                <Badge
                  variant="secondary"
                  className="hidden sm:inline-flex border-none text-xs px-1.5 py-0.5 rounded-full bg-orange-50 text-orange-600 font-extrabold h-auto"
                >
                  {selectedProfileImage ? (
                    <img
                      src={selectedProfileImage}
                      alt="Profile"
                      className="h-4 w-4 rounded-full object-cover"
                    />
                  ) : (
                    currentAvatar.emoji
                  )}
                </Badge>
              )}

              {tab.id === "theme" && (
                <span
                  className={`hidden sm:inline h-2.5 w-2.5 rounded-full ${currentTheme.previewDot}`}
                />
              )}
            </Button>
          );
        })}
      </div>
    </div>
  );
}
