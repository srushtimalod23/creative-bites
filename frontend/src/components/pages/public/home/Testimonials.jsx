import { motion } from "framer-motion";
import { Star, ThumbsUp, Users, Utensils } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import {
  testimonialsData,
  testimonialHighlights,
} from "@/data/testimonialsData";
import { useSiteContent } from "@/hooks/useSiteContent";
import TestimonialCard from "./testimonials/TestimonialCard";

const HIGHLIGHT_ICON_MAP = {
  utensils: Utensils,
  star: Star,
  "thumbs-up": ThumbsUp,
};

export default function Testimonials() {
  const siteContent = useSiteContent();
  const data = siteContent?.testimonials;

  const badge = data?.badge || "Customer stories";
  const headingPrefix = data?.headingPrefix || "Loved by people who";
  const headingHighlight = data?.headingHighlight || "love good food.";
  const description =
    data?.description ||
    "Real experiences from people who keep coming back for their favorite CraveBite meals.";
  const communitySummary = {
    count: data?.communitySummary?.count || "50,000+",
    badge: data?.communitySummary?.badge || "Verified Foodies",
    subtitle:
      data?.communitySummary?.subtitle ||
      "Real dining reviews from happy customers",
  };
  const items = data?.items?.length ? data.items : testimonialsData;
  const highlights = data?.highlights?.length
    ? data.highlights
    : testimonialHighlights;

  return (
    <section className="relative w-full overflow-hidden bg-[#fffaf5] px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14 xl:py-16">
      {/* Background Decoration */}
      <div className="pointer-events-none absolute -left-24 top-12 h-48 w-48 rounded-full bg-orange-100/60 blur-3xl sm:-left-32 sm:top-20 sm:h-72 sm:w-72" />
      <div className="pointer-events-none absolute -right-24 bottom-8 h-52 w-52 rounded-full bg-orange-50 blur-3xl sm:-right-32 sm:bottom-10 sm:h-80 sm:w-80" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="inline-flex"
          >
            <Badge
              variant="outline"
              className="h-auto inline-flex max-w-full items-center gap-1.5 rounded-full border border-orange-200 bg-white px-3 py-1.5 text-[8px] font-bold uppercase tracking-[0.12em] text-orange-500 shadow-sm sm:gap-2 sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.18em]"
            >
              <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500 sm:h-2 sm:w-2" />
              {badge}
            </Badge>
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.08 }}
            className="mt-4 text-[2rem] font-black leading-[1.06] tracking-[-0.035em] text-slate-900 sm:mt-5 sm:text-5xl sm:leading-[1.08] md:text-[3.25rem] lg:text-6xl"
          >
            {headingPrefix}
            <span className="block text-orange-500">{headingHighlight}</span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0, y: 15 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.16 }}
            className="mt-4 px-1 text-[12px] leading-5.5 text-slate-500 sm:mt-5 sm:px-2 sm:text-base sm:leading-7"
          >
            {description}
          </motion.p>
        </div>

        {/* Community Verified Summary */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto mt-7 w-fit max-w-full sm:mt-10"
        >
          <Card className="flex flex-row items-center gap-2.5 rounded-2xl border border-orange-100 bg-white px-3 py-2.5 ring-0 shadow-lg shadow-orange-900/5 sm:gap-4 sm:px-5 sm:py-3.5">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/20 sm:h-11 sm:w-11 sm:rounded-2xl">
              <Users size={17} className="sm:h-5 sm:w-5" />
            </div>

            <div className="min-w-0 text-left">
              <div className="flex items-center gap-1.5 sm:gap-2">
                <span className="text-sm font-black text-slate-900 sm:text-lg">
                  {communitySummary.count}
                </span>
                <span className="rounded-full bg-emerald-50 px-2 py-0.5 text-[10px] font-bold text-emerald-600">
                  {communitySummary.badge}
                </span>
              </div>
              <p className="truncate text-[9px] font-medium text-slate-400 sm:text-xs">
                {communitySummary.subtitle}
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Testimonials Grid */}
        <div className="mt-5 grid grid-cols-1 gap-4 sm:mt-7 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:gap-7">
          {items.map((testimonial, index) => (
            <TestimonialCard
              key={testimonial.id || testimonial.name || index}
              testimonial={testimonial}
              index={index}
            />
          ))}
        </div>

        {/* Bottom Stats Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mt-7 grid grid-cols-1 gap-3 sm:mt-10 sm:grid-cols-3 sm:gap-4 lg:gap-5"
        >
          {highlights.map((highlight, index) => {
            const Icon =
              typeof highlight.icon === "string"
                ? HIGHLIGHT_ICON_MAP[highlight.icon] || Star
                : highlight.icon || Star;
            return (
              <Card
                key={highlight.id || highlight.label || index}
                className="group flex flex-row min-w-0 items-center justify-center gap-2.5 rounded-2xl border border-orange-100 bg-white px-4 py-3.5 ring-0 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-lg hover:shadow-orange-900/5 sm:gap-3 sm:px-5 sm:py-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-all duration-300 group-hover:bg-orange-500 group-hover:text-white sm:h-10 sm:w-10">
                  <Icon
                    size={16}
                    {...(highlight.fill ? { fill: "currentColor" } : {})}
                    className="sm:h-4.5 sm:w-4.5"
                  />
                </div>

                <span className="text-xs font-bold text-slate-700 sm:text-sm">
                  {highlight.label}
                </span>
              </Card>
            );
          })}
        </motion.div>
      </div>
    </section>
  );
}