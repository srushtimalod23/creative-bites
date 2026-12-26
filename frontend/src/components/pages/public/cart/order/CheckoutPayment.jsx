import { FiCreditCard, FiUser } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function CheckoutPayment({ paymentMethod, onSelectPayment }) {
  return (
    <section>
      <div className="mb-3">
        <h3 className="text-base font-black text-slate-900">Payment Method</h3>
        <p className="mt-0.5 text-xs text-slate-400">
          Select your preferred payment option
        </p>
      </div>

      <div className="grid gap-2.5 sm:grid-cols-3">
        {/* COD */}
        <Button
          type="button"
          variant="outline"
          onClick={() => onSelectPayment("cod")}
          className={`flex h-auto min-w-0 cursor-pointer items-center justify-start gap-2.5 rounded-xl border p-3 text-left font-normal whitespace-normal shadow-none transition ${
            paymentMethod === "cod"
              ? "border-orange-400 bg-orange-50 hover:bg-orange-50"
              : "border-stone-200 bg-white hover:border-orange-200 hover:bg-white"
          }`}
        >
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
              paymentMethod === "cod"
                ? "bg-orange-500 text-white"
                : "bg-stone-100 text-slate-500"
            }`}
          >
            <FiUser size={16} className="size-4" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-900">Cash</p>
            <p className="mt-0.5 text-[10px] text-slate-400">On delivery</p>
          </div>

          <span
            className={`h-4 w-4 shrink-0 rounded-full border p-0.5 ${
              paymentMethod === "cod" ? "border-orange-500" : "border-slate-300"
            }`}
          >
            {paymentMethod === "cod" && (
              <span className="block h-full w-full rounded-full bg-orange-500" />
            )}
          </span>
        </Button>

        {/* UPI */}
        <Button
          type="button"
          variant="outline"
          onClick={() => onSelectPayment("upi")}
          className={`flex h-auto min-w-0 cursor-pointer items-center justify-start gap-2.5 rounded-xl border p-3 text-left font-normal whitespace-normal shadow-none transition ${
            paymentMethod === "upi"
              ? "border-orange-400 bg-orange-50 hover:bg-orange-50"
              : "border-stone-200 bg-white hover:border-orange-200 hover:bg-white"
          }`}
        >
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-[10px] font-black ${
              paymentMethod === "upi"
                ? "bg-orange-500 text-white"
                : "bg-stone-100 text-slate-500"
            }`}
          >
            UPI
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-900">UPI</p>
            <p className="mt-0.5 truncate text-[10px] text-slate-400">
              GPay / PhonePe
            </p>
          </div>

          <span
            className={`h-4 w-4 shrink-0 rounded-full border p-0.5 ${
              paymentMethod === "upi" ? "border-orange-500" : "border-slate-300"
            }`}
          >
            {paymentMethod === "upi" && (
              <span className="block h-full w-full rounded-full bg-orange-500" />
            )}
          </span>
        </Button>

        {/* CARD */}
        <Button
          type="button"
          variant="outline"
          onClick={() => onSelectPayment("card")}
          className={`flex h-auto min-w-0 cursor-pointer items-center justify-start gap-2.5 rounded-xl border p-3 text-left font-normal whitespace-normal shadow-none transition ${
            paymentMethod === "card"
              ? "border-orange-400 bg-orange-50 hover:bg-orange-50"
              : "border-stone-200 bg-white hover:border-orange-200 hover:bg-white"
          }`}
        >
          <div
            className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
              paymentMethod === "card"
                ? "bg-orange-500 text-white"
                : "bg-stone-100 text-slate-500"
            }`}
          >
            <FiCreditCard size={16} className="size-4" />
          </div>

          <div className="min-w-0 flex-1">
            <p className="text-xs font-bold text-slate-900">Card</p>
            <p className="mt-0.5 text-[10px] text-slate-400">Debit / Credit</p>
          </div>

          <span
            className={`h-4 w-4 shrink-0 rounded-full border p-0.5 ${
              paymentMethod === "card"
                ? "border-orange-500"
                : "border-slate-300"
            }`}
          >
            {paymentMethod === "card" && (
              <span className="block h-full w-full rounded-full bg-orange-500" />
            )}
          </span>
        </Button>
      </div>
    </section>
  );
}
