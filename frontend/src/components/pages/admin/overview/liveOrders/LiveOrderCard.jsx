import {
  Clock,
  User,
  Phone,
  MapPin,
  CreditCard,
  Eye,
  ArrowRight,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  getStatusConfig,
  getOrderTypeBadge,
  getStatusActionLabel,
} from "./liveOrderConfig";

export default function LiveOrderCard({
  order,
  onViewDetails = () => {},
  onAdvanceStatus = () => {},
}) {
  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  return (
    <div
      className={`group relative overflow-hidden rounded-2xl border border-stone-200/90 bg-white p-4 sm:p-4.5 transition-all duration-200 hover:border-orange-200 hover:shadow-md border-l-4 ${statusConfig.borderAccent}`}
    >
      {/* Top Row: Order ID, Type Badge, Status, Elapsed Time */}
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between border-b border-stone-100 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-mono text-sm font-black text-slate-900 tracking-tight">
            #{order.id}
          </span>

          {getOrderTypeBadge(order)}

          <Badge
            variant="outline"
            className={`gap-1 text-xs py-0.5 ${statusConfig.badgeClass}`}
          >
            <StatusIcon className="size-3" />
            <span>{statusConfig.label}</span>
          </Badge>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-500">
          <Clock className="size-3.5 text-slate-400" />
          <span className="font-medium">Placed at {order.placedAt}</span>
          <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[11px] font-bold text-slate-600">
            {order.timestamp}
          </span>
        </div>
      </div>

      {/* Middle Row: Customer Info & Ordered Dishes */}
      <div className="py-3 space-y-2">
        <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-600">
          <span className="inline-flex items-center gap-1 font-bold text-slate-800">
            <User className="size-3.5 text-slate-400" />
            {order.customerName}
          </span>
          <span className="text-slate-300">•</span>
          <span className="inline-flex items-center gap-1 text-slate-500 font-medium">
            <Phone className="size-3.5 text-slate-400" />
            {order.customerPhone}
          </span>
          {order.deliveryAddress && (
            <>
              <span className="text-slate-300">•</span>
              <span className="inline-flex items-center gap-1 text-slate-500 truncate max-w-xs font-medium">
                <MapPin className="size-3.5 text-slate-400 shrink-0" />
                <span className="truncate">{order.deliveryAddress}</span>
              </span>
            </>
          )}
        </div>

        {/* Items Tags - Clean, Easy to Read */}
        <div className="flex flex-wrap gap-2 pt-1">
          {order.items?.map((item, idx) => (
            <div
              key={idx}
              className="inline-flex items-center gap-1.5 rounded-xl border border-stone-200/70 bg-stone-50/70 px-2.5 py-1 text-xs font-semibold text-slate-800 transition hover:bg-stone-100"
            >
              <span className="flex size-4.5 items-center justify-center rounded-md bg-orange-100 font-black text-[11px] text-orange-700">
                {item.quantity}×
              </span>
              <span>{item.name}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Bottom Row: Total Price, Payment Status & Action Buttons */}
      <div className="flex flex-col gap-3 pt-2.5 sm:flex-row sm:items-center sm:justify-between border-t border-stone-100">
        <div className="flex items-center gap-2.5">
          <p className="font-mono text-base font-black text-slate-900">
            ₹{order.totalAmount}
          </p>
          <Badge
            variant="secondary"
            className="gap-1 bg-stone-100 text-slate-600 text-[11px] font-semibold border-none"
          >
            <CreditCard className="size-3 text-slate-400" />
            <span>{order.paymentStatus}</span>
          </Badge>
        </div>

        {/* Action Buttons: View Button & Advance Status */}
        <div className="flex items-center gap-2">
          {/* View Button: Opens full KOT order inspector */}
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onViewDetails(order)}
            className="h-8 gap-1.5 rounded-xl border-stone-200 px-3 text-xs font-bold text-slate-700 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600 transition cursor-pointer"
          >
            <Eye className="size-3.5" />
            <span>View Details</span>
          </Button>

          {/* Advance Status Button */}
          {order.status !== "COMPLETED" ? (
            <Button
              type="button"
              size="sm"
              onClick={() => onAdvanceStatus(order.id, order.status)}
              className="h-8 gap-1.5 rounded-xl bg-orange-500 px-3.5 text-xs font-bold text-white hover:bg-orange-600 shadow-xs cursor-pointer transition active:scale-95"
            >
              <span>{getStatusActionLabel(order.status, order.orderType, false)}</span>
              <ArrowRight className="size-3.5" />
            </Button>
          ) : (
            <Badge
              variant="secondary"
              className="h-8 bg-emerald-50 text-emerald-700 border border-emerald-200/80 px-2.5 text-xs font-bold gap-1"
            >
              <Check className="size-3.5" /> Done
            </Badge>
          )}
        </div>
      </div>
    </div>
  );
}
