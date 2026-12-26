import { Sparkles, Plus, Check, RefreshCw } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { useTasteDna } from "@/hooks/useTasteDna";
import { TASTE_SLIDERS_CONFIG } from "@/data/tasteDnaData";

/* =========================================================
   ARCHETYPE HERO BANNER
========================================================= */

function ArchetypeHeroBanner({ archetype, savedSuccess, onSave, onReset }) {
  return (
    <Card className="overflow-hidden rounded-2xl border border-stone-200 bg-linear-to-br from-amber-50 via-white to-orange-50/50 p-6 shadow-sm">
      <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex items-start gap-4">
          <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl bg-white text-3xl shadow-md ring-1 ring-amber-200 sm:h-20 sm:w-20 sm:text-4xl">
            <span>{archetype.emoji}</span>
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <Badge
                className={`h-auto rounded-full px-3 py-1 text-xs font-black shadow-sm ${archetype.badgeColor}`}
              >
                {archetype.title}
              </Badge>
              <Badge
                variant="outline"
                className="border-amber-300 bg-amber-50 text-[10px] font-bold text-amber-800"
              >
                <Sparkles size={11} className="mr-1" /> Taste DNA Match 98%
              </Badge>
            </div>
            <p className="mt-2 max-w-xl text-xs leading-relaxed text-slate-600 sm:text-sm">
              {archetype.desc}
            </p>
          </div>
        </div>

        <div className="flex shrink-0 gap-2 sm:flex-col">
          <Button
            type="button"
            onClick={onSave}
            className="flex h-9 items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            {savedSuccess ? (
              <>
                <Check size={14} className="text-emerald-300" />
                <span>DNA Saved!</span>
              </>
            ) : (
              <>
                <Sparkles size={14} />
                <span>Save DNA</span>
              </>
            )}
          </Button>
          <Button
            type="button"
            variant="outline"
            onClick={onReset}
            className="h-9 rounded-xl border-stone-200 text-xs font-semibold text-slate-600 hover:bg-stone-50"
          >
            <RefreshCw size={12} className="mr-1" />
            Reset Defaults
          </Button>
        </div>
      </div>
    </Card>
  );
}

/* =========================================================
   UNIFIED TASTE SLIDER
========================================================= */

function TasteSlider({ config, value, onChange }) {
  return (
    <div>
      <div className="flex items-center justify-between text-xs font-bold text-slate-800">
        <span className="flex items-center gap-1.5">
          {config.icon}
          <span>{config.title}</span>
        </span>
        <span className={`font-mono ${config.valueColor}`}>
          {value}% • {config.getStatus(value)}
        </span>
      </div>
      <input
        type="range"
        min="0"
        max="100"
        value={value}
        onChange={(e) => onChange(config.key, e.target.value)}
        className={`mt-2 h-2.5 w-full cursor-pointer appearance-none rounded-lg bg-stone-100 ${config.accentClass}`}
      />
      <div className="mt-1 flex justify-between text-[10px] text-slate-400">
        {config.ticks.map((tick, index) => (
          <span key={index}>{tick}</span>
        ))}
      </div>
    </div>
  );
}

/* =========================================================
   MATCHED DISHES RECOMMENDATIONS CARD
========================================================= */

function MatchedDishesCard({ dishes, onQuickAdd }) {
  return (
    <Card className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm">
      <div className="flex items-center justify-between border-b border-stone-100 pb-3">
        <div className="flex items-center gap-2">
          <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <Sparkles size={14} />
          </div>
          <div>
            <h3 className="text-xs font-black uppercase tracking-wider text-slate-800">
              DNA-Matched Dishes
            </h3>
            <p className="text-[10px] text-slate-400">Based on your sliders</p>
          </div>
        </div>
        <Badge className="border-emerald-200 bg-emerald-50 text-[10px] text-emerald-700">
          Live Match
        </Badge>
      </div>

      <div className="mt-3 space-y-3">
        {dishes.map((dish) => (
          <div
            key={dish.id}
            className="group flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-stone-50/60 p-2.5 transition hover:border-orange-200 hover:bg-orange-50/30"
          >
            <div className="flex min-w-0 items-center gap-2.5">
              <img
                src={dish.image}
                alt={dish.name}
                className="h-12 w-12 shrink-0 rounded-lg object-cover"
              />
              <div className="min-w-0">
                <p className="truncate text-xs font-bold text-slate-800">
                  {dish.name}
                </p>
                <p className="text-[10px] text-slate-400">
                  {dish.category}
                </p>
                <p className="font-mono text-xs font-black text-orange-600">
                  ₹{dish.price}
                </p>
              </div>
            </div>

            <Button
              type="button"
              size="sm"
              onClick={() => onQuickAdd(dish)}
              className="flex h-8 shrink-0 items-center gap-1 rounded-lg bg-orange-500 px-2.5 text-[11px] font-bold text-white shadow-sm hover:bg-orange-600"
            >
              <Plus size={12} />
              <span>Add</span>
            </Button>
          </div>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-amber-200/50 bg-amber-50/80 p-3 text-[11px] text-amber-900">
        <span className="font-bold">Pro Tip:</span> Whenever you slide your
        flavor preferences, your CraveBite home recommendations adapt
        automatically!
      </div>
    </Card>
  );
}

/* =========================================================
   MAIN TASTE DNA MATRIX COMPONENT
========================================================= */

export default function TasteDnaMatrix({
  user,
  onUpdateTasteDna,
  onAddToCart,
  openCart,
}) {
  const {
    dna,
    savedSuccess,
    archetype,
    matchedDishes,
    handleSliderChange,
    handleSave,
    resetDna,
    handleQuickAdd,
  } = useTasteDna({ user, onUpdateTasteDna, onAddToCart, openCart });

  return (
    <div className="space-y-6">
      {/* Archetype Hero Banner */}
      <ArchetypeHeroBanner
        archetype={archetype}
        savedSuccess={savedSuccess}
        onSave={handleSave}
        onReset={resetDna}
      />

      {/* Main Grid: Sliders on left, AI Matches on right */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
        {/* Interactive Sliders (2 Cols) */}
        <Card className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm lg:col-span-2">
          <CardHeader className="p-0 pb-5">
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-lg font-black text-slate-900">
                  Interactive Flavor Calibration
                </CardTitle>
                <CardDescription className="text-xs text-slate-500">
                  Slide each dimension to fine-tune your CraveBite flavor profile
                  and menu suggestions.
                </CardDescription>
              </div>
              <span className="font-mono text-xs font-extrabold text-orange-500">
                LIVE CALIBRATION
              </span>
            </div>
          </CardHeader>

          <CardContent className="space-y-6 p-0 pt-2">
            {TASTE_SLIDERS_CONFIG.map((config) => (
              <TasteSlider
                key={config.key}
                config={config}
                value={dna[config.key]}
                onChange={handleSliderChange}
              />
            ))}
          </CardContent>
        </Card>

        {/* DNA-Matched Recommendations (1 Col) */}
        <div className="space-y-4">
          <MatchedDishesCard
            dishes={matchedDishes}
            onQuickAdd={handleQuickAdd}
          />
        </div>
      </div>
    </div>
  );
}
