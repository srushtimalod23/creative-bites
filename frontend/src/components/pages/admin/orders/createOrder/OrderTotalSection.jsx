import { Card, CardContent } from "@/components/ui/card";

export default function OrderTotalSection({
  subtotal = 0,
  deliveryFee = 0,
  packagingCharge = 0,
  taxAmount = 0,
  gstPercentage = 0,
  totalAmount = 0,
}) {
  return (
    <Card className="bg-orange-50/70 border-orange-200 shadow-none">
      <CardContent className="p-3 space-y-1.5">
        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] text-slate-600">
          <span>Subtotal: ₹{subtotal}</span>
          <div className="flex flex-wrap items-center gap-2.5">
            {deliveryFee > 0 && <span>Delivery: ₹{deliveryFee}</span>}
            {packagingCharge > 0 && <span>Packaging: ₹{packagingCharge}</span>}
            {taxAmount > 0 && (
              <span>
                GST ({gstPercentage}%): ₹{taxAmount}
              </span>
            )}
          </div>
        </div>
        <div className="flex items-center justify-between border-t border-orange-200/70 pt-1.5">
          <span className="font-bold text-slate-800 text-xs">Total Bill Amount</span>
          <span className="font-mono text-base font-black text-orange-600">
            ₹{totalAmount}
          </span>
        </div>
      </CardContent>
    </Card>
  );
}
