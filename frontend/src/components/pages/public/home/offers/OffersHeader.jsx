import { motion } from "framer-motion";
import { useNavigate } from "react-router-dom";
import { FiArrowRight } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function OffersHeader({ offersContent }) {
  const navigate = useNavigate();

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col gap-5 sm:gap-7 md:flex-row md:items-end md:justify-between md:gap-8"
    >
      <div className="min-w-0 max-w-3xl">
        {/* Eyebrow */}
        <div className="flex items-center gap-2">
          <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-orange-500 shadow-[0_0_0_4px_rgba(249,115,22,0.10)] sm:h-2 sm:w-2" />
          <p className="text-[9px] font-extrabold uppercase tracking-[0.16em] text-orange-500 sm:text-xs sm:tracking-[0.2em]">
            {offersContent?.eyebrow || "Crave more, pay less"}
          </p>
        </div>

        {/* Heading */}
        <h2 className="mt-3 max-w-3xl text-[2rem] font-black leading-[1.05] tracking-[-0.04em] text-slate-900 sm:mt-4 sm:text-5xl sm:leading-[1.04] md:text-[3.25rem] lg:text-6xl xl:text-[4rem]">
          {offersContent?.headingPrefix || "Delicious deals,"}
          <br className="hidden sm:block" />
          <span className="text-orange-500">
            {" "}
            {offersContent?.headingHighlight || "just for you."}
          </span>
        </h2>

        {/* Description */}
        <p className="mt-4 max-w-2xl text-[12px] leading-5.5 text-slate-500 sm:mt-5 sm:text-[15px] sm:leading-7 md:text-base">
          {offersContent?.description ||
            "Great food tastes even better when you get it at a great price. Check out our latest offers and save on your next CraveBite order."}
        </p>
      </div>

      {/* View All Offers */}
      <Button
        type="button"
        onClick={() => navigate("/offers")}
        className="group flex h-auto w-fit shrink-0 cursor-pointer items-center gap-2 rounded-full border border-stone-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition-all duration-300 hover:-translate-y-0.5 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500 hover:shadow-md sm:px-5 sm:py-3 sm:text-sm"
      >
        {offersContent?.ctaText || "View all offers"}
        <FiArrowRight
          size={14}
          className="shrink-0 transition-transform duration-300 group-hover:translate-x-1 sm:h-4 sm:w-4"
        />
      </Button>
    </motion.div>
  );
}
