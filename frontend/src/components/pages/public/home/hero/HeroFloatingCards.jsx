import { motion } from "framer-motion";
import { MapPin, Utensils } from "lucide-react";
import { heroFloatingStats } from "@/data/heroData";

export default function HeroFloatingCards({ floatingStats }) {
  const delivery = floatingStats?.delivery || heroFloatingStats.delivery;
  const kitchenQuality = floatingStats?.kitchenQuality || {
    label: "Kitchen Quality",
    status: "100% Fresh & Artisan",
    substatus: "Cooked to Order",
  };

  return (
    <>
      {/* Delivery floating card */}
      <motion.div
        animate={{ y: [0, -7, 0] }}
        transition={{
          duration: 3,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -left-4 top-[27%] hidden rounded-2xl border border-stone-100 bg-white p-3 shadow-2xl shadow-slate-900/10 sm:block lg:-left-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
            <MapPin size={18} />
          </div>

          <div>
            <p className="text-[9px] font-medium text-slate-400">
              {delivery.label}
            </p>
            <p className="text-xs font-black text-slate-900">
              {delivery.status}
            </p>
            <p className="text-[9px] font-bold text-emerald-500">
              {delivery.substatus}
            </p>
          </div>
        </div>
      </motion.div>

      {/* Fresh Kitchen Quality floating card */}
      <motion.div
        animate={{ y: [0, 7, 0] }}
        transition={{
          duration: 3.5,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="absolute -right-4 bottom-[25%] hidden rounded-2xl border border-stone-100 bg-white p-3 shadow-2xl shadow-slate-900/10 sm:block lg:-right-6"
      >
        <div className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
            <Utensils size={18} />
          </div>

          <div>
            <p className="text-[9px] font-medium text-slate-400">
              {kitchenQuality.label}
            </p>
            <p className="text-xs font-black text-slate-900">
              {kitchenQuality.status}
            </p>
            <p className="text-[9px] font-bold text-orange-600">
              {kitchenQuality.substatus}
            </p>
          </div>
        </div>
      </motion.div>
    </>
  );
}
