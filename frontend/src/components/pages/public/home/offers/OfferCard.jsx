import { motion } from "framer-motion";
import { FiArrowRight, FiTag } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function OfferCard({ offer, index, onClaim }) {
  const Icon = offer.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="group relative isolate min-w-0 overflow-hidden rounded-[1.35rem] border border-stone-200/80 bg-white p-4 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-stone-200 hover:shadow-[0_18px_45px_rgba(15,23,42,0.10)] sm:rounded-[1.5rem] sm:p-5 md:rounded-[1.75rem] md:p-6"
    >
      {/* Decorative circle */}
      <div
        className={`pointer-events-none absolute -right-8 -top-8 z-0 h-20 w-20 rounded-full ${offer.accentLight} opacity-80 transition-all duration-500 group-hover:scale-125 group-hover:opacity-100 sm:-right-16 sm:-top-16 sm:h-36 sm:w-36 md:-right-20 md:-top-20 md:h-44 md:w-44`}
      />

      <div className="relative z-10 flex h-full flex-col">
        {/* Card top */}
        <div className="flex items-start justify-between gap-2 sm:gap-3">
          <motion.div
            whileHover={{ rotate: 4, scale: 1.06 }}
            transition={{ duration: 0.2 }}
            className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-[0.9rem] ${offer.accent} text-white shadow-lg shadow-slate-900/10 sm:h-13 sm:w-13 sm:rounded-[1rem] md:h-14 md:w-14 md:rounded-[1.1rem]`}
          >
            <Icon
              size={19}
              strokeWidth={2.3}
              className="sm:h-5 sm:w-5 md:h-5.5 md:w-5.5"
            />
          </motion.div>

          <Badge className="h-auto max-w-[58%] truncate rounded-full border border-stone-200 bg-stone-50 px-2 py-1 text-[7px] font-extrabold tracking-[0.08em] text-slate-500 sm:max-w-[60%] sm:px-2.5 sm:py-1.5 sm:text-[8px] sm:tracking-widest md:px-3 md:text-[9px] md:tracking-[0.13em]">
            {offer.tag}
          </Badge>
        </div>

        {/* Content */}
        <div className="mt-5 sm:mt-6 md:mt-7">
          <div className="flex items-center gap-2">
            <div
              className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-md ${offer.accentLight}`}
            >
              <FiTag size={12} className={offer.accentText} />
            </div>

            <span className="truncate text-[8px] font-extrabold uppercase tracking-widest text-slate-400 sm:text-[9px] sm:tracking-[0.13em] md:text-[10px] md:tracking-[0.15em]">
              Special offer
            </span>
          </div>

          <h3 className="mt-2 text-[20px] font-black tracking-tight text-slate-900 sm:mt-2.5 sm:text-[22px] md:mt-3 md:text-[25px]">
            {offer.title}
          </h3>

          <p className="mt-2 min-h-0 max-w-sm text-[11px] leading-5 text-slate-500 sm:min-h-10.5 sm:text-[12px] sm:leading-5.5 md:text-[13px] md:leading-6">
            {offer.description}
          </p>
        </div>

        {/* Divider */}
        <Separator className="my-4 h-px bg-stone-100 sm:my-5 md:my-6" />

        {/* Bottom */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-1 sm:gap-4">
          {/* Coupon */}
          <div className="min-w-0 flex-1">
            <p className="text-[8px] font-extrabold uppercase tracking-[0.13em] text-slate-400 sm:text-[9px] sm:tracking-[0.16em]">
              Use code
            </p>

            <div className="mt-1.5 sm:mt-2">
              <Badge
                variant="outline"
                className="inline-flex max-w-full rounded-lg border border-dashed border-stone-300 bg-stone-50 px-2.5 py-1.5 font-normal text-inherit transition-colors duration-300 group-hover:border-orange-200 group-hover:bg-orange-50/60 sm:px-3 sm:py-2 h-auto"
              >
                <span className="truncate text-[10px] font-black tracking-[0.07em] text-slate-900 sm:text-[11px] sm:tracking-[0.09em] md:text-[12px] md:tracking-widest">
                  {offer.code}
                </span>
              </Badge>
            </div>
          </div>

          {/* Claim */}
          <Button
            type="button"
            onClick={() => onClaim(offer)}
            className="group/btn flex h-10 w-auto shrink-0 cursor-pointer items-center justify-center gap-1.5 rounded-xl border-0 bg-orange-500 px-3.5 text-[11px] font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 active:translate-y-0 active:scale-95 sm:h-11 sm:gap-2 sm:px-4 sm:text-xs"
          >
            <span>Claim</span>
            <FiArrowRight
              size={13}
              className="shrink-0 transition-transform duration-300 group-hover/btn:translate-x-1 sm:h-3.5 sm:w-3.5"
            />
          </Button>
        </div>
      </div>
    </motion.article>
  );
}
