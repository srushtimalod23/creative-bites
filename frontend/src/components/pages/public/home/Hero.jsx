"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { useSiteContent } from "@/hooks/useSiteContent";
import HeroSearchForm from "./hero/HeroSearchForm";
import HeroActionButtons from "./hero/HeroActionButtons";
import HeroTrustBadges from "./hero/HeroTrustBadges";
import HeroVisual from "./hero/HeroVisual";

export default function Hero({ onSearch }) {
  const [searchValue, setSearchValue] = useState("");
  const siteContent = useSiteContent();
  const heroData = siteContent?.hero;

  const badgeText = heroData?.badgeText || "Fresh food. Fast delivery.";
  const headingPrefix = heroData?.headingPrefix || "Delicious food,";
  const headingHighlight = heroData?.headingHighlight || "delivered happy.";
  const description =
    heroData?.description ||
    "Discover your favorite meals, freshly prepared and delivered straight to your doorstep. From everyday cravings to special treats, CraveBite has you covered.";

  const handleSearch = (event) => {
    event.preventDefault();

    const query = searchValue.trim();

    if (!query) {
      return;
    }

    onSearch?.(query);

    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  const handleClearSearch = () => {
    setSearchValue("");
    onSearch?.("");
  };

  const handleOrderNow = () => {
    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <section
      id="home"
      className="relative flex w-full items-center overflow-hidden bg-stone-50"
    >
      {/* Background glow */}
      <div className="pointer-events-none absolute -left-40 top-1/4 h-64 w-64 rounded-full bg-orange-200/30 blur-3xl sm:h-80 sm:w-80" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-72 w-72 rounded-full bg-orange-100/50 blur-3xl sm:h-96 sm:w-96" />

      <div className="relative mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 sm:py-8 md:px-8 lg:px-10 lg:py-8">
        <div className="grid items-center gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-10">
          {/* LEFT CONTENT */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="relative z-10 min-w-0"
          >
            {/* Badge */}
            <Badge className="inline-flex h-auto max-w-full items-center gap-2 rounded-full border border-orange-200 bg-orange-50 px-3 py-2 text-[11px] font-bold text-orange-600 sm:px-4 sm:text-xs">
              <Sparkles size={14} className="shrink-0" />
              <span className="truncate">{badgeText}</span>
            </Badge>

            {/* Heading */}
            <h1 className="mt-5 max-w-xl text-[2.75rem] font-black leading-[0.95] tracking-[-0.045em] text-slate-950 sm:text-[3.5rem] md:text-[4rem] lg:text-[4.25rem]">
              {headingPrefix}
              <span className="block text-orange-500">
                {headingHighlight}
              </span>
            </h1>

            {/* Description */}
            <p className="mt-5 max-w-lg text-sm leading-6 text-slate-500 sm:text-base sm:leading-7">
              {description}
            </p>

            {/* SEARCH */}
            <HeroSearchForm
              searchValue={searchValue}
              setSearchValue={setSearchValue}
              onSubmit={handleSearch}
              onClear={handleClearSearch}
              placeholder={heroData?.searchPlaceholder}
              buttonText={heroData?.searchButtonText}
            />

            {/* Action Buttons */}
            <HeroActionButtons
              onOrderNow={handleOrderNow}
              primaryText={heroData?.primaryCtaText}
              secondaryText={heroData?.secondaryCtaText}
            />

            {/* Trust information */}
            <HeroTrustBadges features={heroData?.trustFeatures} />
          </motion.div>

          {/* RIGHT IMAGE & FLOATING CARDS */}
          <HeroVisual
            featuredItem={heroData?.featuredItem}
            floatingStats={heroData?.floatingStats}
          />
        </div>
      </div>
    </section>
  );
}