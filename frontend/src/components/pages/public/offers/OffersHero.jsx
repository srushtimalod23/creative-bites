import { motion } from "framer-motion";
import { Zap } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { heroPills } from "@/data/offersData";

export default function OffersHero() {
  return (
    <section className="relative overflow-hidden border-b border-stone-200 bg-stone-50">
      <div className="pointer-events-none absolute -left-24 top-0 h-56 w-56 rounded-full bg-orange-200/30 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-60 w-60 rounded-full bg-orange-100/40 blur-3xl" />

      <div className="relative mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="mx-auto max-w-2xl text-center"
        >
          <Badge
            variant="secondary"
            className="mb-3 inline-flex h-auto items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-1.5 text-[11px] font-semibold text-orange-600 shadow-none hover:bg-orange-50"
          >
            <Zap className="size-3" />
            <span>Exclusive CraveBite offers</span>
          </Badge>

          <h1 className="text-3xl font-bold leading-tight tracking-tight text-slate-950 sm:text-4xl lg:text-5xl">
            More food.
            <span className="text-orange-500"> Less spending.</span>
          </h1>

          <p className="mx-auto mt-3 max-w-xl text-sm leading-5 text-slate-500 sm:text-base">
            Discover delicious deals, exclusive discounts, and special offers
            made to make every CraveBite order more rewarding.
          </p>

          <div className="mt-5 flex flex-wrap items-center justify-center gap-2">
            {heroPills.map(({ icon: PillIcon, label }) => (
              <Badge
                key={label}
                variant="outline"
                className="inline-flex h-auto items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[11px] font-medium text-slate-600 shadow-sm hover:bg-white"
              >
                <PillIcon className="size-3 text-orange-500" />
                <span>{label}</span>
              </Badge>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
