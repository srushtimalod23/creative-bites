import {
  Flame,
  CheckCircle2,
  Truck,
  CheckCheck,
  Clock,
  UtensilsCrossed,
  ShoppingBag,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";

/**
 * Filter tabs displayed on the live orders queue
 */
export const FILTER_TABS = [
  { id: "ALL", label: "All Orders", icon: null },
  { id: "PREPARING", label: "Cooking", icon: Flame },
  { id: "READY", label: "Ready", icon: CheckCircle2 },
  { id: "OUT_FOR_DELIVERY", label: "Transit", icon: Truck },
  { id: "COMPLETED", label: "Done", icon: CheckCheck },
];

/**
 * Kitchen order progression pipeline steps
 */
export const getPipelineSteps = (status) => [
  { id: "RECEIVED", label: "1. Received", done: true, current: status === "RECEIVED" },
  {
    id: "PREPARING",
    label: "2. Cooking",
    done:
      status === "PREPARING" ||
      status === "READY" ||
      status === "OUT_FOR_DELIVERY" ||
      status === "COMPLETED",
    current: status === "PREPARING",
  },
  {
    id: "READY",
    label: "3. Ready",
    done:
      status === "READY" ||
      status === "OUT_FOR_DELIVERY" ||
      status === "COMPLETED",
    current: status === "READY",
  },
  {
    id: "COMPLETED",
    label: "4. Served/Done",
    done: status === "COMPLETED",
    current: status === "COMPLETED" || status === "OUT_FOR_DELIVERY",
  },
];

/**
 * Visual styling and metadata for order status
 */
export const getStatusConfig = (status) => {
  switch (status) {
    case "PREPARING":
      return {
        label: "In Kitchen",
        icon: Flame,
        badgeClass: "bg-amber-50 text-amber-700 border-amber-200/80 font-bold",
        borderAccent: "border-l-amber-500",
        step: 2,
      };
    case "READY":
      return {
        label: "Ready to Serve",
        icon: CheckCircle2,
        badgeClass: "bg-blue-50 text-blue-700 border-blue-200/80 font-bold",
        borderAccent: "border-l-blue-500",
        step: 3,
      };
    case "OUT_FOR_DELIVERY":
      return {
        label: "In Transit",
        icon: Truck,
        badgeClass: "bg-purple-50 text-purple-700 border-purple-200/80 font-bold",
        borderAccent: "border-l-purple-500",
        step: 4,
      };
    case "COMPLETED":
      return {
        label: "Completed",
        icon: CheckCheck,
        badgeClass: "bg-emerald-50 text-emerald-700 border-emerald-200/80 font-bold",
        borderAccent: "border-l-emerald-500",
        step: 5,
      };
    default:
      return {
        label: status,
        icon: Clock,
        badgeClass: "bg-stone-100 text-slate-700 border-stone-200",
        borderAccent: "border-l-slate-400",
        step: 1,
      };
  }
};

/**
 * Returns a styled Badge component for the order type
 */
export const getOrderTypeBadge = (order) => {
  if (!order) return null;
  if (order.orderType === "Dine-in") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 border-orange-200/70 bg-orange-50/60 font-semibold text-orange-700 text-xs py-0.5"
      >
        <UtensilsCrossed className="size-3 text-orange-500 shrink-0" />
        <span>Dine-in {order.tableNumber ? `• ${order.tableNumber}` : ""}</span>
      </Badge>
    );
  }
  if (order.orderType === "Delivery") {
    return (
      <Badge
        variant="outline"
        className="gap-1.5 border-blue-200/70 bg-blue-50/60 font-semibold text-blue-700 text-xs py-0.5"
      >
        <Truck className="size-3 text-blue-500 shrink-0" />
        <span>Delivery</span>
      </Badge>
    );
  }
  return (
    <Badge
      variant="outline"
      className="gap-1.5 border-purple-200/70 bg-purple-50/60 font-semibold text-purple-700 text-xs py-0.5"
    >
      <ShoppingBag className="size-3 text-purple-500 shrink-0" />
      <span>Takeaway</span>
    </Badge>
  );
};

/**
 * Routes dish names to appropriate kitchen prep stations
 */
export const getStationForDish = (dishName = "") => {
  const lower = dishName.toLowerCase();
  if (
    lower.includes("pizza") ||
    lower.includes("sourdough") ||
    lower.includes("bread")
  ) {
    return "Woodfire Pizza Oven";
  }
  if (
    lower.includes("pasta") ||
    lower.includes("alfredo") ||
    lower.includes("fettuccine") ||
    lower.includes("pesto")
  ) {
    return "Pasta & Sauté Range";
  }
  if (
    lower.includes("burger") ||
    lower.includes("nachos") ||
    lower.includes("calamari") ||
    lower.includes("fries")
  ) {
    return "Grill & Fryer Station";
  }
  if (
    lower.includes("mojito") ||
    lower.includes("tea") ||
    lower.includes("drink") ||
    lower.includes("beverage")
  ) {
    return "Beverage & Mocktail Bar";
  }
  if (
    lower.includes("tiramisu") ||
    lower.includes("cheesecake") ||
    lower.includes("dolce") ||
    lower.includes("dessert")
  ) {
    return "Dessert Pantry";
  }
  return "Main Kitchen Line";
};

/**
 * Computes next stage in kitchen progression
 */
export const getNextStatus = (currentStatus) => {
  if (currentStatus === "PREPARING") return "READY";
  if (currentStatus === "READY") return "OUT_FOR_DELIVERY";
  if (currentStatus === "OUT_FOR_DELIVERY") return "COMPLETED";
  return "PREPARING";
};

/**
 * Action label for advancing status in card or modal
 */
export const getStatusActionLabel = (status, orderType, isModal = false) => {
  if (status === "PREPARING") return isModal ? "Mark as Ready" : "Mark Ready";
  if (status === "READY") {
    if (isModal) return "Dispatch / Serve";
    return orderType === "Delivery" ? "Dispatch" : "Serve Table";
  }
  if (status === "OUT_FOR_DELIVERY") return isModal ? "Mark Complete" : "Complete";
  return "Advance";
};
