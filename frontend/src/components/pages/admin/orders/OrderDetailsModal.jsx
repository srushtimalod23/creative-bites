import { useState } from "react";
import {
  Clock,
  Receipt,
  Printer,
  XCircle,
  ArrowRight,
  CheckCheck,
  RotateCcw,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

import {
  getStatusConfig,
  OrderTypeBadge,
} from "./orderDetails/orderStatusHelpers";
import OrderStatusStepper from "./orderDetails/OrderStatusStepper";
import OrderCustomerDossier from "./orderDetails/OrderCustomerDossier";
import OrderItemizedBreakdown from "./orderDetails/OrderItemizedBreakdown";
import OrderBillingSummary from "./orderDetails/OrderBillingSummary";
import OrderKitchenNotes from "./orderDetails/OrderKitchenNotes";
import CancelOrderDialog from "./orderDetails/CancelOrderDialog";

export default function OrderDetailsModal({
  order,
  isOpen,
  onClose,
  onUpdateStatus,
  onCancelOrder,
  onPrintKOT,
  onPrintReceipt,
}) {
  const [cancelConfirmOpen, setCancelConfirmOpen] = useState(false);

  if (!order) return null;

  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  const itemsSubtotal =
    order.subtotal ??
    (order.items?.reduce((sum, i) => sum + i.price * i.quantity, 0) ||
      order.totalAmount);
  const gstAmount = order.taxAmount ?? Math.round(itemsSubtotal * 0.05);
  const cgstAmount = Math.round(gstAmount / 2);
  const sgstAmount = gstAmount - cgstAmount;
  const packagingFee =
    (order.packagingCharge ?? 0) + (order.deliveryFee ?? 0) ||
    (order.orderType === "Delivery" ? 25 : 0);

  const readyItemsCount = order.items?.filter((i) => i.isReady).length || 0;
  const totalDishesCount = order.items?.length || 0;

  return (
    <>
      <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
        <DialogContent className="sm:max-w-2xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
          {/* Fixed Header */}
          <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-stone-200/80 shrink-0 bg-white pr-12 sm:pr-14">
            <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <DialogTitle className="font-mono text-xl font-black text-slate-900 tracking-tight">
                    #{order.id}
                  </DialogTitle>
                  <OrderTypeBadge
                    orderType={order.orderType}
                    tableNumber={order.tableNumber}
                  />
                  <Badge
                    variant="outline"
                    className={`gap-1 text-xs py-0.5 ${statusConfig.badgeClass}`}
                  >
                    <StatusIcon className="size-3.5" />
                    <span>{statusConfig.label}</span>
                  </Badge>
                </div>
                <DialogDescription className="text-xs text-slate-500 mt-1 flex flex-wrap items-center gap-2">
                  <span className="flex items-center gap-1">
                    <Clock className="size-3.5 text-slate-400" />
                    Placed at {order.placedAt} ({order.timestamp})
                  </span>
                  <span>•</span>
                  <span className="font-semibold text-slate-700">
                    Payment: {order.paymentStatus}
                  </span>
                </DialogDescription>
              </div>

              {/* Action Buttons: Print Bill & Print KOT */}
              <div className="flex items-center gap-2 self-start sm:self-auto">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onPrintReceipt(order)}
                  className="h-8 gap-1.5 rounded-xl border-stone-200 px-2.5 text-xs font-bold text-slate-700 hover:bg-stone-100 cursor-pointer"
                  title="Print Customer Tax Invoice"
                >
                  <Receipt className="size-3.5 text-orange-600" />
                  <span>Print Bill</span>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onPrintKOT(order)}
                  className="h-8 gap-1.5 rounded-xl border-stone-200 px-2.5 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 cursor-pointer"
                  title="Print Kitchen Ticket"
                >
                  <Printer className="size-3.5" />
                  <span>KOT</span>
                </Button>
              </div>
            </div>
          </DialogHeader>

          {/* Scrollable Modal Body organized into clean sections */}
          <div
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-4 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Section 1: Order Lifecycle Status Stepper */}
            <OrderStatusStepper order={order} statusConfig={statusConfig} />

            {/* Section 2: Customer & Fulfillment Information Dossier */}
            <OrderCustomerDossier order={order} />

            {/* Section 3: Itemized Commercial Breakdown Table */}
            <OrderItemizedBreakdown items={order.items} />

            {/* Section 4: Financial & Tax Breakdown Card */}
            <OrderBillingSummary
              itemsSubtotal={itemsSubtotal}
              cgstAmount={cgstAmount}
              sgstAmount={sgstAmount}
              packagingFee={packagingFee}
              totalAmount={order.totalAmount}
              paymentStatus={order.paymentStatus}
            />

            {/* Section 5: Kitchen Prep Status & Chef Instructions */}
            <OrderKitchenNotes
              readyItemsCount={readyItemsCount}
              totalDishesCount={totalDishesCount}
              instructions={order.instructions}
              orderType={order.orderType}
            />
          </div>

          {/* Fixed Footer: Manager Action Buttons */}
          <DialogFooter className="p-4 sm:px-6 sm:py-3.5 border-t border-stone-200 bg-stone-50/80 shrink-0 m-0 flex flex-col sm:flex-row items-center justify-between gap-2 rounded-b-xl">
            {order.status !== "CANCELLED" && order.status !== "COMPLETED" && (
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCancelConfirmOpen(true)}
                className="rounded-xl border-rose-200 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:border-rose-300 cursor-pointer"
              >
                <XCircle className="size-3.5" />
                <span>Void / Cancel Order</span>
              </Button>
            )}

            <div className="flex items-center gap-2 sm:ml-auto">
              <Button
                type="button"
                variant="ghost"
                size="sm"
                onClick={onClose}
                className="text-xs font-semibold text-slate-500 hover:text-slate-800 cursor-pointer"
              >
                Close
              </Button>

              {/* Status Advancement / Rollback Action Buttons */}
              {order.status === "PREPARING" && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onUpdateStatus(order.id, "READY")}
                  className="gap-1.5 rounded-xl bg-orange-500 text-xs font-bold text-white hover:bg-orange-600 shadow-xs cursor-pointer"
                >
                  <span>Mark Ready to Serve</span>
                  <ArrowRight className="size-3.5" />
                </Button>
              )}

              {order.status === "READY" && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() =>
                    onUpdateStatus(
                      order.id,
                      order.orderType === "Delivery"
                        ? "OUT_FOR_DELIVERY"
                        : "COMPLETED"
                    )
                  }
                  className="gap-1.5 rounded-xl bg-blue-600 text-xs font-bold text-white hover:bg-blue-700 shadow-xs cursor-pointer"
                >
                  <span>
                    {order.orderType === "Delivery"
                      ? "Dispatch for Delivery"
                      : "Mark as Served & Completed"}
                  </span>
                  <ArrowRight className="size-3.5" />
                </Button>
              )}

              {order.status === "OUT_FOR_DELIVERY" && (
                <Button
                  type="button"
                  size="sm"
                  onClick={() => onUpdateStatus(order.id, "COMPLETED")}
                  className="gap-1.5 rounded-xl bg-emerald-600 text-xs font-bold text-white hover:bg-emerald-700 shadow-xs cursor-pointer"
                >
                  <span>Mark as Delivered & Done</span>
                  <CheckCheck className="size-3.5" />
                </Button>
              )}

              {order.status === "COMPLETED" && (
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => onUpdateStatus(order.id, "READY")}
                  className="gap-1.5 rounded-xl border-stone-200 text-xs font-semibold text-slate-600 hover:bg-stone-50"
                >
                  <RotateCcw className="size-3.5" />
                  <span>Reopen Order</span>
                </Button>
              )}
            </div>
          </DialogFooter>
        </DialogContent>
      </Dialog>

      {/* Cancel Order Confirmation Modal */}
      <CancelOrderDialog
        isOpen={cancelConfirmOpen}
        onOpenChange={setCancelConfirmOpen}
        orderId={order.id}
        onConfirmCancel={onCancelOrder}
      />
    </>
  );
}
