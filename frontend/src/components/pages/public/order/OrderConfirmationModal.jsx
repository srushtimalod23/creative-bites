import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiCheck,
  FiClock,
  FiCreditCard,
  FiLock,
  FiMapPin,
  FiShoppingBag,
  FiX,
} from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function OrderConfirmationModal({
  isOpen,
  onClose,
  onViewOrders,
  onContinueBrowsing,
  orderNumber,
  address,
  paymentMethod,
  totalItems,
  finalTotal,
}) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="z-200 flex max-h-[calc(100dvh-2rem)] w-full max-w-lg flex-col gap-0 overflow-hidden rounded-2xl border-0 bg-white p-0 shadow-2xl ring-0 ring-transparent sm:max-w-lg sm:rounded-3xl"
      >
        {/* CLOSE BUTTON */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={onClose}
          className="absolute right-3.5 top-3.5 z-20 flex h-8 w-8 cursor-pointer items-center justify-center rounded-full bg-black/20 p-0 text-white/90 backdrop-blur-sm transition hover:bg-black/30 hover:text-white active:scale-95 sm:right-4 sm:top-4 sm:h-9 sm:w-9"
          aria-label="Close confirmation"
        >
          <FiX size={17} />
        </Button>

        {/* SUCCESS HEADER */}
        <div className="relative shrink-0 overflow-hidden bg-linear-to-br from-orange-500 via-orange-600 to-amber-600 px-5 pb-5 pt-7 text-center text-white sm:px-8 sm:pb-6 sm:pt-8">
          {/* Decorative background blurs */}
          <div className="pointer-events-none absolute -left-10 -top-10 h-32 w-32 rounded-full bg-white/10 blur-xl" />
          <div className="pointer-events-none absolute -bottom-10 -right-10 h-32 w-32 rounded-full bg-black/10 blur-xl" />

          {/* Animated Checkmark Badge */}
          <motion.div
            initial={{ scale: 0, rotate: -20 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: "spring", stiffness: 240, damping: 14 }}
            className="relative mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-white/95 p-1.5 shadow-xl shadow-orange-950/20 sm:h-16 sm:w-16"
          >
            <div className="flex h-full w-full items-center justify-center rounded-full bg-linear-to-tr from-orange-500 to-amber-500 text-white shadow-inner">
              <FiCheck size={26} strokeWidth={3} className="sm:size-7" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
            className="mt-3 sm:mt-3.5"
          >
            <Badge className="inline-flex h-auto items-center gap-1.5 rounded-full border-0 bg-white/20 px-3 py-0.5 text-[10px] font-extrabold uppercase tracking-widest text-white shadow-none backdrop-blur-md hover:bg-white/20 sm:text-[11px]">
              <span className="h-1.5 w-1.5 rounded-full bg-white animate-pulse" />
              {orderNumber ? `Order #${orderNumber} Confirmed` : "Order Confirmed"}
            </Badge>

            <DialogTitle className="mt-1.5 text-xl font-black tracking-tight text-white sm:text-2xl">
              Deliciousness is on its way!
            </DialogTitle>

            <DialogDescription className="mx-auto mt-1 max-w-sm text-xs font-medium leading-relaxed text-orange-100/90 sm:text-sm">
              Thank you for ordering with CraveBite. Your food is now being
              prepared fresh in the kitchen.
            </DialogDescription>
          </motion.div>
        </div>

        {/* SUCCESS CONTENT (SCROLLABLE ON SHORT SCREENS) */}
        <div className="flex-1 space-y-3 overflow-y-auto p-4 sm:space-y-4 sm:p-5">
          {/* ESTIMATED TIME STATUS */}
          <div className="flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50/70 p-3 sm:rounded-2xl sm:p-3.5">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-sm shadow-orange-500/25">
              <FiClock size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center gap-2">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-orange-600">
                  Estimated Delivery
                </p>
                <Badge className="inline-flex h-auto items-center gap-1 rounded-full border-0 bg-amber-100/80 px-2 py-0.5 text-[9px] font-extrabold text-amber-700 shadow-none hover:bg-amber-100/80">
                  <span className="h-1.5 w-1.5 rounded-full bg-amber-500 animate-ping" />
                  Preparing
                </Badge>
              </div>

              <p className="mt-0.5 text-sm font-extrabold text-slate-900 sm:text-base">
                30–40 mins{" "}
                <span className="text-xs font-normal text-slate-500">
                  · Arriving fresh & hot
                </span>
              </p>
            </div>
          </div>

          {/* ORDER DETAILS SUMMARY CARD */}
          <div className="overflow-hidden rounded-xl border border-stone-200/90 bg-stone-50/30 text-xs sm:rounded-2xl sm:text-sm">
            {/* ADDRESS */}
            <div className="flex items-start gap-2.5 border-b border-stone-100 p-3 sm:gap-3 sm:p-3.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg border border-stone-100 bg-white text-orange-500 shadow-sm">
                <FiMapPin size={15} />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Delivering To
                </p>
                <p className="mt-0.5 truncate font-bold text-slate-900">
                  {address.name}{" "}
                  <span className="text-xs font-normal text-slate-500">
                    ({address.phone})
                  </span>
                </p>
                <p className="mt-0.5 line-clamp-1 text-[11px] leading-snug text-slate-500 sm:text-xs">
                  {address.address}, {address.city} - {address.pincode}
                </p>
              </div>
            </div>

            {/* PAYMENT & ITEMS ROW */}
            <div className="grid grid-cols-2 divide-x divide-stone-100 border-b border-stone-100 bg-white/70">
              <div className="flex items-center gap-2.5 p-3 sm:p-3.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                  <FiCreditCard size={14} />
                </div>

                <div className="min-w-0">
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                    Payment
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold text-slate-900 sm:text-sm">
                    {paymentMethod === "cod"
                      ? "Cash on Delivery"
                      : paymentMethod === "upi"
                        ? "UPI Payment"
                        : "Card Payment"}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2.5 p-3 sm:p-3.5">
                <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500">
                  <FiShoppingBag size={14} />
                </div>

                <div className="min-w-0">
                  <p className="text-[9px] font-extrabold uppercase tracking-wider text-slate-400">
                    Items
                  </p>
                  <p className="mt-0.5 truncate text-xs font-bold text-slate-900 sm:text-sm">
                    {totalItems} {totalItems === 1 ? "Item" : "Items"}
                  </p>
                </div>
              </div>
            </div>

            {/* TOTAL ROW */}
            <div className="flex items-center justify-between bg-orange-500/3 p-3 sm:p-3.5">
              <div>
                <p className="text-[10px] font-extrabold uppercase tracking-wider text-slate-400">
                  Total Amount
                </p>
                <p className="mt-0.5 text-base font-black text-slate-900 sm:text-lg">
                  ₹{finalTotal}
                </p>
              </div>

              <Badge className="inline-flex h-auto items-center gap-1 rounded-full border border-emerald-200/60 bg-emerald-50 px-2.5 py-1 text-[10px] font-extrabold text-emerald-700 shadow-none hover:bg-emerald-50">
                <FiCheck size={11} strokeWidth={3} />
                Order Placed
              </Badge>
            </div>
          </div>

          {/* ACTION BUTTONS */}
          <div className="grid grid-cols-1 gap-2.5 pt-1 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              onClick={onViewOrders || onClose}
              className="h-auto w-full cursor-pointer rounded-xl border border-stone-200 bg-white px-4 py-2.5 text-xs font-bold text-slate-700 shadow-sm transition hover:border-orange-200 hover:bg-orange-50/60 hover:text-orange-600 active:scale-[0.98] sm:py-3 sm:text-sm"
            >
              View Order Details
            </Button>

            <Button
              type="button"
              onClick={onContinueBrowsing}
              className="flex h-auto w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-bold text-white shadow-md shadow-orange-500/25 transition hover:bg-orange-600 active:scale-[0.98] sm:py-3 sm:text-sm"
            >
              <span>Continue Browsing</span>
              <FiArrowRight size={15} />
            </Button>
          </div>

          {/* SECURITY FOOTER */}
          <div className="flex items-center justify-center gap-1.5 pt-0.5 text-[10px] font-medium text-slate-400 sm:text-[11px]">
            <FiLock size={11} className="text-emerald-500" />
            <span>Securely placed with CraveBite · Order Confirmed</span>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
