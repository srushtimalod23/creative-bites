import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiPercent,
  FiTag,
} from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function OfferDetailsDialog({
  selectedOffer,
  applied,
  onOpenChange,
  onApply,
}) {
  const Icon = selectedOffer?.icon;

  return (
    <Dialog open={!!selectedOffer} onOpenChange={onOpenChange}>
      <DialogContent className="w-[calc(100%-1.5rem)] max-w-105 overflow-hidden rounded-2xl border border-stone-200 bg-white p-0 shadow-2xl sm:w-[calc(100%-2rem)] sm:max-w-115 sm:rounded-3xl">
        {selectedOffer && (
          <>
            {/* Top Accent */}
            <div className={`h-1.5 w-full ${selectedOffer.accent}`} />

            <div className="flex min-h-130 flex-col p-5 sm:min-h-145 sm:p-7">
              {/* Header */}
              <DialogHeader className="text-left">
                <div className="flex items-start justify-between gap-4">
                  {/* Icon */}
                  <div
                    className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl ${selectedOffer.accent} text-white shadow-lg sm:h-14 sm:w-14`}
                  >
                    {Icon && <Icon size={18} strokeWidth={2} />}
                  </div>

                  {/* Badge */}
                  <Badge className="h-auto max-w-[55%] truncate rounded-full border border-stone-200 bg-stone-50 px-3 py-1.5 text-[8px] font-extrabold uppercase tracking-widest text-slate-500 sm:text-[9px]">
                    {selectedOffer.tag}
                  </Badge>
                </div>

                {/* Title */}
                <DialogTitle className="mt-6 text-[22px] font-black leading-tight tracking-[-0.03em] text-slate-900 sm:mt-7 sm:text-2xl">
                  {selectedOffer.title}
                </DialogTitle>

                {/* Description */}
                <DialogDescription className="mt-2 max-w-md text-[11px] leading-6 text-slate-500 sm:text-xs sm:leading-6">
                  {selectedOffer.details}
                </DialogDescription>
              </DialogHeader>

              {/* Offer Highlight */}
              <Card
                className={`mt-6 rounded-2xl ${selectedOffer.accentLight} border-0 px-5 py-5 ring-0 sm:mt-7 sm:px-6 sm:py-6`}
              >
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p
                      className={`text-[9px] font-extrabold uppercase tracking-[0.15em] ${selectedOffer.accentText}`}
                    >
                      Special offer
                    </p>

                    <p className="mt-1 text-lg font-black text-slate-900 sm:text-xl">
                      {selectedOffer.discount}
                    </p>
                  </div>

                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-white shadow-sm sm:h-11 sm:w-11">
                    <FiPercent size={17} className="text-orange-500" />
                  </div>
                </div>
              </Card>

              {/* Coupon */}
              <Card className="mt-5 rounded-2xl border border-dashed border-stone-300 bg-stone-50 px-5 py-4 ring-0 sm:mt-6 sm:px-6 sm:py-5">
                <div className="flex items-center justify-between gap-4">
                  <div className="min-w-0">
                    <p className="text-[9px] font-extrabold uppercase tracking-[0.15em] text-slate-400">
                      Coupon code
                    </p>

                    <p className="mt-1.5 truncate text-base font-black tracking-[0.12em] text-slate-900 sm:text-lg">
                      {selectedOffer.code}
                    </p>
                  </div>

                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-white text-orange-500 shadow-sm sm:h-10 sm:w-10">
                    <FiTag size={15} />
                  </div>
                </div>
              </Card>

              {/* Offer Details */}
              <div className="mt-5 grid grid-cols-2 gap-3 sm:mt-6 sm:gap-4">
                {/* Minimum */}
                <Card className="flex flex-row min-w-0 items-center gap-2.5 rounded-xl border-0 bg-stone-50 px-3 py-3.5 ring-0 sm:px-4 sm:py-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-emerald-50">
                    <FiCheck size={13} className="text-emerald-500" />
                  </div>

                  <span className="min-w-0 text-[8px] font-semibold leading-4 text-slate-600 sm:text-[9px]">
                    {selectedOffer.minimum}
                  </span>
                </Card>

                {/* Validity */}
                <Card className="flex flex-row min-w-0 items-center gap-2.5 rounded-xl border-0 bg-stone-50 px-3 py-3.5 ring-0 sm:px-4 sm:py-4">
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50">
                    <FiClock size={13} className="text-orange-500" />
                  </div>

                  <span className="min-w-0 text-[9px] font-semibold leading-4 text-slate-600 sm:text-[10px]">
                    {selectedOffer.validity}
                  </span>
                </Card>
              </div>

              {/* Apply Button */}
              <div className="mt-auto pt-6">
                <Button
                  type="button"
                  onClick={onApply}
                  disabled={applied}
                  className={`flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-0 px-5 py-3.5 text-xs font-bold text-white shadow-lg transition-all duration-300 sm:py-4 ${
                    applied
                      ? "cursor-default bg-emerald-500 shadow-emerald-500/20"
                      : "bg-orange-500 shadow-orange-500/20 hover:-translate-y-0.5 hover:bg-orange-600 hover:shadow-orange-500/30 active:scale-[0.98]"
                  }`}
                >
                  {applied ? (
                    <>
                      <FiCheck size={17} strokeWidth={3} />
                      Offer Applied
                    </>
                  ) : (
                    <>
                      Apply Offer
                      <FiArrowRight size={16} />
                    </>
                  )}
                </Button>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
