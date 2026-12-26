import { Textarea } from "@/components/ui/textarea";

export default function CheckoutInstructions({ value, onChange }) {
  return (
    <section>
      <div className="mb-3">
        <h3 className="text-base font-black text-slate-900">
          Delivery Instructions
        </h3>
        <p className="mt-0.5 text-xs text-slate-400">
          Optional instructions for the delivery partner
        </p>
      </div>

      <Textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder="Example: Ring the bell, leave the order at the door..."
        rows={3}
        className="w-full resize-none rounded-2xl border border-stone-200 bg-white px-4 py-3 text-xs text-slate-700 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:ring-2 focus:ring-orange-100"
      />
    </section>
  );
}
