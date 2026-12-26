import React from "react";
import {
  FiDollarSign,
  FiShoppingBag,
  FiUsers,
  FiClock,
  FiTrendingUp,
} from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";

export default function AdminStatsGrid({
  orders = [],
  restaurantSettings = {},
}) {
  const activeOrdersCount = orders.filter(
    (o) => o.status === "PREPARING" || o.status === "READY"
  ).length;

  const totalTodayRevenue = orders
    .filter((o) => o.status !== "CANCELLED")
    .reduce((sum, o) => sum + (o.totalAmount || 0), 0);

  const activeDineInCount = orders.filter(
    (o) =>
      o.orderType === "Dine-in" &&
      o.status !== "COMPLETED" &&
      o.status !== "CANCELLED"
  ).length;

  const avgPrep = restaurantSettings.avgPrepTimeMinutes || 18;

  const stats = [
    {
      title: "Total Revenue",
      value: `₹${totalTodayRevenue.toLocaleString()}`,
      trend: `${orders.filter((o) => o.status !== "CANCELLED").length} paid`,
      subtext: "active & completed",
      icon: FiDollarSign,
      lightColor: "bg-emerald-50 text-emerald-600",
    },
    {
      title: "Active Orders",
      value: `${activeOrdersCount} in Kitchen`,
      trend: `${orders.length} total`,
      subtext: "in order queue",
      icon: FiShoppingBag,
      lightColor: "bg-orange-50 text-orange-600",
    },
    {
      title: "Active Dine-in Tables",
      value: `${activeDineInCount} Active`,
      trend: `${orders.filter((o) => o.orderType === "Delivery" && o.status !== "COMPLETED" && o.status !== "CANCELLED").length} delivery`,
      subtext: "live service",
      icon: FiUsers,
      lightColor: "bg-blue-50 text-blue-600",
    },
    {
      title: "Target Prep Time",
      value: `${avgPrep} Mins`,
      trend: restaurantSettings.rushHourMode ? "Rush Mode" : "Normal",
      subtext: "per ticket",
      icon: FiClock,
      lightColor: "bg-violet-50 text-violet-600",
    },
  ];

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
      {stats.map((stat, idx) => {
        const IconComponent = stat.icon;
        return (
          <Card
            key={idx}
            className="overflow-hidden border-stone-200/80 bg-white shadow-xs transition-all hover:shadow-md"
          >
            <CardContent className="p-5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-xs font-semibold text-slate-500">
                    {stat.title}
                  </p>
                  <h3 className="mt-1.5 text-2xl font-black tracking-tight text-slate-900">
                    {stat.value}
                  </h3>
                </div>
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${stat.lightColor}`}
                >
                  <IconComponent className="h-5 w-5" />
                </div>
              </div>

              <div className="mt-3.5 flex items-center gap-1.5 text-xs">
                <span className="flex items-center gap-0.5 font-bold text-emerald-600">
                  <FiTrendingUp className="h-3.5 w-3.5" />
                  {stat.trend}
                </span>
                <span className="text-slate-400">{stat.subtext}</span>
              </div>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
