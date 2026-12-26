import { motion } from "framer-motion";
import { ArrowRight, Check, Smartphone } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { appPromoBenefits } from "@/data/appPromoData";
import { useSiteContent } from "@/hooks/useSiteContent";

export default function AppPromoContent() {
  const siteContent = useSiteContent();
  const appPromo = siteContent?.appPromo;

  const badge = appPromo?.badge || "Your food, one tap away";
  const headingPrefix = appPromo?.headingPrefix || "Cravings don't wait.";
  const headingHighlight =
    appPromo?.headingHighlight || "Neither should you.";
  const description =
    appPromo?.description ||
    "Discover your favorite meals, explore new flavors, and get delicious food delivered whenever the craving hits.";
  const benefits = appPromo?.benefits?.length
    ? appPromo.benefits
    : appPromoBenefits;
  const ctaText = appPromo?.ctaText || "Start Ordering";

  const handleOrder = () => {
    document.getElementById("menu")?.scrollIntoView({
      behavior: "smooth",
      block: "start",
    });
  };

  return (
    <motion.div
      initial={{ opacity: 0, x: -30 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.6 }}
      className="relative z-10 text-center lg:text-left"
    >
      {/* Eyebrow */}
      <Badge className="inline-flex h-auto max-w-full items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.14em] text-white shadow-sm backdrop-blur-md sm:px-4 sm:py-2 sm:text-xs sm:tracking-[0.16em]">
        <Smartphone size={13} className="shrink-0 sm:h-3.5 sm:w-3.5" />
        <span>{badge}</span>
      </Badge>

      {/* Heading */}
      <h2 className="mx-auto mt-5 max-w-2xl text-3xl font-black leading-[1.05] tracking-tight text-white sm:mt-6 sm:text-4xl md:text-5xl lg:mx-0 lg:text-6xl lg:leading-[1.02]">
        {headingPrefix}
        <span className="mt-1 block text-white">{headingHighlight}</span>
      </h2>

      {/* Description */}
      <p className="mx-auto mt-4 max-w-xl text-xs leading-6 text-orange-50 sm:mt-5 sm:text-sm sm:leading-7 md:text-base lg:mx-0">
        {description}
      </p>

      {/* Benefits */}
      <div className="mt-6 space-y-2.5 sm:mt-7 sm:space-y-3">
        {benefits.map((benefit, index) => (
          <motion.div
            key={benefit}
            initial={{ opacity: 0, x: -10 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{
              duration: 0.35,
              delay: 0.15 + index * 0.08,
            }}
            className="group mx-auto flex w-fit max-w-full cursor-default items-center gap-2.5 rounded-xl px-1.5 py-1.5 text-left text-xs font-semibold text-white transition-colors duration-300 hover:bg-white/10 sm:gap-3 sm:px-2 sm:text-sm lg:mx-0"
          >
            <span className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full bg-white text-orange-500 shadow-md transition-transform duration-300 group-hover:scale-105 sm:h-7 sm:w-7">
              <Check size={13} strokeWidth={3} />
            </span>

            <span>{benefit}</span>
          </motion.div>
        ))}
      </div>

      {/* CTA */}
      <Button
        type="button"
        onClick={handleOrder}
        className="group mt-7 inline-flex h-auto w-full max-w-55 cursor-pointer items-center justify-center gap-2.5 rounded-xl bg-white px-5 py-3 text-xs font-extrabold text-orange-500 shadow-lg shadow-orange-700/20 transition-all duration-300 hover:-translate-y-1 hover:bg-orange-50 hover:shadow-xl hover:shadow-orange-700/25 active:translate-y-0 active:scale-95 sm:mt-8 sm:w-auto sm:max-w-none sm:px-6 sm:py-3.5 sm:text-sm"
      >
        <span>{ctaText}</span>
        <ArrowRight
          size={17}
          strokeWidth={2.5}
          className="transition-transform duration-300 group-hover:translate-x-1 sm:h-4.5 sm:w-4.5"
        />
      </Button>
    </motion.div>
  );
}
