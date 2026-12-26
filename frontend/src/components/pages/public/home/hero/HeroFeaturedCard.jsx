import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { heroFeaturedItem } from "@/data/heroData";

export default function HeroFeaturedCard({ featuredItem }) {
  const item = featuredItem || heroFeaturedItem;

  return (
    <div className="relative overflow-hidden rounded-[1.75rem] bg-slate-200 shadow-2xl shadow-slate-900/15 sm:rounded-[2rem] md:rounded-[2.25rem]">
      <img
        src={item.imageUrl}
        alt={item.imageAlt}
        className="h-72 w-full object-cover sm:h-96 md:h-120 lg:h-130"
      />

      <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/65 via-transparent to-black/10" />

      {/* Veg */}
      {item.isVeg && (
        <Badge className="absolute right-3 top-3 z-20 inline-flex h-auto items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/90 px-2 py-1 text-[8px] font-extrabold uppercase tracking-wide text-white shadow-lg backdrop-blur-md sm:right-5 sm:top-5 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[10px] lg:right-6 lg:top-6">
          <span className="h-1.5 w-1.5 rounded-full bg-white sm:h-2 sm:w-2" />
          Veg
        </Badge>
      )}

      {/* Open status */}
      <Badge className="absolute left-3 top-3 flex h-auto max-w-[calc(100%-6rem)] items-center gap-2 rounded-full border border-white/30 bg-white/95 px-2.5 py-1.5 shadow-xl backdrop-blur-md sm:left-6 sm:top-6 sm:max-w-none sm:px-3.5 sm:py-2">
        <span className="relative flex h-2.5 w-2.5 shrink-0">
          <span className="absolute h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
          <span className="relative h-2.5 w-2.5 rounded-full bg-emerald-500" />
        </span>

        <span className="truncate text-[9px] font-bold text-slate-800 sm:text-xs">
          {item.statusText}
        </span>
      </Badge>

      {/* Bottom food card */}
      <Card className="absolute bottom-3 left-3 right-3 rounded-2xl border border-white/20 bg-slate-950/85 p-3 py-3 ring-0 shadow-2xl backdrop-blur-xl sm:bottom-6 sm:left-6 sm:right-6 sm:p-4 sm:py-4">
        <div className="flex items-end justify-between gap-3 sm:gap-4">
          <div className="min-w-0">
            <p className="text-[8px] font-bold uppercase tracking-[0.15em] text-orange-300 sm:text-[9px]">
              {item.tag}
            </p>

            <h2 className="mt-1 truncate text-sm font-black text-white sm:text-lg">
              {item.name}
            </h2>

            <p className="mt-1 truncate text-[9px] text-slate-400 sm:text-xs">
              {item.description}
            </p>
          </div>

          <div className="shrink-0 text-right">
            <p className="text-base font-black text-white sm:text-lg">
              {item.price}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
