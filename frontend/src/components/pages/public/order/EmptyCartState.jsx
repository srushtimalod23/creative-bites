import { motion } from "framer-motion";
import { FiArrowLeft, FiShoppingBag } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function EmptyCartState({ onBack }) {
  return (
    <div className="flex min-h-screen items-center justify-center bg-stone-50 px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-md rounded-3xl border border-stone-200 bg-white p-8 text-center shadow-sm"
      >
        <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-orange-50 text-orange-500">
          <FiShoppingBag size={32} />
        </div>

        <h1 className="mt-6 text-2xl font-extrabold text-slate-900">Your cart is empty</h1>

        <p className="mt-2 text-sm leading-6 text-slate-500">
          Add something delicious to your cart before continuing to checkout.
        </p>

        <Button
          type="button"
          onClick={onBack}
          className="mt-6 flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3.5 text-sm font-bold text-white shadow-none transition hover:bg-orange-600"
        >
          <FiArrowLeft size={17} />
          Explore Menu
        </Button>
      </motion.div>
    </div>
  );
}
