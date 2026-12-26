import { useState } from "react";
import {
  Plus,
  ShoppingBag,
  CheckCircle2,
  UtensilsCrossed,
  MapPin,
  CreditCard,
  RotateCcw,
  RefreshCw,
  XCircle,
  Clock,
  Flame,
  PackageCheck,
  Truck,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

const TRACKING_STEPS = [
  { key: "PENDING", label: "Order Placed", icon: Clock },
  { key: "PREPARING", label: "Preparing", icon: Flame },
  { key: "READY", label: "Ready", icon: PackageCheck },
  { key: "OUT_FOR_DELIVERY", label: "On the Way", icon: Truck },
  { key: "COMPLETED", label: "Delivered", icon: CheckCircle2 },
];

const STATUS_TO_STEP_INDEX = {
  PENDING: 0,
  PREPARING: 1,
  READY: 2,
  OUT_FOR_DELIVERY: 3,
  COMPLETED: 4,
};

const QUICK_CANCEL_REASONS = [
  "Ordered by mistake",
  "Taking longer than expected",
  "Need to change items or address",
];

function OrderLiveTracker({ order }) {
  const rawStatus = order.rawStatus || "COMPLETED";

  if (rawStatus === "CANCELLED") {
    return (
      <div className="mb-3.5 flex items-center gap-2.5 rounded-xl border border-rose-200 bg-rose-50/70 px-3.5 py-2.5 text-xs text-rose-700">
        <XCircle size={15} className="shrink-0 text-rose-600" />
        <div>
          <span className="font-bold">Order Cancelled</span>
          {order.cancelReason && (
            <span className="ml-1.5 text-rose-600">
              · {order.cancelReason}
            </span>
          )}
        </div>
      </div>
    );
  }

  const activeIdx = STATUS_TO_STEP_INDEX[rawStatus] ?? 4;
  const isCompleted = rawStatus === "COMPLETED";

  return (
    <div className="mb-3.5 rounded-xl border border-orange-100 bg-orange-50/40 p-3.5">
      <div className="mb-3 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <span
            className={`h-2 w-2 rounded-full ${
              isCompleted ? "bg-emerald-500" : "bg-orange-500 animate-ping"
            }`}
          />
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-slate-700">
            {isCompleted ? "Order Completed" : "Live Order Tracking"}
          </span>
        </div>
        <span className="text-[11px] font-bold text-orange-600">
          {order.status}
        </span>
      </div>

      <div className="grid grid-cols-5 gap-1.5">
        {TRACKING_STEPS.map((step, idx) => {
          const Icon = step.icon;
          const isDone = idx <= activeIdx;
          const isCurrent = idx === activeIdx && !isCompleted;

          return (
            <div key={step.key} className="flex flex-col items-center text-center">
              <div
                className={`flex h-8 w-8 items-center justify-center rounded-full border text-xs transition-all ${
                  isCurrent
                    ? "border-orange-500 bg-orange-500 text-white shadow-md shadow-orange-500/25 ring-4 ring-orange-100"
                    : isDone
                      ? "border-emerald-500 bg-emerald-500 text-white"
                      : "border-stone-200 bg-white text-slate-400"
                }`}
              >
                <Icon size={14} />
              </div>
              <span
                className={`mt-1.5 text-[10px] leading-tight ${
                  isCurrent
                    ? "font-black text-orange-600"
                    : isDone
                      ? "font-bold text-slate-700"
                      : "font-medium text-slate-400"
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
}

export default function OrdersSection({
  orders,
  onNavigateHome,
  onReorder,
  onViewReceipt,
  onCancelOrder,
  onRefreshOrders,
  refreshingOrders = false,
}) {
  const [cancelModalOrder, setCancelModalOrder] = useState(null);
  const [cancelReason, setCancelReason] = useState("");
  const [cancelling, setCancelling] = useState(false);
  const [cancelError, setCancelError] = useState("");

  const handleOpenCancel = (order) => {
    setCancelModalOrder(order);
    setCancelReason("");
    setCancelError("");
  };

  const handleConfirmCancel = async (e) => {
    e.preventDefault();
    if (!cancelModalOrder || !onCancelOrder || cancelling) return;
    setCancelError("");
    setCancelling(true);
    try {
      await onCancelOrder(
        cancelModalOrder._id || cancelModalOrder.id,
        cancelReason.trim() || "Cancelled by customer",
      );
      setCancelModalOrder(null);
    } catch (err) {
      setCancelError(err.message || "Unable to cancel this order.");
    } finally {
      setCancelling(false);
    }
  };

  return (
    <div className="space-y-3.5">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
            Order History & Live Tracking
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Track real-time kitchen prep, delivery progress, and manage active orders.
          </p>
        </div>

        <div className="flex items-center gap-2">
          {onRefreshOrders && (
            <Button
              type="button"
              variant="outline"
              onClick={onRefreshOrders}
              disabled={refreshingOrders}
              className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border-stone-200 px-3 text-xs font-bold text-slate-700 hover:bg-stone-50"
            >
              <RefreshCw
                size={13}
                className={refreshingOrders ? "animate-spin" : ""}
              />
              <span>{refreshingOrders ? "Refreshing..." : "Refresh"}</span>
            </Button>
          )}

          <Button
            type="button"
            onClick={onNavigateHome}
            className="flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-xl bg-orange-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            <Plus size={14} />
            <span>Order New Food</span>
          </Button>
        </div>
      </div>

      {orders.length === 0 ? (
        <Card className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
            <ShoppingBag size={28} />
          </div>
          <h3 className="mt-4 text-lg font-bold text-slate-900">
            No orders yet
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            When you place an order, it will appear right here.
          </p>
          <Button
            type="button"
            onClick={onNavigateHome}
            className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-5 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            <span>Explore Menu</span>
          </Button>
        </Card>
      ) : (
        <div className="space-y-3">
          {orders.map((order) => {
            const canCancel =
              onCancelOrder &&
              (order.rawStatus === "PENDING" ||
                order.rawStatus === "PREPARING");

            return (
              <Card
                key={order.id}
                className="overflow-hidden rounded-2xl border border-stone-200/90 bg-white shadow-sm transition hover:shadow-md"
              >
                {/* Order Header */}
                <div className="flex flex-wrap items-center justify-between gap-3 border-b border-stone-100 bg-stone-50/60 px-4 py-2.5 sm:px-5">
                  <div className="flex flex-wrap items-center gap-3">
                    <span className="font-mono text-sm font-black text-slate-900">
                      #{order.id}
                    </span>
                    <span className="text-xs text-slate-400">•</span>
                    <span className="text-xs font-semibold text-slate-500">
                      {order.date} at {order.time}
                    </span>
                  </div>

                  <Badge
                    className={`rounded-full border px-3 py-1 text-[11px] font-bold shadow-none ${
                      order.statusColor ||
                      "text-emerald-700 bg-emerald-50 border-emerald-200"
                    }`}
                  >
                    <CheckCircle2 size={13} className="mr-1" />
                    <span>{order.status}</span>
                  </Badge>
                </div>

                {/* Order Content */}
                <CardContent className="p-4 sm:p-4.5">
                  {/* Live Status Stepper */}
                  <OrderLiveTracker order={order} />

                  <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                    {order.items.map((item, idx) => (
                      <div
                        key={idx}
                        className="flex items-center gap-3 rounded-xl border border-stone-100 bg-stone-50/50 p-2.5"
                      >
                        {item.image ? (
                          <img
                            src={item.image}
                            alt={item.name}
                            onError={(e) => {
                              e.currentTarget.onerror = null;
                              e.currentTarget.src =
                                "https://images.unsplash.com/photo-1573080496219-bb080dd4f877?auto=format&fit=crop&w=800&q=80";
                            }}
                            className="h-12 w-12 shrink-0 rounded-lg object-cover"
                          />
                        ) : (
                          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-lg bg-orange-100 text-orange-500">
                            <UtensilsCrossed size={18} />
                          </div>
                        )}
                        <div className="min-w-0">
                          <p className="truncate text-xs font-bold text-slate-900">
                            {item.name}
                          </p>
                          <p className="text-[11px] font-semibold text-slate-500">
                            Qty: {item.quantity} × ₹{item.price}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>

                  <Separator className="my-3 bg-stone-100" />

                  {/* Order Footer Details & Actions */}
                  <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                    <div className="flex flex-wrap items-center gap-x-5 gap-y-1 text-xs text-slate-500">
                      {order.deliveryAddress && (
                        <span className="flex items-center gap-1.5">
                          <MapPin size={13} className="text-orange-500" />
                          <span className="font-medium text-slate-700">
                            {order.deliveryAddress}
                          </span>
                        </span>
                      )}
                      <span className="flex items-center gap-1.5">
                        <CreditCard size={13} className="text-slate-400" />
                        <span>{order.paymentMethod}</span>
                      </span>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
                      <div className="text-right mr-1">
                        <span className="text-[10px] uppercase font-bold text-slate-400">
                          Total Paid
                        </span>
                        <p className="text-base font-black text-slate-900">
                          ₹{order.total}
                        </p>
                      </div>

                      {canCancel && (
                        <Button
                          type="button"
                          variant="outline"
                          onClick={() => handleOpenCancel(order)}
                          className="flex h-9 cursor-pointer items-center gap-1 rounded-xl border-rose-200 text-xs font-bold text-rose-600 hover:bg-rose-50 hover:text-rose-700"
                        >
                          <XCircle size={13} />
                          <span>Cancel Order</span>
                        </Button>
                      )}

                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => onViewReceipt(order)}
                        className="flex h-9 cursor-pointer items-center gap-1 rounded-xl border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-50"
                      >
                        <span>View Receipt</span>
                      </Button>

                      <Button
                        type="button"
                        onClick={() => onReorder(order)}
                        className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-bold text-white shadow-sm hover:bg-orange-600"
                      >
                        <RotateCcw size={13} />
                        <span>Reorder</span>
                      </Button>
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      )}

      {/* Cancel Order Confirmation Dialog */}
      <Dialog
        open={Boolean(cancelModalOrder)}
        onOpenChange={(open) => !open && setCancelModalOrder(null)}
      >
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-black text-slate-900">
              Cancel Order #{cancelModalOrder?.id}?
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Orders can be cancelled before the kitchen marks them ready. Any online payment will be marked for refund.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleConfirmCancel} className="space-y-3 pt-1">
            <div className="flex flex-wrap gap-1.5">
              {QUICK_CANCEL_REASONS.map((preset) => (
                <button
                  key={preset}
                  type="button"
                  onClick={() => setCancelReason(preset)}
                  className={`cursor-pointer rounded-lg border px-2.5 py-1 text-[11px] font-semibold transition ${
                    cancelReason === preset
                      ? "border-rose-300 bg-rose-50 text-rose-700"
                      : "border-stone-200 bg-stone-50 text-slate-600 hover:bg-stone-100"
                  }`}
                >
                  {preset}
                </button>
              ))}
            </div>

            <Input
              type="text"
              placeholder="Optional reason for cancellation..."
              value={cancelReason}
              onChange={(e) => setCancelReason(e.target.value)}
              className="text-xs"
            />

            {cancelError && (
              <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-600">
                {cancelError}
              </p>
            )}

            <DialogFooter className="pt-2 flex gap-2">
              <Button
                type="button"
                variant="outline"
                onClick={() => setCancelModalOrder(null)}
                className="text-xs"
              >
                Keep Order
              </Button>
              <Button
                type="submit"
                variant="destructive"
                disabled={cancelling}
                className="bg-rose-600 text-xs font-bold text-white hover:bg-rose-700 cursor-pointer"
              >
                {cancelling ? "Cancelling..." : "Confirm Cancel"}
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </div>
  );
}
