import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";

export default function OrderBillingSummary({
  itemsSubtotal,
  cgstAmount,
  sgstAmount,
  packagingFee,
  totalAmount,
  paymentStatus,
}) {
  return (
    <Card className="rounded-2xl border border-stone-200 bg-stone-50/60 p-3.5 space-y-2 text-xs shadow-none">
      <div className="flex justify-between text-slate-600 text-xs">
        <span>Items Subtotal</span>
        <span className="font-mono font-bold text-slate-800">
          ₹{itemsSubtotal}
        </span>
      </div>
      <div className="flex justify-between text-slate-500 text-[11px]">
        <span>Central GST (CGST @ 2.5%)</span>
        <span className="font-mono">₹{cgstAmount}</span>
      </div>
      <div className="flex justify-between text-slate-500 text-[11px]">
        <span>State GST (SGST @ 2.5%)</span>
        <span className="font-mono">₹{sgstAmount}</span>
      </div>
      {packagingFee > 0 && (
        <div className="flex justify-between text-slate-500 text-[11px]">
          <span>Packaging & Delivery Fee</span>
          <span className="font-mono">₹{packagingFee}</span>
        </div>
      )}
      <Separator className="my-1 border-stone-200" />
      <div className="flex justify-between items-center font-black text-sm text-slate-900 pt-0.5">
        <div>
          <span className="block">Grand Total Billed</span>
          <span className="text-[10px] text-slate-400 font-normal">
            Inclusive of all taxes
          </span>
        </div>
        <div className="text-right">
          <span className="text-xl text-orange-600 font-mono">
            ₹{totalAmount}
          </span>
          <Badge
            variant="outline"
            className="ml-2 bg-emerald-50 text-emerald-700 border-emerald-200 text-[10px] font-bold"
          >
            {paymentStatus}
          </Badge>
        </div>
      </div>
    </Card>
  );
}
