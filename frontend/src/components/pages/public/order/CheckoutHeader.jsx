import { motion } from "framer-motion";

export default function CheckoutHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      className="mb-7"
    >
      <p className="text-[11px] font-extrabold uppercase tracking-[0.2em] text-orange-500">
        Checkout
      </p>

      <h1 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
        Complete your order
      </h1>

      <p className="mt-1.5 max-w-xl text-sm leading-6 text-slate-500">
        Confirm your delivery details, select a payment method,
        and place your order.
      </p>
    </motion.div>
  );
}
