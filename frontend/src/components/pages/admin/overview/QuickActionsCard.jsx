import { useState } from "react";
import { adminApiRequest } from "@/lib/api";
import {
  Zap,
  Plus,
  FileSpreadsheet,
  Archive,
  CheckCircle2,
  ArrowUpRight,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function QuickActionsCard({
  orders = [],
  setOrders = () => {},
}) {
  const [addDishModalOpen, setAddDishModalOpen] = useState(false);
  const [newDishName, setNewDishName] = useState("");
  const [newDishPrice, setNewDishPrice] = useState("");
  const [newDishCategory, setNewDishCategory] = useState("Woodfire Pizza");
  const [notification, setNotification] = useState("");

  const completedOrdersCount = orders.filter(
    (o) => o.status === "COMPLETED"
  ).length;

  const triggerNotification = (msg) => {
    setNotification(msg);
    setTimeout(() => setNotification(""), 3500);
  };

  const handleClearCompleted = () => {
    if (completedOrdersCount === 0) {
      triggerNotification("Queue is already clean. No completed orders to archive.");
      return;
    }
    setOrders((prev) => prev.filter((o) => o.status !== "COMPLETED"));
    triggerNotification(`Archived ${completedOrdersCount} completed order(s) successfully.`);
  };

  const handleAddDish = async (e) => {
    e.preventDefault();
    if (!newDishName || !newDishPrice) return;
    const categorySlugMap = {
      "Woodfire Pizza": "pizza",
      Pasta: "pasta",
      Burgers: "burger",
      Desserts: "dessert",
      Beverages: "drinks",
    };
    try {
      await adminApiRequest("/menu/items", {
        method: "POST",
        body: JSON.stringify({
          name: newDishName.trim(),
          price: Number(newDishPrice),
          category: categorySlugMap[newDishCategory] || "pizza",
          type: "veg",
          popular: true,
        }),
      });
      window.dispatchEvent(new Event("cravebite_menu_updated"));
      setAddDishModalOpen(false);
      triggerNotification(`Added "${newDishName}" to live MongoDB menu!`);
      setNewDishName("");
      setNewDishPrice("");
    } catch (err) {
      triggerNotification(err.message || "Failed to add dish");
    }
  };

  const handleDownloadReport = () => {
    const headers = ["Order ID", "Customer", "Type", "Total Amount", "Status", "Payment"];
    const rows = orders.map((o) => [
      o.id,
      `"${o.customerName || ""}"`,
      o.orderType || "",
      o.totalAmount || 0,
      o.status || "",
      `"${o.paymentStatus || ""}"`,
    ]);
    const csvContent =
      "data:text/csv;charset=utf-8," +
      [headers.join(","), ...rows.map((r) => r.join(","))].join("\n");
    const link = document.createElement("a");
    link.setAttribute("href", encodeURI(csvContent));
    link.setAttribute(
      "download",
      `daily_sales_report_${new Date().toISOString().slice(0, 10)}.csv`
    );
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    triggerNotification("Daily sales CSV report generated and downloaded.");
  };

  return (
    <>
      <div className="space-y-2">
        {notification && (
          <div className="flex items-center gap-2 rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 text-xs font-semibold text-emerald-800 animate-in fade-in duration-200 shadow-2xs">
            <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
            <span>{notification}</span>
          </div>
        )}

        <div className="rounded-2xl border border-stone-200/80 bg-white p-3.5 sm:p-4 shadow-xs">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between pb-3.5 border-b border-stone-100">
            <div className="flex items-center gap-2.5">
              <div className="flex size-8 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Zap className="size-4" />
              </div>
              <div>
                <h2 className="text-sm font-bold text-slate-900 tracking-tight">
                  Quick Kitchen Actions
                </h2>
                <p className="text-xs text-slate-500">
                  Frequently performed manager tasks & live operational controls
                </p>
              </div>
            </div>

            <span className="text-[11px] font-semibold text-slate-400 self-start sm:self-auto">
              1-Click Manager Controls
            </span>
          </div>

          {/* 3 Action Tiles in Horizontal Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-3">
            {/* 1. Add Special Dish */}
            <button
              type="button"
              onClick={() => setAddDishModalOpen(true)}
              className="group flex items-center justify-between gap-3 rounded-xl border border-stone-200/90 bg-stone-50/60 p-3 text-left transition-all duration-200 hover:border-orange-300 hover:bg-orange-50/40 hover:shadow-xs cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-xs group-hover:scale-105 transition-transform">
                  <Plus className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 group-hover:text-orange-600 transition-colors truncate">
                    Add Special Dish
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    Add chef special to live menu
                  </p>
                </div>
              </div>
              <ArrowUpRight className="size-4 text-slate-400 group-hover:text-orange-500 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
            </button>

            {/* 2. Download Daily Report */}
            <button
              type="button"
              onClick={handleDownloadReport}
              className="group flex items-center justify-between gap-3 rounded-xl border border-stone-200/90 bg-stone-50/60 p-3 text-left transition-all duration-200 hover:border-blue-300 hover:bg-blue-50/40 hover:shadow-xs cursor-pointer"
            >
              <div className="flex items-center gap-3 min-w-0">
                <div className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-blue-500 to-indigo-500 text-white shadow-xs group-hover:scale-105 transition-transform">
                  <FileSpreadsheet className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 group-hover:text-blue-600 transition-colors truncate">
                    Download Daily Report
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    Export sales & GST records
                  </p>
                </div>
              </div>
              <Badge
                variant="outline"
                className="text-[10px] font-bold border-blue-200 text-blue-700 bg-blue-50/60 px-1.5 py-0 h-5 shrink-0"
              >
                CSV
              </Badge>
            </button>

            {/* 3. Archive Completed */}
            <button
              type="button"
              onClick={handleClearCompleted}
              className={`group flex items-center justify-between gap-3 rounded-xl border p-3 text-left transition-all duration-200 cursor-pointer ${
                completedOrdersCount > 0
                  ? "border-emerald-200/90 bg-emerald-50/40 hover:border-emerald-300 hover:bg-emerald-50/80 hover:shadow-xs"
                  : "border-stone-200/80 bg-stone-50/50 hover:border-stone-300 hover:bg-stone-100/70"
              }`}
            >
              <div className="flex items-center gap-3 min-w-0">
                <div
                  className={`flex size-10 shrink-0 items-center justify-center rounded-xl text-white shadow-xs transition-transform group-hover:scale-105 ${
                    completedOrdersCount > 0
                      ? "bg-gradient-to-br from-emerald-500 to-teal-500"
                      : "bg-slate-400"
                  }`}
                >
                  <Archive className="size-5" />
                </div>
                <div className="min-w-0">
                  <p className="text-xs font-bold text-slate-900 truncate">
                    Archive Completed
                  </p>
                  <p className="text-[11px] text-slate-500 truncate">
                    Clean finished orders from queue
                  </p>
                </div>
              </div>
              <Badge
                variant="outline"
                className={`text-[10px] font-bold px-1.5 py-0 h-5 shrink-0 ${
                  completedOrdersCount > 0
                    ? "border-emerald-300 text-emerald-800 bg-white"
                    : "border-stone-200 text-slate-400 bg-white"
                }`}
              >
                {completedOrdersCount > 0 ? `${completedOrdersCount} done` : "Clean"}
              </Badge>
            </button>
          </div>
        </div>
      </div>

      {/* Add Special Dish Modal */}
      <Dialog open={addDishModalOpen} onOpenChange={setAddDishModalOpen}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-base font-bold text-slate-900">
              Add New Dish to Menu
            </DialogTitle>
            <DialogDescription className="text-xs text-slate-500">
              Add a new delicacy to your live restaurant inventory immediately.
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={handleAddDish} className="space-y-4 pt-2 text-xs">
            <div className="space-y-1.5">
              <Label htmlFor="quick-dish-name" className="text-xs font-bold text-slate-700">
                Dish Name *
              </Label>
              <Input
                id="quick-dish-name"
                type="text"
                placeholder="e.g. Saffron Risotto"
                value={newDishName}
                onChange={(e) => setNewDishName(e.target.value)}
                required
                className="text-xs bg-stone-50/50 focus:bg-white"
              />
            </div>

            <div className="grid grid-cols-2 gap-3">
              <div className="space-y-1.5">
                <Label htmlFor="quick-dish-price" className="text-xs font-bold text-slate-700">
                  Price (₹) *
                </Label>
                <Input
                  id="quick-dish-price"
                  type="number"
                  placeholder="499"
                  value={newDishPrice}
                  onChange={(e) => setNewDishPrice(e.target.value)}
                  required
                  className="text-xs bg-stone-50/50 focus:bg-white"
                />
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="quick-dish-category" className="text-xs font-bold text-slate-700">
                  Category
                </Label>
                <select
                  id="quick-dish-category"
                  value={newDishCategory}
                  onChange={(e) => setNewDishCategory(e.target.value)}
                  className="h-9 w-full rounded-md border border-input bg-stone-50/50 px-2.5 text-xs text-slate-800 focus:outline-none focus:ring-1 focus:ring-orange-500 focus:bg-white transition-colors cursor-pointer"
                >
                  <option value="Woodfire Pizza">Woodfire Pizza</option>
                  <option value="Pasta">Pasta</option>
                  <option value="Burgers">Burgers</option>
                  <option value="Desserts">Desserts</option>
                  <option value="Beverages">Beverages</option>
                </select>
              </div>
            </div>

            <DialogFooter className="mt-4 flex gap-2">
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setAddDishModalOpen(false)}
                className="text-xs"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                className="bg-orange-500 text-white hover:bg-orange-600 text-xs font-bold cursor-pointer"
              >
                Save & Publish
              </Button>
            </DialogFooter>
          </form>
        </DialogContent>
      </Dialog>
    </>
  );
}
