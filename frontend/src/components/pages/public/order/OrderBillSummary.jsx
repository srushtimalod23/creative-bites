import { useState } from "react";
import { motion } from "framer-motion";
import {
  FiArrowRight,
  FiClock,
  FiCreditCard,
  FiLock,
  FiMapPin,
  FiShoppingBag,
  FiTag,
  FiX,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";

export default function OrderBillSummary({
  totalItems,
  itemTotal,
  deliveryFee,
  packagingCharge = 0,
  taxAmount = 0,
  gstPercentage = 0,
  discountAmount = 0,
  appliedCoupon = null,
  couponError = "",
  couponLoading = false,
  onApplyCoupon,
  onRemoveCoupon,
  finalTotal,
  address,
  paymentMethod,
  onPlaceOrder,
  placingOrder = false,
  orderError = "",
  acceptingOrders = true,
  minOrderAmount = 0,
  estimatedTime = "30–40 minutes",
}) {
  const [couponInput, setCouponInput] = useState("");
  const belowMinOrder = minOrderAmount > 0 && itemTotal < minOrderAmount;

  const handleCouponSubmit = (e) => {
    e.preventDefault();
    if (!couponInput.trim() || !onApplyCoupon) return;
    onApplyCoupon(couponInput.trim().toUpperCase());
  };

  return (
    <aside className="lg:sticky lg:top-22">
      <motion.div
        initial={{ opacity: 0, x: 15 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.1 }}
        className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
      >
        {/* SUMMARY HEADER */}
        <div className="flex items-center justify-between border-b border-stone-100 px-5 py-5 sm:px-6">
          <div>
            <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500">
              Summary
            </p>
            <h2 className="mt-1 text-xl font-extrabold text-slate-900">
              Bill Details
            </h2>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <FiShoppingBag size={18} />
          </div>
        </div>

        <div className="p-5 sm:p-6">
          {/* COUPON CODE INPUT */}
          <div className="mb-5">
            <p className="mb-2 text-[10px] font-extrabold uppercase tracking-[0.14em] text-slate-400">
              Promo / Coupon Code
            </p>
            {appliedCoupon ? (
              <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs">
                <div className="flex items-center gap-2 font-bold text-emerald-700">
                  <FiTag size={14} />
                  <span>{appliedCoupon.code} applied (-₹{discountAmount})</span>
                </div>
                <button
                  type="button"
                  onClick={() => {
                    setCouponInput("");
                    onRemoveCoupon?.();
                  }}
                  className="cursor-pointer rounded-md p-1 text-emerald-700 hover:bg-emerald-100"
                  aria-label="Remove coupon"
                >
                  <FiX size={14} />
                </button>
              </div>
            ) : (
              <form onSubmit={handleCouponSubmit} className="flex gap-2">
                <Input
                  type="text"
                  placeholder="Enter promo code"
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value.toUpperCase())}
                  className="h-9 text-xs uppercase"
                />
                <Button
                  type="submit"
                  variant="outline"
                  disabled={couponLoading || !couponInput.trim()}
                  className="h-9 shrink-0 cursor-pointer border-orange-200 px-3.5 text-xs font-bold text-orange-600 hover:bg-orange-50"
                >
                  {couponLoading ? "Checking..." : "Apply"}
                </Button>
              </form>
            )}
            {couponError && (
              <p className="mt-1.5 text-[11px] font-semibold text-red-600">
                {couponError}
              </p>
            )}
          </div>

          {/* PRICE DETAILS */}
          <div className="space-y-3.5">
            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Item Total ({totalItems})</span>
              <span className="font-semibold text-slate-800">₹{itemTotal}</span>
            </div>

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Delivery Fee</span>
              <span className="font-semibold text-slate-800">₹{deliveryFee}</span>
            </div>

            {packagingCharge > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">Packaging Charge</span>
                <span className="font-semibold text-slate-800">
                  ₹{packagingCharge}
                </span>
              </div>
            )}

            {taxAmount > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="text-slate-500">GST ({gstPercentage}%)</span>
                <span className="font-semibold text-slate-800">₹{taxAmount}</span>
              </div>
            )}

            {discountAmount > 0 && (
              <div className="flex items-center justify-between text-sm">
                <span className="font-medium text-emerald-600">
                  Coupon Discount
                </span>
                <span className="font-bold text-emerald-600">
                  -₹{discountAmount}
                </span>
              </div>
            )}

            <div className="flex items-center justify-between text-sm">
              <span className="text-slate-500">Platform Fee</span>
              <span className="font-bold text-green-600">FREE</span>
            </div>
          </div>

          <Separator className="my-5 border-t border-dashed border-stone-200 bg-transparent" />

          {/* TOTAL */}
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-extrabold text-slate-900">
                Total Amount
              </p>
              <p className="mt-1 text-[11px] text-slate-400">
                Inclusive of all charges
              </p>
            </div>

            <p className="text-2xl font-extrabold text-slate-900">
              ₹{finalTotal}
            </p>
          </div>

          {/* DELIVERY */}
          <div className="mt-5 flex items-center gap-3 rounded-xl border border-orange-100 bg-orange-50 p-4">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white">
              <FiClock size={18} />
            </div>

            <div>
              <p className="text-[10px] font-extrabold uppercase tracking-wide text-orange-500">
                Estimated Delivery
              </p>
              <p className="mt-0.5 text-sm font-extrabold text-slate-900">
                {estimatedTime}
              </p>
            </div>
          </div>

          {/* ADDRESS */}
          <div className="mt-3 rounded-xl border border-stone-200 p-4">
            <div className="flex items-start gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-orange-500">
                <FiMapPin size={16} />
              </div>

              <div className="min-w-0">
                <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
                  Delivering To
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {address.name || "Add delivery details"}
                </p>
                <p className="mt-0.5 line-clamp-2 text-xs leading-5 text-slate-500">
                  {address.address
                    ? `${address.address}, ${address.city}, ${address.state} - ${address.pincode}`
                    : "Please add or edit your delivery address before placing order."}
                </p>
              </div>
            </div>
          </div>

          {/* PAYMENT */}
          <div className="mt-3 rounded-xl border border-stone-200 p-4">
            <div className="flex items-center gap-3">
              <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-stone-100 text-orange-500">
                <FiCreditCard size={16} />
              </div>

              <div>
                <p className="text-[9px] font-extrabold uppercase tracking-[0.12em] text-slate-400">
                  Payment Method
                </p>
                <p className="mt-1 text-sm font-bold text-slate-900">
                  {paymentMethod === "cod"
                    ? "Cash on Delivery"
                    : paymentMethod === "upi"
                      ? "UPI"
                      : "Credit / Debit Card"}
                </p>
              </div>
            </div>
          </div>

          {/* WARNINGS / ERRORS */}
          {!acceptingOrders && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800">
              Restaurant is currently paused and not accepting new orders.
            </div>
          )}

          {belowMinOrder && (
            <div className="mt-4 rounded-xl border border-amber-200 bg-amber-50 px-3.5 py-2.5 text-xs font-semibold text-amber-800">
              Minimum order amount is ₹{minOrderAmount}. Add ₹
              {minOrderAmount - itemTotal} more to place your order.
            </div>
          )}

          {orderError && (
            <div className="mt-4 rounded-xl border border-red-200 bg-red-50 px-3.5 py-2.5 text-xs font-semibold text-red-600">
              {orderError}
            </div>
          )}

          {/* PLACE ORDER */}
          <Button
            type="button"
            disabled={placingOrder || !acceptingOrders || belowMinOrder}
            onClick={onPlaceOrder}
            className="mt-5 flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-4 text-sm font-extrabold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60"
          >
            <span>{placingOrder ? "Placing Order..." : "Place Order"}</span>
            <FiArrowRight size={18} />
          </Button>

          <div className="mt-4 flex items-center justify-center gap-2 text-[10px] text-slate-400">
            <FiLock size={11} />
            Secure and encrypted checkout
          </div>
        </div>
      </motion.div>
    </aside>
  );
}
