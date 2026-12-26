import { useState } from "react";
import { useOutletContext } from "react-router-dom";
import { adminApiRequest, normalizeAdminOrder } from "@/lib/api";
import {
  ShoppingBag,
  Search,
  Filter,
  Clock,
  User,
  Phone,
  MapPin,
  CreditCard,
  Printer,
  Eye,
  CheckCircle2,
  Flame,
  Truck,
  CheckCheck,
  XCircle,
  Plus,
  Download,
  ArrowRight,
  Sparkles,
  LayoutGrid,
  Table as TableIcon,
  UtensilsCrossed,
  DollarSign,
  Receipt,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import OrderDetailsModal from "@/components/pages/admin/orders/OrderDetailsModal";
import PrintTicketModal from "@/components/pages/admin/orders/PrintTicketModal";
import CreateOrderModal from "@/components/pages/admin/orders/CreateOrderModal";

export default function AdminOrders() {
  const {
    restaurantProfile = {},
    restaurantSettings = {},
    orders = [],
    setOrders = () => {},
    searchQuery: globalSearchQuery = "",
  } = useOutletContext();

  const [localSearch, setLocalSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("ALL");
  const [typeFilter, setTypeFilter] = useState("ALL");
  const [sortBy, setSortBy] = useState("NEWEST");
  const [viewMode, setViewMode] = useState("CARDS"); // "CARDS" | "TABLE"

  // Modals state
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [printModalData, setPrintModalData] = useState(null); // { order, type: 'KOT' | 'BILL' }
  const [createOrderModalOpen, setCreateOrderModalOpen] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  // Status progression in MongoDB
  const handleUpdateStatus = async (orderId, nextStatus) => {
    try {
      const res = await adminApiRequest(`/orders/${orderId}/status`, {
        method: "PATCH",
        body: JSON.stringify({ status: nextStatus }),
      });
      if (res?.order) {
        const updatedOrder = normalizeAdminOrder(res.order);
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? updatedOrder : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder(updatedOrder);
        }
        showToast(
          `Order #${updatedOrder.id} moved to ${nextStatus.replace(/_/g, " ")}`
        );
      }
    } catch (err) {
      showToast(err.message || "Failed to update order status");
    }
  };

  // Toggle single item readiness in kitchen (MongoDB)
  const handleToggleItemReady = async (orderId, itemIndex) => {
    try {
      const res = await adminApiRequest(
        `/orders/${orderId}/items/${itemIndex}/ready`,
        { method: "PATCH" }
      );
      if (res?.order) {
        const updatedOrder = normalizeAdminOrder(res.order);
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? updatedOrder : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder(updatedOrder);
        }
      }
    } catch (err) {
      showToast(err.message || "Failed to update item readiness");
    }
  };

  // Cancellation in MongoDB
  const handleCancelOrder = async (orderId, reason) => {
    try {
      const res = await adminApiRequest(`/orders/${orderId}/cancel`, {
        method: "PATCH",
        body: JSON.stringify({ reason: reason || "Cancelled by manager" }),
      });
      if (res?.order) {
        const updatedOrder = normalizeAdminOrder(res.order);
        setOrders((prev) =>
          prev.map((o) => (o.id === orderId ? updatedOrder : o))
        );
        if (selectedOrder && selectedOrder.id === orderId) {
          setSelectedOrder(updatedOrder);
        }
        showToast(`Order #${updatedOrder.id} has been cancelled.`);
      }
    } catch (err) {
      showToast(err.message || "Failed to cancel order");
    }
  };

  // Create manual order in MongoDB (re-throw on error so modal stays open & displays error)
  const handleCreateOrder = async (orderPayload) => {
    const res = await adminApiRequest("/orders/manual", {
      method: "POST",
      body: JSON.stringify(orderPayload),
    });
    if (res?.order) {
      const createdOrder = normalizeAdminOrder(res.order);
      setOrders((prev) => [createdOrder, ...prev]);
      showToast(
        `New Order #${createdOrder.id} saved and sent to live kitchen!`
      );
      return createdOrder;
    }
    throw new Error("Unexpected server response while creating order.");
  };

  // Export orders to CSV
  const handleExportCSV = () => {
    const headers = [
      "Order ID",
      "Customer",
      "Phone",
      "Type",
      "Table/Address",
      "Items",
      "Total Amount",
      "Status",
      "Payment",
      "Placed At",
    ];

    const rows = orders.map((o) => [
      o.id,
      `"${o.customerName}"`,
      `"${o.customerPhone}"`,
      o.orderType,
      `"${o.tableNumber || o.deliveryAddress || "Counter"}"`,
      `"${o.items?.map((i) => `${i.quantity}x ${i.name}`).join(", ")}"`,
      o.totalAmount,
      o.status,
      o.paymentStatus,
      o.placedAt,
    ]);

    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((e) => e.join(","))].join("\n");

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `orders_export_${new Date().toISOString().slice(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    showToast("Orders exported successfully as CSV!");
  };

  // Search query combination (from top navbar or local search input)
  const effectiveQuery = (localSearch || globalSearchQuery).toLowerCase().trim();

  // Filtered orders
  const filteredOrders = orders
    .filter((order) => {
      // Status filter
      if (statusFilter !== "ALL" && order.status !== statusFilter) return false;

      // Type filter
      if (typeFilter !== "ALL" && order.orderType !== typeFilter) return false;

      // Search match
      if (!effectiveQuery) return true;
      const matchId = order.id.toLowerCase().includes(effectiveQuery);
      const matchCust = order.customerName.toLowerCase().includes(effectiveQuery);
      const matchPhone = order.customerPhone.toLowerCase().includes(effectiveQuery);
      const matchTable =
        order.tableNumber && order.tableNumber.toLowerCase().includes(effectiveQuery);
      const matchItem = order.items?.some((i) =>
        i.name.toLowerCase().includes(effectiveQuery)
      );

      return matchId || matchCust || matchPhone || matchTable || matchItem;
    })
    .sort((a, b) => {
      if (sortBy === "HIGHEST") return b.totalAmount - a.totalAmount;
      if (sortBy === "LOWEST") return a.totalAmount - b.totalAmount;
      return 0; // Default order
    });

  // Metric counts (exclude cancelled orders from total revenue)
  const activeRevenueOrders = orders.filter((o) => o.status !== "CANCELLED");
  const totalRevenue = activeRevenueOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);
  const preparingCount = orders.filter((o) => o.status === "PREPARING").length;
  const readyCount = orders.filter((o) => o.status === "READY").length;
  const transitCount = orders.filter((o) => o.status === "OUT_FOR_DELIVERY").length;
  const completedCount = orders.filter((o) => o.status === "COMPLETED").length;

  const getStatusBadge = (status) => {
    switch (status) {
      case "PREPARING":
        return (
          <Badge variant="outline" className="gap-1 bg-amber-50 text-amber-700 border-amber-200 font-bold text-xs py-0.5">
            <Flame className="size-3" />
            <span>Cooking</span>
          </Badge>
        );
      case "READY":
        return (
          <Badge variant="outline" className="gap-1 bg-blue-50 text-blue-700 border-blue-200 font-bold text-xs py-0.5">
            <CheckCircle2 className="size-3" />
            <span>Ready</span>
          </Badge>
        );
      case "OUT_FOR_DELIVERY":
        return (
          <Badge variant="outline" className="gap-1 bg-purple-50 text-purple-700 border-purple-200 font-bold text-xs py-0.5">
            <Truck className="size-3" />
            <span>In Transit</span>
          </Badge>
        );
      case "COMPLETED":
        return (
          <Badge variant="outline" className="gap-1 bg-emerald-50 text-emerald-700 border-emerald-200 font-bold text-xs py-0.5">
            <CheckCheck className="size-3" />
            <span>Completed</span>
          </Badge>
        );
      case "CANCELLED":
        return (
          <Badge variant="outline" className="gap-1 bg-rose-50 text-rose-700 border-rose-200 font-bold text-xs py-0.5">
            <XCircle className="size-3" />
            <span>Cancelled</span>
          </Badge>
        );
      default:
        return <Badge variant="outline">{status}</Badge>;
    }
  };

  const getOrderTypeBadge = (orderType, tableNumber) => {
    if (orderType === "Dine-in") {
      return (
        <span className="inline-flex items-center gap-1 font-semibold text-orange-700 text-xs">
          <UtensilsCrossed className="size-3 text-orange-500" />
          <span>Dine-in {tableNumber ? `• ${tableNumber}` : ""}</span>
        </span>
      );
    }
    if (orderType === "Delivery") {
      return (
        <span className="inline-flex items-center gap-1 font-semibold text-blue-700 text-xs">
          <Truck className="size-3 text-blue-500" />
          <span>Delivery</span>
        </span>
      );
    }
    return (
      <span className="inline-flex items-center gap-1 font-semibold text-purple-700 text-xs">
        <ShoppingBag className="size-3 text-purple-500" />
        <span>Takeaway</span>
      </span>
    );
  };

  return (
    <div className="space-y-6">
      {/* Toast Notification */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 rounded-2xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-xs font-semibold text-emerald-800 shadow-lg animate-in slide-in-from-bottom-5">
          <Sparkles className="size-4 text-emerald-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {/* 1. Page Header with Title & Action Controls */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="flex items-center gap-2">
            <h1 className="text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
              Order Details & Dispatch
            </h1>
            <Badge className="bg-orange-500 text-white font-bold text-xs px-2.5 py-0.5 border-none">
              {orders.length} Total
            </Badge>
          </div>
          <p className="mt-1 text-xs text-slate-500 sm:text-sm">
            Inspect real-time order tickets, manage prep stages, print KOT bills, and track fulfillment.
          </p>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-wrap items-center gap-2 shrink-0">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={handleExportCSV}
            className="gap-1.5 rounded-xl border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-50 cursor-pointer"
          >
            <Download className="size-3.5 text-slate-500" />
            <span>Export CSV</span>
          </Button>

          <Button
            type="button"
            size="sm"
            onClick={() => setCreateOrderModalOpen(true)}
            className="gap-1.5 rounded-xl bg-orange-500 text-xs font-bold text-white hover:bg-orange-600 shadow-xs cursor-pointer"
          >
            <Plus className="size-4" />
            <span>Create Manual Order</span>
          </Button>
        </div>
      </div>

      {/* 2. Key Metrics Summary Grid */}
      <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-5">
        <Card className="border-stone-200/80 bg-white shadow-xs p-3.5">
          <CardContent className="p-0">
            <span className="text-[10px] font-black uppercase text-slate-400 tracking-wider">
              Total Revenue
            </span>
            <p className="mt-1 text-xl font-black text-slate-900 font-mono">
              ₹{totalRevenue.toLocaleString()}
            </p>
            <span className="text-[11px] text-slate-500 font-medium">
              {orders.length} orders placed
            </span>
          </CardContent>
        </Card>

        <Card className="border-stone-200/80 bg-white shadow-xs p-3.5 border-l-4 border-l-amber-500">
          <CardContent className="p-0">
            <span className="text-[10px] font-black uppercase text-amber-700 tracking-wider">
              In Kitchen (Cooking)
            </span>
            <p className="mt-1 text-xl font-black text-amber-600 font-mono">
              {preparingCount}
            </p>
            <span className="text-[11px] text-slate-500 font-medium">
              active tickets
            </span>
          </CardContent>
        </Card>

        <Card className="border-stone-200/80 bg-white shadow-xs p-3.5 border-l-4 border-l-blue-500">
          <CardContent className="p-0">
            <span className="text-[10px] font-black uppercase text-blue-700 tracking-wider">
              Ready to Serve
            </span>
            <p className="mt-1 text-xl font-black text-blue-600 font-mono">
              {readyCount}
            </p>
            <span className="text-[11px] text-slate-500 font-medium">
              waiting for pickup
            </span>
          </CardContent>
        </Card>

        <Card className="border-stone-200/80 bg-white shadow-xs p-3.5 border-l-4 border-l-purple-500">
          <CardContent className="p-0">
            <span className="text-[10px] font-black uppercase text-purple-700 tracking-wider">
              In Transit
            </span>
            <p className="mt-1 text-xl font-black text-purple-600 font-mono">
              {transitCount}
            </p>
            <span className="text-[11px] text-slate-500 font-medium">
              out for delivery
            </span>
          </CardContent>
        </Card>

        <Card className="border-stone-200/80 bg-white shadow-xs p-3.5 border-l-4 border-l-emerald-500 col-span-2 sm:col-span-1">
          <CardContent className="p-0">
            <span className="text-[10px] font-black uppercase text-emerald-700 tracking-wider">
              Completed
            </span>
            <p className="mt-1 text-xl font-black text-emerald-600 font-mono">
              {completedCount}
            </p>
            <span className="text-[11px] text-slate-500 font-medium">
              served & delivered
            </span>
          </CardContent>
        </Card>
      </div>

      {/* 3. Filter Bar: Search, Status Tabs, Type Selector, View Mode */}
      <div className="rounded-2xl border border-stone-200/80 bg-white p-4 shadow-xs space-y-3.5">
        <div className="flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
          {/* Search Box */}
          <div className="relative flex-1 max-w-md">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 size-4 text-slate-400" />
            <Input
              type="text"
              placeholder="Search by order #, customer, table, or dish..."
              value={localSearch}
              onChange={(e) => setLocalSearch(e.target.value)}
              className="pl-9 text-xs bg-stone-50/60 focus:bg-white rounded-xl"
            />
          </div>

          {/* Type Selector, Sort Dropdown & View Mode Switcher */}
          <div className="flex flex-wrap items-center gap-2">
            {/* Order Type */}
            <select
              value={typeFilter}
              onChange={(e) => setTypeFilter(e.target.value)}
              className="h-9 rounded-xl border border-stone-200 bg-stone-50/60 px-3 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
            >
              <option value="ALL">All Order Types</option>
              <option value="Dine-in">Dine-in Tables</option>
              <option value="Delivery">Home Delivery</option>
              <option value="Takeaway">Counter Takeaway</option>
            </select>

            {/* Sort by */}
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value)}
              className="h-9 rounded-xl border border-stone-200 bg-stone-50/60 px-3 text-xs text-slate-700 focus:outline-none focus:ring-1 focus:ring-orange-500 cursor-pointer"
            >
              <option value="NEWEST">Sort: Newest First</option>
              <option value="HIGHEST">Sort: Highest Amount</option>
              <option value="LOWEST">Sort: Lowest Amount</option>
            </select>

            {/* View Mode Toggle: Grid Cards vs Table */}
            <div className="flex items-center rounded-xl border border-stone-200 p-0.5 bg-stone-100">
              <button
                type="button"
                onClick={() => setViewMode("CARDS")}
                className={`p-1.5 rounded-lg text-xs transition cursor-pointer ${
                  viewMode === "CARDS"
                    ? "bg-white text-orange-600 shadow-2xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Cards View"
              >
                <LayoutGrid className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setViewMode("TABLE")}
                className={`p-1.5 rounded-lg text-xs transition cursor-pointer ${
                  viewMode === "TABLE"
                    ? "bg-white text-orange-600 shadow-2xs font-bold"
                    : "text-slate-500 hover:text-slate-800"
                }`}
                title="Table View"
              >
                <TableIcon className="size-4" />
              </button>
            </div>
          </div>
        </div>

        {/* Status Filter Tabs Bar */}
        <div className="flex flex-wrap items-center gap-1.5 border-t border-stone-100 pt-3">
          {[
            { id: "ALL", label: "All Orders", count: orders.length },
            {
              id: "PREPARING",
              label: "Cooking",
              icon: Flame,
              count: orders.filter((o) => o.status === "PREPARING").length,
            },
            {
              id: "READY",
              label: "Ready to Serve",
              icon: CheckCircle2,
              count: orders.filter((o) => o.status === "READY").length,
            },
            {
              id: "OUT_FOR_DELIVERY",
              label: "In Transit",
              icon: Truck,
              count: orders.filter((o) => o.status === "OUT_FOR_DELIVERY").length,
            },
            {
              id: "COMPLETED",
              label: "Completed",
              icon: CheckCheck,
              count: orders.filter((o) => o.status === "COMPLETED").length,
            },
            {
              id: "CANCELLED",
              label: "Cancelled",
              icon: XCircle,
              count: orders.filter((o) => o.status === "CANCELLED").length,
            },
          ].map((tab) => {
            const isSelected = statusFilter === tab.id;
            const TabIcon = tab.icon;

            return (
              <Button
                key={tab.id}
                type="button"
                variant={isSelected ? "default" : "secondary"}
                size="sm"
                onClick={() => setStatusFilter(tab.id)}
                className={`h-8 rounded-xl px-2.5 text-xs font-bold gap-1.5 transition-all cursor-pointer ${
                  isSelected
                    ? "bg-orange-500 text-white shadow-xs hover:bg-orange-600"
                    : "bg-stone-100/80 text-slate-600 hover:bg-stone-200/80 hover:text-slate-900"
                }`}
              >
                {TabIcon && <TabIcon className="size-3.5 shrink-0" />}
                <span>{tab.label}</span>
                <Badge
                  variant="secondary"
                  className={`text-[10px] px-1.5 py-0 h-4 min-w-4 flex items-center justify-center font-black border-none ${
                    isSelected
                      ? "bg-white/20 text-white"
                      : "bg-white text-slate-700 shadow-2xs"
                  }`}
                >
                  {tab.count}
                </Badge>
              </Button>
            );
          })}
        </div>
      </div>

      {/* 4. Orders Content: Empty State vs Cards vs Table */}
      {filteredOrders.length === 0 ? (
        <Card className="border-stone-200/80 bg-white p-12 text-center">
          <div className="flex size-14 items-center justify-center rounded-2xl bg-orange-50 text-orange-500 mx-auto mb-3 shadow-xs">
            <ShoppingBag className="size-7" />
          </div>
          <h3 className="text-base font-bold text-slate-800">
            No Orders Found
          </h3>
          <p className="mt-1 text-xs text-slate-500 max-w-sm mx-auto">
            {effectiveQuery
              ? `No orders matching "${effectiveQuery}". Try clearing search filters or changing the status tab.`
              : "No orders match the selected criteria. Create a manual order to get started."}
          </p>
          {(effectiveQuery || statusFilter !== "ALL" || typeFilter !== "ALL") && (
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => {
                setLocalSearch("");
                setStatusFilter("ALL");
                setTypeFilter("ALL");
              }}
              className="mt-4 text-xs rounded-xl"
            >
              Reset Filters
            </Button>
          )}
        </Card>
      ) : viewMode === "CARDS" ? (
        /* CARDS VIEW */
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {filteredOrders.map((order) => {
            const itemCount = order.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

            return (
              <div
                key={order.id}
                className="group flex flex-col justify-between rounded-2xl border border-stone-200/90 bg-white p-4.5 transition-all duration-200 hover:border-orange-300 hover:shadow-md"
              >
                {/* Top Row: Order ID, Type & Status */}
                <div>
                  <div className="flex items-center justify-between border-b border-stone-100 pb-3">
                    <div className="flex items-center gap-2">
                      <span className="font-mono text-sm font-black text-slate-900 tracking-tight">
                        #{order.id}
                      </span>
                      {getOrderTypeBadge(order.orderType, order.tableNumber)}
                    </div>
                    {getStatusBadge(order.status)}
                  </div>

                  {/* Customer Information */}
                  <div className="py-3 space-y-1.5 border-b border-stone-100">
                    <div className="flex items-center justify-between text-xs">
                      <span className="font-bold text-slate-900 flex items-center gap-1.5">
                        <User className="size-3.5 text-slate-400" />
                        {order.customerName}
                      </span>
                      <span className="text-[11px] text-slate-400 font-medium">
                        {order.timestamp} ({order.placedAt})
                      </span>
                    </div>

                    <div className="flex items-center justify-between text-[11px] text-slate-500">
                      <a
                        href={`tel:${order.customerPhone}`}
                        className="hover:text-orange-600 flex items-center gap-1"
                      >
                        <Phone className="size-3 text-slate-400" />
                        <span>{order.customerPhone}</span>
                      </a>
                      {order.deliveryAddress ? (
                        <span className="truncate max-w-[140px] text-slate-400" title={order.deliveryAddress}>
                          {order.deliveryAddress}
                        </span>
                      ) : (
                        <span className="text-slate-400">
                          {order.orderType === "Dine-in" ? `Table ${order.tableNumber}` : "Counter"}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Dishes Preview */}
                  <div className="py-3 space-y-1.5">
                    <div className="flex items-center justify-between text-[11px] text-slate-400 font-semibold">
                      <span>ITEMS ({itemCount})</span>
                      <span className="font-mono font-black text-slate-900 text-xs">
                        ₹{order.totalAmount}
                      </span>
                    </div>

                    <div className="flex flex-wrap gap-1.5">
                      {order.items?.map((item, idx) => (
                        <span
                          key={idx}
                          className="inline-flex items-center gap-1 rounded-lg border border-stone-200/80 bg-stone-50/70 px-2 py-0.5 text-[11px] font-semibold text-slate-700"
                        >
                          <span className="font-black text-orange-600">{item.quantity}×</span>
                          <span className="truncate max-w-[120px]">{item.name}</span>
                        </span>
                      ))}
                    </div>
                  </div>
                </div>

                {/* Bottom Row: Action Buttons */}
                <div className="pt-3 border-t border-stone-100 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-1">
                    {/* Quick Print KOT Button */}
                    <button
                      type="button"
                      onClick={() => setPrintModalData({ order, type: "KOT" })}
                      className="size-8 rounded-xl border border-stone-200 flex items-center justify-center text-slate-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition cursor-pointer"
                      title="Print KOT"
                    >
                      <Printer className="size-3.5" />
                    </button>
                    {/* Quick Print Bill Button */}
                    <button
                      type="button"
                      onClick={() => setPrintModalData({ order, type: "BILL" })}
                      className="size-8 rounded-xl border border-stone-200 flex items-center justify-center text-slate-600 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 transition cursor-pointer"
                      title="Print Customer Bill"
                    >
                      <Receipt className="size-3.5" />
                    </button>
                  </div>

                  <div className="flex items-center gap-2">
                    {/* View Details Modal Button */}
                    <Button
                      type="button"
                      variant="outline"
                      size="sm"
                      onClick={() => setSelectedOrder(order)}
                      className="h-8 gap-1 rounded-xl border-stone-200 px-2.5 text-xs font-bold text-slate-700 hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 transition cursor-pointer"
                    >
                      <Eye className="size-3.5" />
                      <span>View Details</span>
                    </Button>

                    {/* Quick Advance Button */}
                    {order.status === "PREPARING" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() => handleUpdateStatus(order.id, "READY")}
                        className="h-8 rounded-xl bg-orange-500 px-2.5 text-xs font-bold text-white hover:bg-orange-600 shadow-2xs cursor-pointer"
                        title="Mark Ready"
                      >
                        <span>Ready</span>
                        <ArrowRight className="size-3 ml-1" />
                      </Button>
                    )}
                    {order.status === "READY" && (
                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          handleUpdateStatus(
                            order.id,
                            order.orderType === "Delivery" ? "OUT_FOR_DELIVERY" : "COMPLETED"
                          )
                        }
                        className="h-8 rounded-xl bg-blue-600 px-2.5 text-xs font-bold text-white hover:bg-blue-700 shadow-2xs cursor-pointer"
                        title="Dispatch / Serve"
                      >
                        <span>{order.orderType === "Delivery" ? "Dispatch" : "Serve"}</span>
                        <ArrowRight className="size-3 ml-1" />
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      ) : (
        /* TABLE VIEW */
        <div className="rounded-2xl border border-stone-200/80 bg-white overflow-hidden shadow-xs">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead className="bg-stone-50 border-b border-stone-200 text-slate-500 font-semibold text-[11px]">
                <tr>
                  <th className="py-3 px-4">Order ID</th>
                  <th className="py-3 px-4">Customer</th>
                  <th className="py-3 px-4">Type & Location</th>
                  <th className="py-3 px-4">Items Summary</th>
                  <th className="py-3 px-4">Total & Payment</th>
                  <th className="py-3 px-4">Status</th>
                  <th className="py-3 px-4 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100 bg-white">
                {filteredOrders.map((order) => {
                  const itemCount =
                    order.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;

                  return (
                    <tr
                      key={order.id}
                      className="hover:bg-stone-50/60 transition-colors"
                    >
                      {/* Order ID & Time */}
                      <td className="py-3.5 px-4">
                        <p className="font-mono font-black text-slate-900 text-xs">
                          #{order.id}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {order.placedAt} ({order.timestamp})
                        </p>
                      </td>

                      {/* Customer */}
                      <td className="py-3.5 px-4">
                        <p className="font-bold text-slate-800 text-xs">
                          {order.customerName}
                        </p>
                        <p className="text-[11px] text-slate-400 mt-0.5">
                          {order.customerPhone}
                        </p>
                      </td>

                      {/* Type & Location */}
                      <td className="py-3.5 px-4">
                        {getOrderTypeBadge(order.orderType, order.tableNumber)}
                        <p className="text-[11px] text-slate-400 mt-0.5 truncate max-w-xs">
                          {order.deliveryAddress ||
                            (order.orderType === "Dine-in"
                              ? `Table: ${order.tableNumber || "T-01"}`
                              : "Pickup")}
                        </p>
                      </td>

                      {/* Items */}
                      <td className="py-3.5 px-4">
                        <p className="font-semibold text-slate-800 text-xs">
                          {itemCount} dishes
                        </p>
                        <p className="text-[11px] text-slate-400 truncate max-w-[200px] mt-0.5">
                          {order.items?.map((i) => `${i.quantity}x ${i.name}`).join(", ")}
                        </p>
                      </td>

                      {/* Total */}
                      <td className="py-3.5 px-4 font-mono">
                        <p className="font-black text-slate-900 text-xs">
                          ₹{order.totalAmount}
                        </p>
                        <p className="text-[10px] text-slate-400 font-sans mt-0.5">
                          {order.paymentStatus}
                        </p>
                      </td>

                      {/* Status */}
                      <td className="py-3.5 px-4">
                        {getStatusBadge(order.status)}
                      </td>

                      {/* Actions */}
                      <td className="py-3.5 px-4 text-right">
                        <div className="flex items-center justify-end gap-1.5">
                          <Button
                            type="button"
                            variant="outline"
                            size="sm"
                            onClick={() => setSelectedOrder(order)}
                            className="h-8 gap-1 rounded-xl border-stone-200 px-2 text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 hover:border-orange-200 cursor-pointer"
                          >
                            <Eye className="size-3.5" />
                            <span>View</span>
                          </Button>

                          <button
                            type="button"
                            onClick={() => setPrintModalData({ order, type: "KOT" })}
                            className="size-8 rounded-xl border border-stone-200 flex items-center justify-center text-slate-600 hover:bg-stone-100 transition cursor-pointer"
                            title="Print KOT"
                          >
                            <Printer className="size-3.5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      )}

      {/* =========================================================
          MODALS
         ========================================================= */}

      {/* 1. Full Order Details Inspector Modal */}
      <OrderDetailsModal
        order={selectedOrder}
        isOpen={Boolean(selectedOrder)}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateStatus}
        onCancelOrder={handleCancelOrder}
        onPrintKOT={(order) => setPrintModalData({ order, type: "KOT" })}
        onPrintReceipt={(order) => setPrintModalData({ order, type: "BILL" })}
        onToggleItemReady={handleToggleItemReady}
      />

      {/* 2. Realistic Printable KOT / Tax Invoice Ticket Modal */}
      <PrintTicketModal
        order={printModalData?.order}
        type={printModalData?.type || "KOT"}
        isOpen={Boolean(printModalData)}
        onClose={() => setPrintModalData(null)}
        restaurantProfile={restaurantProfile}
      />

      {/* 3. Manual Order Intake Modal */}
      <CreateOrderModal
        isOpen={createOrderModalOpen}
        onClose={() => setCreateOrderModalOpen(false)}
        onCreateOrder={handleCreateOrder}
        restaurantSettings={restaurantSettings}
      />
    </div>
  );
}
