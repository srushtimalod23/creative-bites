import { motion } from "framer-motion";
import {
  ArrowRight,
  BadgePercent,
  CheckCircle2,
  Sparkles,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function PromoBanner() {
  const siteContent = useSiteContent();
  const promo = siteContent?.promoBanner;

  const badge = promo?.badge || "CraveBite Special";
  const headingPrefix = promo?.headingPrefix || "Good food deserves";
  const headingHighlight = promo?.headingHighlight || "a great moment.";
  const description =
    promo?.description ||
    "Treat yourself to something delicious today. Discover hand-picked favorites made fresh and delivered straight to your doorstep.";
  const benefits = promo?.benefits?.length
    ? promo.benefits
    : ["Fresh ingredients", "Fast delivery"];
  const ctaText = promo?.ctaText || "Explore Specials";
  const imageUrl =
    promo?.imageUrl ||
    "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1200&q=85";
  const imageAlt = promo?.imageAlt || "Delicious food from CraveBite";
  const offerBadge = {
    label: promo?.offerBadge?.label || "Special offer",
    value: promo?.offerBadge?.value || "Up to 30% OFF",
  };
  const customerCard = {
    title: promo?.customerCard?.title || "Loved by foodies",
    subtitle:
      promo?.customerCard?.subtitle || "Thousands of happy customers",
  };
  return (
    <section className="w-full overflow-hidden bg-stone-50 px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14">
      <div className="mx-auto w-full max-w-7xl">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6 }}
        >
          <Card className="relative overflow-hidden rounded-[1.5rem] border-0 bg-slate-950 py-0 ring-0 shadow-2xl shadow-slate-900/10 sm:rounded-[2rem] lg:rounded-[2.5rem]">
            {/* Background Decoration */}
            <div className="pointer-events-none absolute -left-20 -top-20 h-48 w-48 rounded-full bg-orange-500/15 blur-3xl sm:-left-32 sm:-top-32 sm:h-80 sm:w-80" />

            <div className="pointer-events-none absolute bottom-0 left-1/2 h-56 w-56 -translate-x-1/2 rounded-full bg-orange-500/10 blur-3xl sm:h-72 sm:w-72" />

            {/* =====================================================
                MOBILE / TABLET IMAGE
            ====================================================== */}
            <div className="relative block h-57.5 w-full sm:h-75 md:h-87.5 lg:hidden">
              <img
                src={imageUrl}
                alt={imageAlt}
                className="absolute inset-0 h-full w-full object-cover object-center sm:object-[center_45%]"
              />

              {/* Image Overlay */}
              <div className="absolute inset-0 bg-linear-to-b from-slate-950/20 via-transparent to-slate-950/90" />

              {/* Top Discount Badge */}
              <motion.div
                initial={{ opacity: 0, scale: 0.85 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 }}
                className="absolute right-3 top-3 sm:right-5 sm:top-5"
              >
                <Card className="flex flex-row items-center gap-2 rounded-xl border border-white/30 bg-white px-2.5 py-2 ring-0 shadow-2xl sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-500 sm:h-10 sm:w-10 sm:rounded-xl">
                    <BadgePercent size={17} className="sm:h-5 sm:w-5" />
                  </div>

                  <div>
                    <p className="text-[7px] font-bold uppercase tracking-[0.08em] text-slate-400 sm:text-[9px]">
                      {offerBadge.label}
                    </p>

                    <p className="text-xs font-black text-slate-900 sm:text-base">
                      {offerBadge.value}
                    </p>
                  </div>
                </Card>
              </motion.div>

              {/* Bottom Customer Card */}
              <motion.div
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="absolute bottom-3 left-3 sm:bottom-5 sm:left-5"
              >
                <Card className="flex flex-row items-center gap-2.5 rounded-xl border border-white/20 bg-slate-950/70 px-3 py-2.5 ring-0 shadow-xl backdrop-blur-xl sm:gap-3 sm:rounded-2xl sm:px-4 sm:py-3">
                  <div className="flex shrink-0 -space-x-1.5 sm:-space-x-2">
                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-950 bg-orange-400 text-[9px] font-black text-white sm:h-8 sm:w-8 sm:text-xs">
                      C
                    </div>

                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-950 bg-amber-300 text-[9px] font-black text-slate-900 sm:h-8 sm:w-8 sm:text-xs">
                      B
                    </div>

                    <div className="flex h-7 w-7 items-center justify-center rounded-full border-2 border-slate-950 bg-white text-[9px] font-black text-slate-900 sm:h-8 sm:w-8 sm:text-xs">
                      +
                    </div>
                  </div>

                  <div>
                    <p className="whitespace-nowrap text-[9px] font-bold text-white sm:text-xs">
                      {customerCard.title}
                    </p>

                    <p className="whitespace-nowrap text-[7px] text-slate-400 sm:text-[10px]">
                      {customerCard.subtitle}
                    </p>
                  </div>
                </Card>
              </motion.div>
            </div>

            {/* =====================================================
                CONTENT + DESKTOP IMAGE
            ====================================================== */}
            <div className="relative grid lg:grid-cols-[1fr_0.9fr]">
              {/* Content */}
              <div className="relative z-10 min-w-0 px-5 py-6 sm:px-8 sm:py-8 md:px-10 md:py-10 lg:px-12 lg:py-12 xl:px-14 xl:py-12">
                {/* Badge */}
                <Badge variant="outline" className="h-auto inline-flex max-w-full items-center gap-1.5 rounded-full border border-orange-400/20 bg-orange-500/10 px-3 py-1.5 text-[8px] font-bold uppercase tracking-widest text-orange-300 sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.15em]">
                  <Sparkles size={12} className="shrink-0 sm:h-3.5 sm:w-3.5" />
                  <span>{badge}</span>
                </Badge>

                {/* Heading */}
                <h2 className="mt-5 max-w-xl text-[2rem] font-black leading-[1.05] tracking-[-0.035em] text-white sm:mt-6 sm:text-5xl sm:leading-[1.04] md:text-[3.25rem] lg:text-6xl xl:text-[4rem]">
                  {headingPrefix}
                  <span className="block text-orange-400">{headingHighlight}</span>
                </h2>

                {/* Description */}
                <p className="mt-4 max-w-lg text-[12px] leading-5.5 text-slate-400 sm:mt-5 sm:text-sm sm:leading-6.5 md:text-base md:leading-7">
                  {description}
                </p>

                {/* Benefits */}
                <div className="mt-6 grid grid-cols-2 gap-2.5 sm:mt-7 sm:flex sm:flex-wrap sm:gap-3">
                  {benefits.map((benefit) => (
                    <Badge
                      key={benefit}
                      variant="outline"
                      className="h-auto flex min-w-0 items-center gap-1.5 rounded-xl border border-white/10 bg-white/4 px-3 py-2.5 text-[10px] font-semibold text-slate-200 sm:gap-2 sm:px-4 sm:py-3 sm:text-sm"
                    >
                      <CheckCircle2 size={15} className="shrink-0 text-orange-400 sm:h-4.25 sm:w-4.25" />
                      <span className="truncate">{benefit}</span>
                    </Badge>
                  ))}
                </div>

                {/* CTA */}
                <Button
                  type="button"
                  onClick={() =>
                    document.getElementById("offers")?.scrollIntoView({
                      behavior: "smooth",
                      block: "start",
                    })
                  }
                  className="group mt-6 inline-flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-0 bg-orange-500 px-5 py-3.5 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-400 hover:shadow-orange-500/30 sm:mt-8 sm:w-fit sm:rounded-2xl sm:px-6 sm:py-3.5 sm:text-sm"
                >
                  {ctaText}
                  <ArrowRight size={15} className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-4.25 sm:w-4.25" />
                </Button>
              </div>

              {/* =================================================
                  DESKTOP IMAGE
              ================================================== */}
              <div className="relative hidden min-h-full overflow-hidden lg:block">
                <img
                  src={imageUrl}
                  alt={imageAlt}
                  className="absolute inset-0 h-full w-full object-cover object-center transition-transform duration-700 hover:scale-105"
                />

                {/* Desktop Overlay */}
                <div className="absolute inset-0 bg-linear-to-r from-slate-950 via-slate-950/10 to-transparent" />

                {/* Edge Glow */}
                <div className="pointer-events-none absolute inset-y-0 left-0 w-24 bg-linear-to-r from-slate-950 to-transparent xl:w-32" />

                {/* Desktop Discount Badge */}
                <motion.div
                  initial={{ opacity: 0, scale: 0.8, rotate: -5 }}
                  whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: 0.3 }}
                  className="absolute right-7 top-7 xl:right-8 xl:top-8"
                >
                  <Card className="flex flex-row items-center gap-3 rounded-2xl border border-white/30 bg-white px-4 py-3 ring-0 shadow-2xl shadow-black/20">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500">
                      <BadgePercent size={21} />
                    </div>

                    <div>
                      <p className="whitespace-nowrap text-[10px] font-bold uppercase tracking-[0.12em] text-slate-400">
                        {offerBadge.label}
                      </p>

                      <p className="whitespace-nowrap text-lg font-black text-slate-900">
                        {offerBadge.value}
                      </p>
                    </div>
                  </Card>
                </motion.div>

                {/* Desktop Customer Card */}
                <div className="absolute bottom-7 left-7">
                  <Card className="flex flex-row items-center gap-3 rounded-2xl border border-white/20 bg-slate-950/70 px-4 py-3 ring-0 shadow-xl backdrop-blur-xl">
                    <div className="flex shrink-0 -space-x-2">
                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-950 bg-orange-400 text-xs font-black text-white">
                        C
                      </div>

                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-950 bg-amber-300 text-xs font-black text-slate-900">
                        B
                      </div>

                      <div className="flex h-8 w-8 items-center justify-center rounded-full border-2 border-slate-950 bg-white text-xs font-black text-slate-900">
                        +
                      </div>
                    </div>

                    <div>
                      <p className="whitespace-nowrap text-xs font-bold text-white">
                        {customerCard.title}
                      </p>

                      <p className="whitespace-nowrap text-[10px] text-slate-400">
                        {customerCard.subtitle}
                      </p>
                    </div>
                  </Card>
                </div>
              </div>
            </div>

            {/* Bottom Orange Line */}
            <div className="absolute bottom-0 left-0 h-1 w-full bg-linear-to-r from-orange-500 via-orange-400 to-orange-500" />
          </Card>
        </motion.div>
      </div>
    </section>
  );
}
