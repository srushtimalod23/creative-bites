import { motion } from "framer-motion";
import { CheckCircle2, Quote, ThumbsUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function TestimonialCard({ testimonial, index }) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1 }}
      className="h-full"
    >
      <Card className="group relative flex h-full min-w-0 flex-col overflow-hidden rounded-[1.35rem] border border-orange-100 bg-white p-4 py-4 ring-0 shadow-sm transition-all duration-300 hover:-translate-y-2 hover:border-orange-200 hover:shadow-2xl hover:shadow-orange-900/10 sm:rounded-[1.75rem] sm:p-5 sm:py-5 md:rounded-[2rem] md:p-6 md:py-6">
        {/* Top Orange Line */}
        <div className="absolute left-0 right-0 top-0 h-1 bg-linear-to-r from-orange-300 via-orange-500 to-orange-300 opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        {/* Card Header */}
        <div className="flex items-start justify-between gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 transition-all duration-300 group-hover:rotate-3 group-hover:bg-orange-500 group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl">
            <Quote size={17} className="sm:h-4.75 sm:w-4.75" />
          </div>

          <span className="shrink-0 text-2xl font-black leading-none text-orange-100 transition-colors duration-300 group-hover:text-orange-200 sm:text-4xl">
            0{testimonial.id}
          </span>
        </div>

        {/* Taste Sentiment */}
        <div className="mt-3.5 flex items-center gap-1.5 sm:mt-5">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-50 px-2.5 py-1 text-[11px] font-bold text-emerald-700">
            <CheckCircle2 size={12} className="text-emerald-500" />
            Verified Foodie Recommendation
          </span>
        </div>

        {/* Review */}
        <p className="mt-3 text-[12px] leading-5.5 text-slate-600 sm:mt-5 sm:min-h-28 sm:text-[14px] sm:leading-7 md:text-[15px]">
          “{testimonial.review}”
        </p>

        {/* Divider */}
        <Separator className="my-4 h-px bg-linear-to-r from-orange-100 via-stone-100 to-transparent sm:my-6" />

        {/* User */}
        <div className="mt-auto flex items-center justify-between gap-2 sm:gap-3">
          <div className="flex min-w-0 items-center gap-2 sm:gap-3">
            <div className="relative shrink-0">
              <div className="flex h-9 w-9 items-center justify-center rounded-full bg-slate-900 text-[10px] font-black text-white ring-4 ring-orange-50 transition-all duration-300 group-hover:bg-orange-500 group-hover:ring-orange-100 sm:h-11 sm:w-11 sm:text-xs">
                {testimonial.initials}
              </div>

              <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-white bg-emerald-500 sm:h-3.5 sm:w-3.5" />
            </div>

            <div className="min-w-0">
              <h3 className="truncate text-[11px] font-black text-slate-900 sm:text-sm">
                {testimonial.name}
              </h3>

              <p className="mt-0.5 truncate text-[9px] font-medium text-slate-400 sm:text-xs">
                {testimonial.role}
              </p>
            </div>
          </div>

          {/* Verified */}
          <Badge
            variant="outline"
            className="h-auto flex shrink-0 items-center gap-1 rounded-full border border-stone-100 bg-stone-50 px-2 py-1 text-[7px] font-bold text-slate-400 transition-colors group-hover:border-orange-100 group-hover:bg-orange-50 group-hover:text-orange-500 sm:gap-1.5 sm:px-3 sm:py-1.5 sm:text-[10px]"
          >
            <ThumbsUp size={9} className="sm:h-3 sm:w-3" />
            <span>Verified</span>
          </Badge>
        </div>
      </Card>
    </motion.article>
  );
}
