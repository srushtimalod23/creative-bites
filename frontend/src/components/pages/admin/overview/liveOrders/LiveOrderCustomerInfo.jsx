import { User, Phone, Clock } from "lucide-react";

export default function LiveOrderCustomerInfo({ order }) {
  if (!order) return null;

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      {/* Customer Information */}
      <div className="rounded-xl border border-stone-200 p-3 bg-white space-y-1">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
          Customer Information
        </span>
        <p className="font-bold text-slate-900 text-sm flex items-center gap-1.5">
          <User className="size-3.5 text-slate-400" />
          {order.customerName}
        </p>
        <p className="text-slate-500 flex items-center gap-1.5">
          <Phone className="size-3 text-slate-400" />
          <a
            href={`tel:${order.customerPhone}`}
            className="hover:text-orange-600 hover:underline"
          >
            {order.customerPhone}
          </a>
        </p>
      </div>

      {/* Fulfillment & Destination */}
      <div className="rounded-xl border border-stone-200 p-3 bg-white space-y-1">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
          Fulfillment & Destination
        </span>
        <p className="font-bold text-slate-900 text-sm">
          {order.orderType === "Dine-in"
            ? `Dining Table: ${order.tableNumber || "T-01"}`
            : order.orderType === "Delivery"
            ? "Home Delivery"
            : "Store Pickup Takeaway"}
        </p>
        {order.deliveryAddress && (
          <p className="text-slate-500 text-[11px] line-clamp-2 leading-tight">
            {order.deliveryAddress}
          </p>
        )}
        <div className="flex items-center gap-1.5 text-slate-500 text-[11px] font-medium pt-0.5">
          <Clock className="size-3 text-orange-500 shrink-0" />
          <span>
            Kitchen Elapsed: <strong>{order.timestamp}</strong>
          </span>
        </div>
      </div>
    </div>
  );
}
