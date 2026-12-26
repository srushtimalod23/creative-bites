import React, { useState, useEffect } from "react";
import { FiCheck, FiX } from "react-icons/fi";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { adminApiRequest } from "@/lib/api";

export default function TopDishesCard() {
  const [dishes, setDishes] = useState([]);

  useEffect(() => {
    adminApiRequest("/orders/stats/overview")
      .then((res) => {
        if (Array.isArray(res?.topDishes)) {
          setDishes(
            res.topDishes.map((d) => ({
              ...d,
              id: d._id || d.id,
              revenue: `₹${((d.price || 0) * (d.ordersCount || 0)).toLocaleString()}`,
            }))
          );
        }
      })
      .catch(() => {});
  }, []);

  const toggleStock = async (id) => {
    try {
      const res = await adminApiRequest(`/menu/items/${id}/stock`, {
        method: "PATCH",
      });
      if (res?.item) {
        setDishes((prev) =>
          prev.map((d) =>
            d.id === id ? { ...d, inStock: res.item.inStock } : d
          )
        );
        window.dispatchEvent(new Event("cravebite_menu_updated"));
      }
    } catch {
      // ignore
    }
  };

  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <div className="flex items-center justify-between">
          <div>
            <CardTitle className="text-base font-bold text-slate-900">
              Top Selling Dishes
            </CardTitle>
            <CardDescription className="mt-0.5 text-xs text-slate-500">
              Real-time orders volume and stock management
            </CardDescription>
          </div>
          <Badge
            variant="secondary"
            className="text-xs font-semibold text-orange-600 bg-orange-50 border-none shadow-none font-normal"
          >
            Live
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-0">
        {dishes.length === 0 ? (
          <p className="p-6 text-center text-xs text-slate-400">
            No dishes found yet.
          </p>
        ) : (
          <div className="divide-y divide-stone-100">
            {dishes.map((dish) => (
              <div
                key={dish.id}
                className="flex items-center justify-between p-4 transition hover:bg-stone-50/50"
              >
                <div className="min-w-0 flex-1">
                  <div className="flex items-center gap-2">
                    <p className="truncate text-xs font-bold text-slate-800">
                      {dish.name}
                    </p>
                  </div>
                  <div className="mt-0.5 flex items-center gap-3 text-[11px] text-slate-400">
                    <span>{dish.category}</span>
                    <span>•</span>
                    <span>{dish.ordersCount || 0} orders</span>
                    <span>•</span>
                    <span className="font-semibold text-slate-700">
                      {dish.revenue}
                    </span>
                  </div>
                </div>

                {/* Stock Toggle Button */}
                <Button
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => toggleStock(dish.id)}
                  className={`ml-4 flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer h-auto ${
                    dish.inStock
                      ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
                      : "bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
                  }`}
                  title="Toggle Stock Availability"
                >
                  {dish.inStock ? (
                    <>
                      <FiCheck className="h-3 w-3" /> In Stock
                    </>
                  ) : (
                    <>
                      <FiX className="h-3 w-3" /> Sold Out
                    </>
                  )}
                </Button>
              </div>
            ))}
          </div>
        )}
      </CardContent>
    </Card>
  );
}
