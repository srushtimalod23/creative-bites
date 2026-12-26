import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

export default function OrderReceiptModal({ order, onClose }) {
  return (
    <Dialog open={Boolean(order)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        {order && (
          <div>
            <DialogHeader>
              <div className="flex items-center justify-between">
                <Badge className="border-none bg-orange-50 text-orange-600 font-mono font-bold hover:bg-orange-50">
                  {order.id}
                </Badge>
                <span className="text-xs text-slate-400">
                  {order.date} • {order.time}
                </span>
              </div>
              <DialogTitle className="mt-2 text-xl font-black text-slate-900">
                Order Invoice & Receipt
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500">
                Delivered to {order.deliveryAddress}
              </DialogDescription>
            </DialogHeader>

            <div className="mt-4 space-y-3">
              <div className="divide-y divide-stone-100 rounded-xl border border-stone-200 bg-stone-50/50 p-3">
                {order.items.map((item, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between py-2 text-xs"
                  >
                    <div>
                      <p className="font-bold text-slate-900">{item.name}</p>
                      <p className="text-[11px] text-slate-500">
                        Qty: {item.quantity}
                      </p>
                    </div>
                    <span className="font-bold text-slate-800">
                      ₹{item.price * item.quantity}
                    </span>
                  </div>
                ))}
              </div>

              <div className="space-y-1.5 pt-2 text-xs text-slate-600">
                <div className="flex justify-between">
                  <span>Items Subtotal</span>
                  <span className="font-semibold text-slate-900">
                    ₹{order.subtotal ?? order.total}
                  </span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery Partner Fee</span>
                  <span className="font-semibold text-slate-900">
                    ₹{order.deliveryFee ?? 0}
                  </span>
                </div>
                {Number(order.packagingCharge) > 0 && (
                  <div className="flex justify-between">
                    <span>Packaging Charge</span>
                    <span className="font-semibold text-slate-900">
                      ₹{order.packagingCharge}
                    </span>
                  </div>
                )}
                {Number(order.taxAmount) > 0 && (
                  <div className="flex justify-between">
                    <span>Taxes (GST)</span>
                    <span className="font-semibold text-slate-900">
                      ₹{order.taxAmount}
                    </span>
                  </div>
                )}
                {Number(order.discountAmount) > 0 && (
                  <div className="flex justify-between text-emerald-600">
                    <span>
                      Coupon Discount{order.couponCode ? ` (${order.couponCode})` : ""}
                    </span>
                    <span className="font-bold">-₹{order.discountAmount}</span>
                  </div>
                )}
                <Separator className="my-2 bg-stone-200" />
                <div className="flex justify-between text-sm font-black text-slate-900">
                  <span>Total Amount</span>
                  <span className="text-base text-orange-600">
                    ₹{order.total}
                  </span>
                </div>
              </div>

              <div className="mt-4 rounded-xl bg-orange-50/70 p-3 text-[11px] font-medium text-orange-800">
                Paid via{" "}
                <strong className="font-bold">{order.paymentMethod}</strong>.
                Thank you for ordering with CraveBite!
              </div>
            </div>

            <DialogFooter className="mt-5">
              <Button
                type="button"
                variant="outline"
                onClick={onClose}
                className="w-full h-9 rounded-xl border-stone-200 text-xs font-bold text-slate-700"
              >
                Close Receipt
              </Button>
            </DialogFooter>
          </div>
        )}
      </DialogContent>
    </Dialog>
  );
}
