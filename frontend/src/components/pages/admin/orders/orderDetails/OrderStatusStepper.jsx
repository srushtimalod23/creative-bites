import { AlertTriangle } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function OrderStatusStepper({ order, statusConfig }) {
  if (order.status === "CANCELLED") {
    return (
      <Card className="rounded-2xl border-rose-200 bg-rose-50/70 p-3.5 text-rose-800 shadow-none">
        <div className="flex items-center gap-2 font-bold text-xs">
          <AlertTriangle className="size-4 text-rose-600 shrink-0" />
          <span>Order Cancelled & Voided</span>
        </div>
        <p className="text-xs text-rose-700 mt-1">
          {order.cancelReason ||
            "Order was cancelled by the store manager. Amount refunded."}
        </p>
      </Card>
    );
  }

  const steps = [
    { id: "RECEIVED", label: "1. Placed", done: true },
    {
      id: "PREPARING",
      label: "2. In Kitchen",
      done:
        order.status === "PREPARING" ||
        order.status === "READY" ||
        order.status === "OUT_FOR_DELIVERY" ||
        order.status === "COMPLETED",
      current: order.status === "PREPARING",
    },
    {
      id: "READY",
      label: "3. Ready",
      done:
        order.status === "READY" ||
        order.status === "OUT_FOR_DELIVERY" ||
        order.status === "COMPLETED",
      current: order.status === "READY",
    },
    {
      id: "COMPLETED",
      label:
        order.orderType === "Delivery"
          ? "4. Dispatched/Done"
          : "4. Served/Done",
      done: order.status === "COMPLETED",
      current:
        order.status === "COMPLETED" || order.status === "OUT_FOR_DELIVERY",
    },
  ];

  return (
    <Card className="rounded-2xl border-stone-200 bg-stone-50/70 p-3.5 shadow-none">
      <div className="flex items-center justify-between mb-2">
        <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
          Order Lifecycle Progress
        </p>
        <span className="text-[11px] font-bold text-orange-600">
          Step {statusConfig.step} of 4 • {statusConfig.label}
        </span>
      </div>
      <div className="grid grid-cols-4 gap-1.5 text-center">
        {steps.map((step) => (
          <div
            key={step.id}
            className={`rounded-xl py-2 px-1 text-[11px] font-bold transition-all ${
              step.current
                ? "bg-orange-500 text-white shadow-xs scale-[1.02]"
                : step.done
                ? "bg-emerald-100/90 text-emerald-800"
                : "bg-white text-slate-400 border border-stone-200/80"
            }`}
          >
            {step.label}
          </div>
        ))}
      </div>
    </Card>
  );
}
