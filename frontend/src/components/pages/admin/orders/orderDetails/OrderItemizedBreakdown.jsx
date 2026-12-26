import { Receipt, Check } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function OrderItemizedBreakdown({ items = [] }) {
  const totalItemCount = items.reduce((sum, i) => sum + i.quantity, 0);

  return (
    <section className="space-y-2.5">
      <div className="flex items-center justify-between border-b border-stone-100 pb-2">
        <div className="flex items-center gap-2">
          <Receipt className="size-4 text-orange-500" />
          <span className="text-xs font-black text-slate-900 tracking-tight">
            Itemized Order & Billing Breakdown
          </span>
        </div>
        <span className="text-[11px] text-slate-500 font-medium">
          {totalItemCount} Total Dishes ({items.length} Line Items)
        </span>
      </div>

      <Card className="rounded-2xl border border-stone-200 overflow-hidden text-xs shadow-2xs">
        <table className="w-full border-collapse">
          <thead className="bg-stone-50 border-b border-stone-200 text-slate-500 text-[11px] font-bold">
            <tr>
              <th className="py-2.5 px-3.5 text-left">Item Description</th>
              <th className="py-2.5 px-3 text-center w-16">Qty</th>
              <th className="py-2.5 px-3 text-right w-24">Unit Price</th>
              <th className="py-2.5 px-3.5 text-right w-28">Subtotal</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 bg-white">
            {items.map((item, idx) => (
              <tr key={idx} className="hover:bg-stone-50/50">
                <td className="py-3 px-3.5">
                  <p className="font-bold text-xs text-slate-900">
                    {item.name}
                  </p>
                  {item.isReady && (
                    <span className="inline-flex items-center gap-1 text-[10px] text-emerald-600 font-semibold mt-0.5">
                      <Check className="size-2.5" /> Kitchen marked plated
                    </span>
                  )}
                </td>

                <td className="py-3 px-3 text-center">
                  <Badge
                    variant="secondary"
                    className="font-mono font-black text-slate-800 text-xs px-2 py-0.5"
                  >
                    {item.quantity}×
                  </Badge>
                </td>

                <td className="py-3 px-3 text-right font-mono text-slate-600">
                  ₹{item.price}
                </td>

                <td className="py-3 px-3.5 text-right font-mono font-black text-slate-900">
                  ₹{item.price * item.quantity}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </Card>
    </section>
  );
}
