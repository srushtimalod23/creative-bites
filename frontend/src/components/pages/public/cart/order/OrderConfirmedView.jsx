import { FiCheck, FiClock, FiMapPin } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function OrderConfirmedView({
  address,
  finalTotal,
  onContinue,
}) {
  return (
    <div className="p-4 sm:p-6">
      <div className="overflow-hidden rounded-3xl border border-stone-200 bg-white">
        <div className="flex flex-col items-center px-5 pb-8 pt-9 text-center sm:px-8 sm:pb-10 sm:pt-11">
          <div className="flex h-20 w-20 items-center justify-center rounded-full bg-orange-50">
            <div className="flex h-14 w-14 items-center justify-center rounded-full bg-orange-500 text-white shadow-lg shadow-orange-500/20">
              <FiCheck size={28} strokeWidth={3} />
            </div>
          </div>

          <h2 className="mt-5 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Order Confirmed!
          </h2>

          <p className="mt-2 max-w-md text-sm leading-6 text-slate-500">
            Your order has been placed successfully. Our restaurant partner is
            preparing your delicious meal.
          </p>
        </div>

        <div className="border-t border-stone-200 bg-stone-50 p-4 sm:p-6">
          <div className="grid gap-3 sm:grid-cols-2">
            {/* Address */}
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <FiMapPin size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Delivering to
                </p>
                <p className="mt-0.5 truncate text-xs font-bold text-slate-900">
                  {address.city}, {address.state}
                </p>
              </div>
            </div>

            {/* Delivery */}
            <div className="flex items-center gap-3 rounded-2xl bg-white p-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
                <FiClock size={18} />
              </div>

              <div className="min-w-0">
                <p className="text-[10px] font-bold uppercase tracking-wide text-slate-400">
                  Estimated delivery
                </p>
                <p className="mt-0.5 text-xs font-bold text-slate-900">
                  25–35 minutes
                </p>
              </div>
            </div>
          </div>

          {/* Total */}
          <div className="mt-3 flex items-center justify-between gap-2 rounded-2xl bg-slate-900 p-4 sm:p-5">
            <div className="min-w-0">
              <p className="text-[10px] font-bold uppercase tracking-wide text-slate-500">
                Order total
              </p>
              <p className="mt-1 text-xs text-slate-400">
                Thank you for ordering with CraveBite
              </p>
            </div>

            <span className="shrink-0 text-xl font-black text-white sm:text-2xl">
              ₹{finalTotal}
            </span>
          </div>
        </div>
      </div>

      <Button
        type="button"
        onClick={onContinue}
        className="mt-4 h-12 w-full cursor-pointer rounded-xl bg-orange-500 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-orange-600 active:scale-[0.98]"
      >
        Continue Browsing
      </Button>
    </div>
  );
}
