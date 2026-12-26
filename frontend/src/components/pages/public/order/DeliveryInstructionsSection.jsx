import { motion } from "framer-motion";
import { Textarea } from "@/components/ui/textarea";

export default function DeliveryInstructionsSection({
  deliveryInstruction,
  onInstructionChange,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.1 }}
      className="rounded-2xl border border-stone-200 bg-white p-5 shadow-sm sm:p-6"
    >
      <div>
        <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500">
          Step 3
        </p>

        <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">
          Delivery Instructions
        </h2>

        <p className="mt-1 text-xs leading-5 text-slate-500">
          Add a note for the delivery partner if needed.
        </p>
      </div>

      <Textarea
        value={deliveryInstruction}
        onChange={(event) => onInstructionChange(event.target.value)}
        rows={3}
        placeholder="Example: Please call when you reach the gate..."
        className="mt-4 w-full resize-none rounded-xl border border-stone-200 bg-stone-50 px-4 py-3 text-sm text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
      />
    </motion.section>
  );
}
