import { Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardTitle,
} from "@/components/ui/card";

export default function ThemeSelectionTab({
  themeOptions,
  selectedTheme,
  setSelectedTheme,
}) {
  return (
    <div className="space-y-4">
      {/* Header section */}
      <div className="flex items-center justify-between">
        <div>
          <h4 className="text-sm font-black text-slate-900">
            Choose Hero Aura Banner Theme
          </h4>
          <p className="text-xs text-slate-500">
            Pick a vibrant color gradient for your profile banner and member pass.
          </p>
        </div>
        <Badge
          variant="outline"
          className="h-auto bg-amber-50 text-amber-800 border border-amber-200 text-[10px] font-bold"
        >
          {themeOptions.length} Color Themes
        </Badge>
      </div>

      {/* Grid of theme options */}
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {themeOptions.map((th) => {
          const isSelected = selectedTheme === th.id;
          return (
            <Card
              key={th.id}
              role="button"
              tabIndex={0}
              onClick={() => setSelectedTheme(th.id)}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  setSelectedTheme(th.id);
                }
              }}
              className={`group relative flex cursor-pointer flex-col overflow-hidden rounded-2xl border p-3.5 py-3.5 gap-0 ring-0 text-left transition-all ${
                isSelected
                  ? "border-orange-500 bg-orange-50/40 shadow-md ring-2 ring-orange-500/25"
                  : "border-stone-200 bg-white hover:border-orange-200 hover:bg-stone-50"
              }`}
            >
              {/* Gradient Swatch Banner Preview */}
              <div
                className={`h-14 w-full rounded-xl bg-linear-to-r ${th.bgClass} shadow-inner flex items-center justify-between px-3 text-white`}
              >
                <span className="font-mono text-xs font-black tracking-wider uppercase drop-shadow-sm">
                  {th.label}
                </span>
                {isSelected ? (
                  <Badge
                    variant="secondary"
                    className="h-5 w-5 rounded-full bg-white p-0 text-orange-600 shadow-md flex items-center justify-center border-none"
                  >
                    <Check size={12} strokeWidth={3} />
                  </Badge>
                ) : (
                  <Badge
                    variant="secondary"
                    className="h-auto rounded-md border-0 bg-black/20 px-1.5 py-0.5 text-[10px] font-bold text-white/90 backdrop-blur-xs"
                  >
                    Select
                  </Badge>
                )}
              </div>

              {/* Theme Description Body */}
              <CardContent className="mt-2.5 p-0">
                <div className="flex items-center justify-between">
                  <CardTitle className="text-xs font-black text-slate-900 leading-tight">
                    {th.label}
                  </CardTitle>
                  {isSelected && (
                    <Badge className="bg-orange-500 text-white border-none text-[8px] font-bold py-0 px-1.5 h-auto">
                      Active
                    </Badge>
                  )}
                </div>
                <CardDescription className="mt-0.5 line-clamp-2 text-[11px] text-slate-500 leading-snug">
                  {th.desc}
                </CardDescription>
              </CardContent>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
