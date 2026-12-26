import { Printer, Check, X } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function PrintTicketModal({
  order,
  isOpen,
  onClose,
  type = "KOT", // "KOT" or "BILL"
  restaurantProfile = {},
}) {
  if (!order) return null;

  const itemsSubtotal =
    order.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) ||
    order.totalAmount;
  const gstAmount = Math.round(itemsSubtotal * 0.05);
  const totalItemCount =
    order.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

  const handlePrint = () => {
    window.print();
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-md p-6 bg-stone-100/90">
        <DialogHeader className="pb-2 border-b border-stone-200">
          <div className="flex items-center justify-between">
            <DialogTitle className="text-sm font-bold text-slate-800 flex items-center gap-2">
              <Printer className="size-4 text-orange-500" />
              <span>
                {type === "KOT" ? "Kitchen Order Ticket (KOT)" : "Customer Tax Invoice"}
              </span>
            </DialogTitle>
          </div>
        </DialogHeader>

        {/* Thermal Receipt Simulation Paper */}
        <div className="bg-white p-5 rounded-lg shadow-sm font-mono text-xs text-slate-800 border border-stone-200 max-h-[70vh] overflow-y-auto space-y-3">
          {/* Header */}
          <div className="text-center space-y-1">
            <h3 className="font-black text-sm uppercase tracking-wider">
              {restaurantProfile.name || "THE RUSTIC SPICE BISTRO"}
            </h3>
            <p className="text-[10px] text-slate-500">
              {restaurantProfile.address || "742 Evergreen Avenue, Indiranagar, Bengaluru"}
            </p>
            <p className="text-[10px] text-slate-500">
              GSTIN: {restaurantProfile.gstinNumber || "29AABCU9603R1ZM"}
            </p>
            <div className="border-t border-b border-dashed border-stone-300 py-1 my-2">
              <span className="font-bold text-xs uppercase">
                {type === "KOT" ? "*** KITCHEN ORDER TICKET ***" : "*** FINAL TAX INVOICE ***"}
              </span>
            </div>
          </div>

          {/* Order Details */}
          <div className="text-[11px] space-y-1">
            <div className="flex justify-between">
              <span>ORDER NO:</span>
              <span className="font-black">#{order.id}</span>
            </div>
            <div className="flex justify-between">
              <span>DATE/TIME:</span>
              <span>Today, {order.placedAt}</span>
            </div>
            <div className="flex justify-between">
              <span>ORDER TYPE:</span>
              <span className="font-bold">
                {order.orderType === "Dine-in"
                  ? `DINE-IN (${order.tableNumber || "T-01"})`
                  : order.orderType.toUpperCase()}
              </span>
            </div>
            <div className="flex justify-between">
              <span>CUSTOMER:</span>
              <span className="truncate max-w-37.5">{order.customerName}</span>
            </div>
            {order.deliveryAddress && (
              <div className="text-[10px] text-slate-500 line-clamp-2">
                ADDR: {order.deliveryAddress}
              </div>
            )}
          </div>

          {/* Items Header */}
          <div className="border-t border-b border-dashed border-stone-300 py-1.5 flex justify-between font-bold text-[11px]">
            <span className="w-8">QTY</span>
            <span className="flex-1">ITEM</span>
            <span className="text-right">AMT</span>
          </div>

          {/* Items List */}
          <div className="space-y-1.5 text-[11px]">
            {order.items?.map((item, idx) => (
              <div key={idx} className="flex justify-between items-start">
                <span className="w-8 font-bold">{item.quantity}x</span>
                <span className="flex-1 font-semibold">{item.name}</span>
                <span className="text-right font-bold">
                  ₹{item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          {/* Kitchen Note for KOT */}
          {type === "KOT" && order.instructions && (
            <div className="border-t border-dashed border-stone-300 pt-2 text-[10px] text-amber-900 bg-amber-50 p-2 rounded">
              <strong>SPECIAL INSTRUCTIONS:</strong> {order.instructions}
            </div>
          )}

          {/* Bill Totals */}
          <div className="border-t border-dashed border-stone-300 pt-2 space-y-1 text-[11px]">
            <div className="flex justify-between">
              <span>SUBTOTAL ({totalItemCount} items):</span>
              <span>₹{itemsSubtotal}</span>
            </div>
            <div className="flex justify-between">
              <span>CGST (2.5%) + SGST (2.5%):</span>
              <span>₹{gstAmount}</span>
            </div>
            {order.orderType === "Delivery" && (
              <div className="flex justify-between">
                <span>PACKAGING & DELIVERY:</span>
                <span>₹25</span>
              </div>
            )}
            <div className="border-t border-double border-stone-400 pt-1.5 flex justify-between font-black text-sm">
              <span>TOTAL DUE:</span>
              <span>₹{order.totalAmount}</span>
            </div>
            <div className="flex justify-between text-[10px] text-slate-500 pt-1">
              <span>PAYMENT:</span>
              <span>{order.paymentStatus}</span>
            </div>
          </div>

          {/* Footer */}
          <div className="text-center pt-3 border-t border-dashed border-stone-300 text-[10px] text-slate-400">
            <p>Thank you for choosing {restaurantProfile.name || "The Rustic Spice Bistro"}!</p>
            <p>Have a delicious dining experience.</p>
          </div>
        </div>

        {/* Print Action Buttons */}
        <div className="flex items-center justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={onClose}
            className="text-xs"
          >
            Close
          </Button>
          <Button
            type="button"
            size="sm"
            onClick={handlePrint}
            className="gap-1.5 bg-orange-500 text-white hover:bg-orange-600 text-xs font-bold cursor-pointer"
          >
            <Printer className="size-3.5" />
            <span>Print Now</span>
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
