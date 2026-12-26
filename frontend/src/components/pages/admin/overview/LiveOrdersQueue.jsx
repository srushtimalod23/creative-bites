import { useState, useMemo } from "react";
import { ShoppingBag, Sparkles } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { adminApiRequest, normalizeAdminOrder } from "@/lib/api";
import { getNextStatus } from "./liveOrders/liveOrderConfig";
import LiveOrdersFilterBar from "./liveOrders/LiveOrdersFilterBar";
import LiveOrderCard from "./liveOrders/LiveOrderCard";
import LiveOrderDetailsModal from "./liveOrders/LiveOrderDetailsModal";

export default function LiveOrdersQueue({
  orders = [],
  setOrders = () => {},
  searchQuery = "",
}) {
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [kotToast, setKotToast] = useState("");

  const triggerToast = (msg) => {
    setKotToast(msg);
    setTimeout(() => setKotToast(""), 3500);
  };

  // Advance order status in MongoDB
  const handleAdvanceStatus = async (orderId, currentStatus) => {
    const nextStatus = getNextStatus(currentStatus);

    try {
      const res = await adminApiRequest(`/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res?.order) {
        const updatedOrder = normalizeAdminOrder(res.order);
        setOrders((prevOrders) =>
          prevOrders.map((o) => (o.id === orderId ? updatedOrder : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder(updatedOrder);
        }
        triggerToast(
          `Order ${updatedOrder.id} moved to ${nextStatus.replace(/_/g, " ")}`
        );
      }
    } catch (err) {
      triggerToast(err.message || "Failed to advance order status");
    }
  };

  // Toggle single item readiness checkbox in kitchen (MongoDB)
  const handleToggleItemReady = async (orderId, itemIndex) => {
    try {
      const res = await adminApiRequest(
        `/orders/${orderId}/items/${itemIndex}/ready`,
        { method: "PATCH" }
      );
      if (res?.order) {
        const updatedOrder = normalizeAdminOrder(res.order);
        setOrders((prevOrders) =>
          prevOrders.map((o) => (o.id === orderId ? updatedOrder : o))
        );
        setSelectedOrder((prev) =>
          prev && prev.id === orderId ? updatedOrder : prev
        );
      }
    } catch (err) {
      triggerToast(err.message || "Failed to update item readiness");
    }
  };

  // Mark all items in an order as ready in MongoDB
  const handleMarkAllItemsReady = async (orderId) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    try {
      let latest = target;
      for (let idx = 0; idx < target.items.length; idx++) {
        if (!target.items[idx].isReady) {
          const res = await adminApiRequest(
            `/orders/${orderId}/items/${idx}/ready`,
            { method: "PATCH" }
          );
          if (res?.order) latest = normalizeAdminOrder(res.order);
        }
      }
      setOrders((prevOrders) =>
        prevOrders.map((o) => (o.id === orderId ? latest : o))
      );
      setSelectedOrder((prev) => (prev && prev.id === orderId ? latest : prev));
      triggerToast("All items marked as cooked and ready!");
    } catch (err) {
      triggerToast(err.message || "Failed to mark all items ready");
    }
  };

  // Reset all items to cooking in MongoDB
  const handleUnmarkAllItems = async (orderId) => {
    const target = orders.find((o) => o.id === orderId);
    if (!target) return;

    try {
      let latest = target;
      for (let idx = 0; idx < target.items.length; idx++) {
        if (target.items[idx].isReady) {
          const res = await adminApiRequest(
            `/orders/${orderId}/items/${idx}/ready`,
            { method: "PATCH" }
          );
          if (res?.order) latest = normalizeAdminOrder(res.order);
        }
      }
      setOrders((prevOrders) =>
        prevOrders.map((o) => (o.id === orderId ? latest : o))
      );
      setSelectedOrder((prev) => (prev && prev.id === orderId ? latest : prev));
      triggerToast("Dishes reset to cooking in progress.");
    } catch (err) {
      triggerToast(err.message || "Failed to reset dishes");
    }
  };

  const handlePrintKOT = (order) => {
    triggerToast(
      `Kitchen Order Ticket (KOT) sent to kitchen printer for ${order.id}`
    );
  };

  // Filter orders by search & tab
  const filteredOrders = useMemo(() => {
    return orders.filter((order) => {
      const matchesFilter =
        statusFilter === "ALL" || order.status === statusFilter;
      const query = searchQuery.toLowerCase().trim();
      const matchesSearch =
        !query ||
        order.id.toLowerCase().includes(query) ||
        order.customerName.toLowerCase().includes(query) ||
        (order.tableNumber && order.tableNumber.toLowerCase().includes(query)) ||
        order.items?.some((i) => i.name.toLowerCase().includes(query));

      return matchesFilter && matchesSearch;
    });
  }, [orders, statusFilter, searchQuery]);

  return (
    <>
      <Card className="border-stone-200/80 bg-white shadow-xs">
        {/* Card Header & Filter Bar */}
        <LiveOrdersFilterBar
          orders={orders}
          statusFilter={statusFilter}
          setStatusFilter={setStatusFilter}
        />

        {/* Orders List Container */}
        <CardContent className="p-4 sm:p-5">
          {kotToast && (
            <div className="mb-4 flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3 py-2.5 text-xs font-semibold text-emerald-800 animate-in fade-in duration-200">
              <Sparkles className="size-4 text-emerald-600 shrink-0" />
              <span>{kotToast}</span>
            </div>
          )}

          {filteredOrders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-14 text-center">
              <div className="flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 mb-3 shadow-xs">
                <ShoppingBag className="size-7" />
              </div>
              <h3 className="text-sm font-bold text-slate-800">
                No Orders in This View
              </h3>
              <p className="mt-1 max-w-sm text-xs text-slate-500">
                {searchQuery
                  ? `No orders matching "${searchQuery}". Try searching by order ID, item name or table number.`
                  : "All orders in this stage have been handled. New live orders will pop up automatically."}
              </p>
            </div>
          ) : (
            <div className="space-y-3.5">
              {filteredOrders.map((order) => (
                <LiveOrderCard
                  key={order.id}
                  order={order}
                  onViewDetails={setSelectedOrder}
                  onAdvanceStatus={handleAdvanceStatus}
                />
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Order Inspection & KOT Details Modal (View Button) */}
      <LiveOrderDetailsModal
        order={selectedOrder}
        onClose={() => setSelectedOrder(null)}
        onAdvanceStatus={handleAdvanceStatus}
        onToggleItemReady={handleToggleItemReady}
        onMarkAllItemsReady={handleMarkAllItemsReady}
        onUnmarkAllItems={handleUnmarkAllItems}
        onPrintKOT={handlePrintKOT}
      />
    </>
  );
}
