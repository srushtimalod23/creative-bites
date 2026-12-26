import { TrendingUp, Leaf } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";

export default function FoodStoryStats({ foodStory }) {
  const stats = foodStory || {
    totalSavings: 0,
    totalOrders: 0,
    deliveredOrders: 0,
    totalItems: 0,
    peakHourLabel: "No orders yet",
    peakHourSubtext: "Place your first order",
    topDish: { name: "No orders yet", count: 0, emoji: "🍽️" },
    cuisineBreakdown: [],
    vegPercent: 0,
    snapshotYear: String(new Date().getFullYear()),
  };

  return (
    <Card className="rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <CardHeader className="p-0 pb-5">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
              <TrendingUp size={16} />
            </div>
            <div>
              <CardTitle className="text-base font-black text-slate-900 sm:text-lg">
                Your CraveBite Food Story & Analytics
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Personal dining milestones, favorite cuisines, and lifetime savings.
              </CardDescription>
            </div>
          </div>
          <Badge className="border-none bg-orange-50 font-bold text-orange-600 hover:bg-orange-50">
            {stats.snapshotYear} Live Stats
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="space-y-6 p-0 pt-1">
        {/* 4 Key Stat Badges */}
        <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
          <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Coupon Savings
            </span>
            <p className="mt-1 font-mono text-xl font-black text-emerald-600">
              ₹{Number(stats.totalSavings || 0).toLocaleString()}
            </p>
            <span className="text-[10px] text-slate-500">Promo discounts earned</span>
          </div>

          <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Orders Placed
            </span>
            <p className="mt-1 font-mono text-xl font-black text-orange-600">
              {stats.totalOrders} {stats.totalOrders === 1 ? "order" : "orders"}
            </p>
            <span className="text-[10px] text-slate-500">
              {stats.totalItems} {stats.totalItems === 1 ? "dish" : "dishes"} ordered
            </span>
          </div>

          <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Peak Crave Hour
            </span>
            <p className="mt-1 font-mono text-xl font-black text-indigo-600">
              {stats.peakHourLabel}
            </p>
            <span className="text-[10px] text-slate-500">{stats.peakHourSubtext}</span>
          </div>

          <div className="rounded-xl border border-stone-100 bg-stone-50/70 p-3.5">
            <span className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              Top Comfort Dish
            </span>
            <p className="mt-1 truncate text-sm font-black text-slate-900">
              {stats.topDish?.name} {stats.topDish?.emoji || "🍽️"}
            </p>
            <span className="text-[10px] text-slate-500">
              {stats.topDish?.count > 0
                ? `Ordered ${stats.topDish.count} ${stats.topDish.count === 1 ? "time" : "times"}`
                : "Ready when you are"}
            </span>
          </div>
        </div>

        {/* Cuisine Palette Bar */}
        <div>
          <div className="flex items-center justify-between text-xs">
            <span className="font-bold text-slate-700">Favorite Cuisine Breakdown:</span>
            <span className="text-[11px] text-slate-400">
              {stats.totalOrders > 0
                ? `Based on ${stats.totalOrders} ${stats.totalOrders === 1 ? "order" : "orders"}`
                : "Order dishes to build your breakdown"}
            </span>
          </div>

          {stats.cuisineBreakdown && stats.cuisineBreakdown.length > 0 ? (
            <>
              <div className="mt-2 flex h-3.5 w-full overflow-hidden rounded-full bg-stone-100">
                {stats.cuisineBreakdown.map((item) => (
                  <div
                    key={item.slug}
                    className={item.colorClass}
                    style={{ width: `${item.percent}%` }}
                    title={`${item.label} ${item.percent}%`}
                  />
                ))}
              </div>

              <div className="mt-2.5 flex flex-wrap gap-4 text-xs">
                {stats.cuisineBreakdown.map((item) => (
                  <span key={item.slug} className="flex items-center gap-1.5 font-medium text-slate-600">
                    <span className={`h-2.5 w-2.5 rounded-full ${item.colorClass}`} />
                    <span>
                      {item.label} ({item.percent}%)
                    </span>
                  </span>
                ))}
              </div>
            </>
          ) : (
            <div className="mt-2 rounded-xl border border-dashed border-stone-200 bg-stone-50/70 px-3.5 py-2.5 text-xs text-slate-500">
              Your cuisine palette will appear automatically after your first order.
            </div>
          )}
        </div>

        {/* Veg / Green Choice Summary */}
        <div className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50/50 p-3 text-xs">
          <div className="flex items-center gap-2 font-semibold text-emerald-800">
            <Leaf size={16} className="shrink-0 text-emerald-600" />
            <span>
              {stats.totalItems > 0
                ? `${stats.vegPercent}% of dishes you ordered are plant-friendly vegetarian picks! 🌱`
                : "Green Dining Tracker: Fresh veg & sustainable picks tracked across your orders! 🌱"}
            </span>
          </div>
          <Badge className="border-none bg-emerald-600 text-[9px] font-bold text-white">
            {stats.vegPercent >= 50 ? "Eco Hero" : "Food Explorer"}
          </Badge>
        </div>
      </CardContent>
    </Card>
  );
}
