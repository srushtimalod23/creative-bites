import {
  Flame,
  CheckCircle2,
  Truck,
  CheckCheck,
  XCircle,
  Clock,
  UtensilsCrossed,
  ShoppingBag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

export const getStatusConfig = (status) => {
  switch (status) {
    case "PREPARING":
      return {
        label: "In Kitchen (Cooking)",
        icon: Flame,
        badgeClass: "bg-amber-50 text-amber-700 border-amber-200/80 font-bold",
        step: 2,
      };
    case "READY":
      return {
        label: "Ready to Serve / Dispatch",
        icon: CheckCircle2,
        badgeClass: "bg-blue-50 text-blue-700 border-blue-200/80 font-bold",
        step: 3,
      };
    case "OUT_FOR_DELIVERY":
      return {
        label: "Out for Delivery",
        icon: Truck,
        badgeClass: "bg-purple-50 text-purple-700 border-purple-200/80 font-bold",
        step: 4,
      };
    case "COMPLETED":
      return {
        label: "Delivered / Completed",
        icon: CheckCheck,
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80 font-bold",
        step: 5,
      };
    case "CANCELLED":
      return {
        label: "Cancelled / Void",
        icon: XCircle,
        badgeClass: "bg-rose-50 text-rose-700 border-rose-200/80 font-bold",
        step: 0,
      };
    default:
      return {
        label: status || "Received",
        icon: Clock,
        badgeClass: "bg-stone-100 text-slate-700 border-stone-200",
        step: 1,
      };
  }
};

export function OrderTypeBadge({ orderType, tableNumber }) {
  if (orderType === "Dine-in") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 border-orange-200 bg-orange-50 font-bold text-orange-700 text-xs py-0.5"
      >
        <UtensilsCrossed className="size-3 text-orange-500 shrink-0" />
        <span>Dine-in {tableNumber ? `• ${tableNumber}` : ""}</span>
      </Badge>
    );
  }
  if (orderType === "Delivery") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 border-blue-200 bg-blue-50 font-bold text-blue-700 text-xs py-0.5"
      >
        <Truck className="size-3 text-blue-500 shrink-0" />
        <span>Home Delivery</span>
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="gap-1.5 border-purple-200 bg-purple-50 font-bold text-purple-700 text-xs py-0.5"
    >
      <ShoppingBag className="size-3 text-purple-500 shrink-0" />
      <span>Store Takeaway</span>
    </Badge>
  );
}
