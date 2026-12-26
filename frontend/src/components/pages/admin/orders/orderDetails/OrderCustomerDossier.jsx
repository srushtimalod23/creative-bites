import { Phone, MessageCircle, MapPin, CreditCard } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

export default function OrderCustomerDossier({ order }) {
  return (
    <section className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
      {/* Customer Information Card */}
      <Card className="rounded-2xl border-stone-200/80 p-3.5 bg-white space-y-2 shadow-none">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
          Customer Information
        </span>
        <div className="flex items-center gap-2.5">
          <div className="flex size-9 items-center justify-center rounded-xl bg-orange-100 text-orange-600 font-black text-sm shrink-0">
            {order.customerName?.charAt(0) || "C"}
          </div>
          <div>
            <p className="font-bold text-slate-900 text-sm">
              {order.customerName}
            </p>
            <p className="text-slate-500 text-[11px]">
              {order.orderType === "Dine-in"
                ? "Dine-in Guest"
                : "Online Ordering Customer"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2 pt-1">
          <a
            href={`tel:${order.customerPhone}`}
            className="inline-flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1 text-slate-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 font-semibold transition"
          >
            <Phone className="size-3 text-orange-500" />
            <span>{order.customerPhone}</span>
          </a>
          <a
            href={`https://wa.me/${order.customerPhone?.replace(/[^0-9]/g, "")}`}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 rounded-lg border border-emerald-200 bg-emerald-50 px-2 py-1 text-emerald-700 hover:bg-emerald-100 font-semibold transition"
            title="WhatsApp Customer"
          >
            <MessageCircle className="size-3" />
            <span>WhatsApp</span>
          </a>
        </div>
      </Card>

      {/* Fulfillment & Payment Audit Card */}
      <Card className="rounded-2xl border-stone-200/80 p-3.5 bg-white space-y-2 shadow-none">
        <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
          Fulfillment & Payment Audit
        </span>
        <div>
          <p className="font-bold text-slate-900 text-sm">
            {order.orderType === "Dine-in"
              ? `Dine-in Table: ${order.tableNumber || "T-01"}`
              : order.orderType === "Delivery"
              ? "Home Delivery"
              : "Store Counter Pickup"}
          </p>
          {order.deliveryAddress ? (
            <p className="text-slate-500 text-[11px] line-clamp-2 mt-0.5 flex items-start gap-1">
              <MapPin className="size-3 text-slate-400 shrink-0 mt-0.5" />
              <span>{order.deliveryAddress}</span>
            </p>
          ) : (
            <p className="text-slate-400 text-[11px] mt-0.5">
              {order.orderType === "Dine-in"
                ? "In-restaurant table dining service"
                : "Counter takeaway collection"}
            </p>
          )}
        </div>

        <div className="flex items-center justify-between pt-1 border-t border-stone-100">
          <Badge
            variant="secondary"
            className="gap-1 bg-stone-100 text-slate-700 text-[11px] font-semibold border-none"
          >
            <CreditCard className="size-3 text-slate-400" />
            <span>{order.paymentStatus}</span>
          </Badge>
          <div className="text-right">
            <span className="text-[10px] text-slate-400 block font-medium">
              Billed Amount
            </span>
            <span className="font-mono font-black text-sm text-slate-900">
              ₹{order.totalAmount}
            </span>
          </div>
        </div>
      </Card>
    </section>
  );
}
