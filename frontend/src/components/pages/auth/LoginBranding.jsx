import { motion } from "framer-motion";
import { Check, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const BRAND_FEATURES = [
  "Fast & reliable delivery",
  "Exclusive member offers",
  "Easy order tracking",
];

export default function LoginBranding({ onBack }) {
  return (
    <motion.section
      initial={{ opacity: 0, x: -30 }}
      animate={{ opacity: 1, x: 0 }}
      transition={{ duration: 0.5 }}
      className="relative hidden h-full w-[46%] overflow-hidden bg-linear-to-br from-orange-50 via-stone-50 to-orange-100 text-slate-900 lg:flex lg:flex-col lg:justify-between"
    >
      {/* Decorative Shapes */}
      <div className="pointer-events-none absolute -right-28 -top-28 h-96 w-96 rounded-full border-40 border-orange-200/40" />
      <div className="pointer-events-none absolute -bottom-40 -left-40 h-120 w-120 rounded-full bg-orange-300/30 blur-3xl" />
      <div className="pointer-events-none absolute right-20 top-1/3 h-48 w-48 rounded-full bg-orange-200/40 blur-3xl" />
      <div className="pointer-events-none absolute left-1/3 top-20 h-20 w-20 rounded-full bg-white/70 blur-2xl" />
      <div className="pointer-events-none absolute right-16 top-24 grid grid-cols-3 gap-2 opacity-40">
        {[...Array(9)].map((_, index) => (
          <span key={index} className="h-1.5 w-1.5 rounded-full bg-orange-400" />
        ))}
      </div>

      {/* Logo */}
      <div className="relative z-10 px-7 pt-6 xl:px-9 xl:pt-7">
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          className="group h-auto cursor-pointer items-center gap-2 p-0 hover:bg-transparent"
        >
          <div className="relative flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-base font-black text-white shadow-lg shadow-orange-500/20">
            C
            <span className="absolute -right-1 -top-1 h-2 w-2 rounded-full bg-green-500 ring-2 ring-white" />
          </div>

          <div className="text-left">
            <p className="text-base font-black tracking-tight text-slate-900">
              Crave<span className="text-orange-500">Bite</span>
            </p>
            <p className="text-[8px] font-bold uppercase tracking-[0.16em] text-slate-400">
              Fresh. Fast. Delicious.
            </p>
          </div>
        </Button>
      </div>

      {/* Main Content */}
      <div className="relative z-10 px-7 xl:px-9">
        <Badge className="inline-flex h-auto items-center gap-1.5 rounded-full border border-orange-200 bg-white/70 px-2.5 py-1 text-orange-500 shadow-sm backdrop-blur-sm hover:bg-white/70">
          <Sparkles size={12} className="size-3" />
          <span className="text-[9px] font-extrabold uppercase tracking-[0.18em]">
            Welcome to CraveBite
          </span>
        </Badge>

        <h1 className="mt-4 max-w-xl text-4xl font-black leading-[1.02] tracking-[-0.04em] text-slate-950 xl:text-5xl">
          Your next<br />
          <span className="text-orange-500">delicious</span> craving<br />
          is waiting.
        </h1>

        <p className="mt-4 max-w-lg text-xs leading-5 text-slate-500">
          Sign in to discover delicious meals, track your orders, save your
          favorites, and enjoy exclusive CraveBite offers.
        </p>

        {/* Features */}
        <div className="mt-5 space-y-2.5">
          {BRAND_FEATURES.map((feature) => (
            <div key={feature} className="flex items-center gap-2.5">
              <Badge className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-orange-500 p-0 text-white shadow-sm hover:bg-orange-500">
                <Check size={12} strokeWidth={3} className="size-3" />
              </Badge>
              <span className="text-[11px] font-semibold text-slate-600">
                {feature}
              </span>
            </div>
          ))}
        </div>
      </div>

      {/* Review Testimonial Card */}
      <div className="relative z-10 mx-7 mb-6 rounded-2xl border border-white/80 bg-white/60 p-3.5 shadow-lg shadow-orange-900/5 backdrop-blur-md xl:mx-9">
        <span className="text-[10px] font-bold uppercase tracking-wider text-orange-600">
          Verified Diner Review
        </span>

        <p className="mt-1.5 text-[10px] leading-4 text-slate-600">
          “Great food, quick delivery, and the offers are always worth checking!”
        </p>

        <div className="mt-2.5 flex items-center gap-2">
          <div className="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-[9px] font-black text-white">
            C
          </div>
          <div>
            <p className="text-[8px] font-bold text-slate-900">
              CraveBite customer
            </p>
            <p className="text-[7px] text-slate-400">Verified order</p>
          </div>
        </div>
      </div>
    </motion.section>
  );
}
