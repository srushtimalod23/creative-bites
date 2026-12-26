"use client";

import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  whyCraveBiteFeatures,
  whyCraveBiteStats,
} from "@/data/whyCraveBiteData";
import { useSiteContent } from "@/hooks/useSiteContent";
import WhyCraveBiteCard from "./whyCraveBite/WhyCraveBiteCard";

export default function WhyCraveBite() {
  const siteContent = useSiteContent();
  const whyData = siteContent?.whySection;

  const badge = whyData?.badge || "Why CraveBite";
  const headingPrefix = whyData?.headingPrefix || "Food that makes";
  const headingHighlight = whyData?.headingHighlight || "every moment better.";
  const description =
    whyData?.description ||
    "From your first craving of the day to your late-night comfort food, CraveBite brings great taste, convenience, and quality together in one simple experience.";
  const stats = whyData?.stats?.length ? whyData.stats : whyCraveBiteStats;
  const features = whyData?.features?.length
    ? whyData.features
    : whyCraveBiteFeatures;

  return (
    <section
      id="about"
      className="relative w-full overflow-hidden bg-slate-900/2 px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14 xl:py-16"
    >
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-24 -top-24 h-48 w-48 rounded-full bg-orange-500/10 blur-3xl sm:-left-40 sm:-top-40 sm:h-80 sm:w-80 md:h-96 md:w-96" />
      <div className="pointer-events-none absolute -bottom-24 -right-24 h-48 w-48 rounded-full bg-amber-500/10 blur-3xl sm:-bottom-40 sm:-right-40 sm:h-80 sm:w-80 md:h-96 md:w-96" />

      <div className="relative mx-auto w-full max-w-7xl">
        <div className="grid items-center gap-8 sm:gap-10 md:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 xl:gap-16">
          {/* Left Content */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.6 }}
            className="min-w-0"
          >
            {/* Eyebrow */}
            <Badge
              variant="outline"
              className="h-auto inline-flex max-w-full items-center gap-1.5 rounded-full border-0 bg-orange-500/10 px-3 py-1.5 text-[9px] font-bold uppercase tracking-[0.13em] text-orange-600 sm:gap-2 sm:px-3.5 sm:text-xs sm:tracking-[0.18em]"
            >
              <span className="h-1.5 w-1.5 shrink-0 animate-pulse rounded-full bg-orange-500 sm:h-2 sm:w-2" />
              {badge}
            </Badge>

            {/* Heading */}
            <h2 className="mt-4 max-w-2xl text-[2rem] font-black leading-[1.05] tracking-[-0.035em] text-slate-900 sm:mt-5 sm:text-5xl md:text-[3.25rem] lg:text-6xl xl:text-[4rem]">
              {headingPrefix}
              <span className="block bg-linear-to-r from-orange-500 via-amber-500 to-orange-600 bg-clip-text text-transparent">
                {headingHighlight}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-4 max-w-xl text-[12px] leading-5.5 text-slate-600 sm:mt-6 sm:text-base sm:leading-7 md:text-[15px] lg:text-base">
              {description}
            </p>

            {/* Stats */}
            <div className="mt-5 grid grid-cols-3 gap-2 border-t border-slate-200/80 pt-4 sm:mt-7 sm:gap-4 sm:pt-6">
              {stats.map((stat, idx) => (
                <Card
                  key={stat.id || stat.label || idx}
                  className="group min-w-0 rounded-xl border-0 bg-slate-50/80 p-2.5 ring-0 transition-colors duration-200 hover:bg-orange-50/50 sm:rounded-2xl sm:p-3.5 md:p-4"
                >
                  <p className="truncate text-lg font-black text-slate-900 transition-colors group-hover:text-orange-500 sm:text-3xl">
                    {stat.value}
                  </p>
                  <p className="mt-1 text-[8px] font-medium leading-3.5 text-slate-500 sm:text-xs sm:leading-4">
                    {stat.label}
                  </p>
                </Card>
              ))}
            </div>
          </motion.div>

          {/* Feature Cards Grid */}
          <div className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 md:gap-5">
            {features.map((feature, index) => (
              <WhyCraveBiteCard
                key={feature.title || index}
                feature={feature}
                index={index}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}