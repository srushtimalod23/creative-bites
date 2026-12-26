import { FiCheckCircle, FiClock, FiShoppingBag } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function CheckoutBillSummary({
  itemTotal,
  deliveryFee,
  finalTotal,
  cartEmpty,
  onPlaceOrder,
}) {
  return (
    <aside className="h-fit min-w-0">
      <div className="rounded-2xl border border-stone-200 bg-white p-4 shadow-sm sm:p-5">
        <div className="flex items-center justify-between gap-2">
          <div className="min-w-0">
            <h3 className="text-base font-black text-slate-900">
              Bill Details
            </h3>
            <p className="mt-0.5 text-xs text-slate-400">
              Your payment summary
            </p>
          </div>

          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <FiShoppingBag size={16} />
          </div>
        </div>

        <div className="mt-5 space-y-3">
          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Item total</span>
            <span className="font-semibold text-slate-800">₹{itemTotal}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Delivery fee</span>
            <span className="font-semibold text-slate-800">₹{deliveryFee}</span>
          </div>

          <div className="flex items-center justify-between text-xs">
            <span className="text-slate-500">Taxes & charges</span>
            <span className="font-semibold text-slate-800">Included</span>
          </div>

          <div className="border-t border-dashed border-stone-200 pt-3">
            <div className="flex items-center justify-between gap-2">
              <span className="text-sm font-black text-slate-900">Total</span>
              <span className="shrink-0 text-xl font-black text-slate-900">
                ₹{finalTotal}
              </span>
            </div>
          </div>
        </div>
      </div>

      {/* Delivery */}
      <div className="mt-4 flex items-center gap-3 rounded-2xl border border-emerald-100 bg-emerald-50 p-4">
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-emerald-500 shadow-sm">
          <FiClock size={18} />
        </div>

        <div className="min-w-0">
          <p className="truncate text-[10px] font-bold uppercase tracking-wide text-emerald-600">
            Estimated delivery
          </p>
          <p className="mt-0.5 text-sm font-black text-slate-900">
            25–35 minutes
          </p>
        </div>
      </div>

      {/* Place Order */}
      <div className="mt-4 rounded-2xl bg-slate-900 p-4 sm:p-5">
        <div className="mb-3 flex items-center justify-between gap-2">
          <span className="text-xs font-medium text-slate-400">
            Total to pay
          </span>
          <span className="shrink-0 text-lg font-black text-white">
            ₹{finalTotal}
          </span>
        </div>

        <Button
          type="button"
          onClick={onPlaceOrder}
          disabled={cartEmpty}
          className="h-12 w-full cursor-pointer rounded-xl bg-orange-500 text-sm font-black text-white shadow-lg shadow-orange-500/20 transition-all hover:bg-orange-600 hover:shadow-xl active:scale-[0.98] disabled:cursor-not-allowed disabled:opacity-50"
        >
          <span>Place Order</span>
          <FiCheckCircle size={17} className="size-4.25" />
        </Button>

        <p className="mt-2 text-center text-[9px] leading-4 text-slate-500">
          Your order details will be securely processed.
        </p>
      </div>
    </aside>
  );
}
