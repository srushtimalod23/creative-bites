import { motion } from "framer-motion";
import { Clock3, Flame, MapPin, Sparkles, Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { appPromoFeaturedItem } from "@/data/appPromoData";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function MobileMockup() {
  const siteContent = useSiteContent();
  const mockup = siteContent?.appPromo?.mockup;
  const item = mockup?.featuredItem || appPromoFeaturedItem;
  const deliveringToLabel = mockup?.deliveringToLabel || "Delivering to";
  const locationText = mockup?.locationText || "Your location";
  const imageBadge = mockup?.imageBadge || "Artisan Fresh";
  const deliveryCard = {
    label: mockup?.deliveryCard?.label || "Delivery status",
    status: mockup?.deliveryCard?.status || "On the way",
    substatus: mockup?.deliveryCard?.substatus || "Arriving soon",
  };
  const qualityCard = {
    label: mockup?.qualityCard?.label || "Kitchen standard",
    title: mockup?.qualityCard?.title || "100% Artisan Made",
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: 30, scale: 0.95 }}
      whileInView={{ opacity: 1, x: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6, delay: 0.15 }}
      className="relative flex min-h-97.5 items-center justify-center sm:min-h-107.5 md:min-h-117.5 lg:min-h-112.5"
    >
      {/* Phone container */}
      <div className="relative w-62.5 sm:w-66.25 md:w-68.75 lg:w-70">
        {/* Glow behind phone */}
        <div className="pointer-events-none absolute left-1/2 top-1/2 h-64 w-64 -translate-x-1/2 -translate-y-1/2 rounded-full bg-white/10 blur-3xl sm:h-72 sm:w-72 md:h-80 md:w-80" />

        {/* Phone Shell */}
        <div className="relative z-10 w-full rounded-[2.8rem] border-[7px] border-slate-950 bg-slate-950 p-1.5 shadow-[0_35px_80px_rgba(15,23,42,0.4)] transition-transform duration-500 hover:-translate-y-2 sm:rounded-[3rem]">
          {/* Top Notch / Camera & Speaker Cutout */}
          <div className="absolute left-1/2 top-0 z-30 flex h-4.5 w-26 -translate-x-1/2 items-center justify-center rounded-b-2xl bg-slate-950">
            <div className="mr-2 h-1 w-10 rounded-full bg-slate-800/80" />
            <div className="h-2 w-2 rounded-full bg-slate-800/80" />
          </div>

          {/* Screen Content */}
          <div className="overflow-hidden rounded-[2.2rem] bg-stone-50 sm:rounded-[2.4rem]">
            {/* Screen Header */}
            <div className="px-4 pb-3 pt-6">
              <p className="text-[9px] font-medium text-slate-400">
                {deliveringToLabel}
              </p>
              <div className="mt-0.5 flex items-center gap-1 text-[11px] font-black text-slate-900">
                <MapPin size={11} className="shrink-0 text-orange-500" />
                <span className="truncate">{locationText}</span>
              </div>
            </div>

            {/* Food Image */}
            <div className="relative mx-3 overflow-hidden rounded-2xl shadow-sm">
              <img
                src={item.imageUrl}
                alt={item.name}
                className="h-32 w-full object-cover transition-transform duration-500 hover:scale-105 sm:h-36"
              />

              {/* Badges on image */}
              <div className="absolute inset-x-2 bottom-2 flex items-center justify-between gap-2">
                <Badge className="flex h-auto items-center gap-1 rounded-full border-0 bg-white/95 px-2.5 py-1 text-[9px] font-bold text-slate-700 shadow-sm backdrop-blur-sm">
                  <Flame
                    size={10}
                    className="text-orange-500"
                    fill="currentColor"
                  />
                  {imageBadge}
                </Badge>

                <Badge className="h-auto rounded-full border-0 bg-slate-950/80 px-2.5 py-1 text-[8px] font-bold text-white backdrop-blur-sm">
                  {item.badge}
                </Badge>
              </div>
            </div>

            {/* Food Details */}
            <div className="p-4">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="truncate text-sm font-black text-slate-900">
                    {item.name}
                  </h3>
                  <p className="mt-1 text-[9px] text-slate-400">
                    {item.subtitle}
                  </p>
                </div>

                <p className="shrink-0 text-sm font-black text-orange-500">
                  {item.price}
                </p>
              </div>

              {/* Timing Pill */}
              <div className="mt-4 flex items-center gap-1.5 rounded-xl bg-white px-3 py-2 text-[9px] font-semibold text-slate-500 shadow-xs ring-1 ring-slate-100/80">
                <Clock3 size={11} className="shrink-0 text-orange-500" />
                <span>{item.prepTime}</span>
              </div>
            </div>
          </div>
        </div>

        {/* Floating Delivery Card (Top Right) */}
        <motion.div
          animate={{ y: [0, -7, 0] }}
          transition={{
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-3 top-6 z-20 rounded-2xl border border-stone-100 bg-white/95 p-2 shadow-2xl shadow-slate-900/10 backdrop-blur-md sm:-right-4 sm:p-2.5 md:-right-5 md:p-3"
        >
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500 sm:h-9 sm:w-9 md:h-10 md:w-10">
              <MapPin size={15} />
            </div>

            <div className="min-w-0">
              <p className="text-[7px] font-medium text-slate-400 sm:text-[8px] md:text-[9px]">
                {deliveryCard.label}
              </p>
              <p className="text-[10px] font-black text-slate-900 sm:text-[11px] md:text-xs">
                {deliveryCard.status}
              </p>
              <p className="text-[7px] font-bold text-emerald-500 sm:text-[8px] md:text-[9px]">
                {deliveryCard.substatus}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Floating Quality Card (Bottom Right) */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{
            duration: 3.4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -right-3 bottom-10 z-20 rounded-2xl border border-white/50 bg-white/95 p-2.5 shadow-2xl backdrop-blur-md sm:bottom-12 sm:p-3 md:-right-4"
        >
          <div className="flex items-center gap-2 sm:gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-amber-100 text-amber-500 sm:h-9 sm:w-9">
              <Sparkles
                size={15}
                className="sm:h-4.25 sm:w-4.25"
              />
            </div>

            <div>
              <p className="text-[8px] font-medium text-slate-400 sm:text-[9px]">
                {qualityCard.label}
              </p>
              <p className="text-[11px] font-black text-slate-900 sm:text-xs">
                {qualityCard.title}
              </p>
            </div>
          </div>
        </motion.div>

        {/* Floating Accent Badge (Bottom Left) */}
        <motion.div
          animate={{
            y: [0, -6, 0],
            rotate: [0, 5, 0],
          }}
          transition={{
            duration: 4,
            repeat: Infinity,
            ease: "easeInOut",
          }}
          className="absolute -left-3 bottom-6 z-20 flex h-9 w-9 items-center justify-center rounded-xl border border-white/40 bg-white/90 text-orange-500 shadow-xl backdrop-blur-sm sm:-left-4 sm:h-10 sm:w-10 sm:rounded-2xl md:-left-5 md:h-11 md:w-11"
        >
          <Zap size={16} fill="currentColor" className="sm:h-4.5 sm:w-4.5" />
        </motion.div>
      </div>
    </motion.div>
  );
}
