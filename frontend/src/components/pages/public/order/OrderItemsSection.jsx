import { motion } from "framer-motion";
import { FiShoppingBag } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";

export default function OrderItemsSection({ cart = [], totalItems = 0 }) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.05 }}
      className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
    >
      <div className="flex items-end justify-between border-b border-stone-100 px-5 py-4 sm:px-6">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500">Step 2</p>
          <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">Your Order</h2>
        </div>

        <span className="text-xs font-semibold text-slate-400">
          {totalItems} {totalItems === 1 ? "item" : "items"}
        </span>
      </div>

      <div className="px-5 py-2 sm:px-6">
        {cart.map((item) => (
          <div key={item.id} className="flex gap-3 border-b border-stone-100 py-4 last:border-0">
            <div className="h-17 w-17 shrink-0 overflow-hidden rounded-xl bg-stone-100">
              {item.image ? (
                <img src={item.image} alt={item.name} className="h-full w-full object-cover" />
              ) : (
                <div className="flex h-full w-full items-center justify-center text-orange-500">
                  <FiShoppingBag size={21} />
                </div>
              )}
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-start justify-between gap-3">
                <div className="min-w-0">
                  <h3 className="line-clamp-1 text-sm font-bold text-slate-900">{item.name}</h3>
                  <p className="mt-1 text-xs text-slate-500">₹{item.price} × {item.quantity}</p>
                </div>

                <p className="shrink-0 text-sm font-extrabold text-slate-900">
                  ₹{item.price * item.quantity}
                </p>
              </div>

              <Badge className="mt-2 inline-flex h-auto rounded-md border-0 bg-stone-100 px-2 py-1 text-[10px] font-bold text-slate-500 shadow-none hover:bg-stone-100">
                {item.quantity} {item.quantity === 1 ? "item" : "items"}
              </Badge>
            </div>
          </div>
        ))}
      </div>
    </motion.section>
  );
}
