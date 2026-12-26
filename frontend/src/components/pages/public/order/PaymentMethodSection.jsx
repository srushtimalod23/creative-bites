import { motion } from "framer-motion";
import { FiCheck } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function PaymentMethodSection({
  paymentMethods,
  paymentMethod,
  onSelectPaymentMethod,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.15 }}
      className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
    >
      <div className="border-b border-stone-100 px-5 py-4 sm:px-6">
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500">Step 4</p>
        <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">Payment Method</h2>
      </div>

      <div className="space-y-3 p-5 sm:p-6">
        {paymentMethods.map((method) => {
          const Icon = method.icon;
          const selected = paymentMethod === method.id;

          return (
            <Button
              key={method.id}
              type="button"
              variant="outline"
              onClick={() => onSelectPaymentMethod(method.id)}
              className={`flex h-auto w-full cursor-pointer items-center justify-start gap-3 rounded-xl border p-3.5 text-left font-normal transition whitespace-normal shadow-none ${
                selected
                  ? "border-orange-300 bg-orange-50/70 hover:bg-orange-50/70"
                  : "border-stone-200 bg-white hover:border-orange-200 hover:bg-orange-50/30"
              }`}
            >
              <div
                className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl ${
                  selected ? "bg-orange-500 text-white" : "bg-stone-100 text-slate-500"
                }`}
              >
                <Icon size={18} className="size-4.5" />
              </div>

              <div className="min-w-0 flex-1">
                <p className="text-sm font-bold text-slate-900">{method.title}</p>
                <p className="mt-0.5 text-xs text-slate-500">{method.description}</p>
              </div>

              <div
                className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-full border-2 ${
                  selected ? "border-orange-500 bg-orange-500" : "border-stone-300"
                }`}
              >
                {selected && <FiCheck size={11} strokeWidth={3} className="size-2.5 text-white" />}
              </div>
            </Button>
          );
        })}
      </div>
    </motion.section>
  );
}
