import React from "react";
import { FiTag, FiCheck, FiSliders, FiStar } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";

export default function OffersMetrics({
  totalOffers,
  activeOffersCount,
  pausedOffersCount,
  featuredOffersCount,
  totalUsageLimit,
  totalUsedCount,
}) {
  const metrics = [
    {
      label: "Total Deals",
      value: totalOffers,
      subtext: "Available campaign codes",
      icon: FiTag,
      color: "text-slate-900",
      iconColor: "text-orange-500",
      bgColor: "bg-orange-50",
    },
    {
      label: "Active Live",
      value: activeOffersCount,
      subtext: `${pausedOffersCount} paused deals`,
      icon: FiCheck,
      color: "text-emerald-600",
      iconColor: "text-emerald-600",
      bgColor: "bg-emerald-50",
    },
    {
      label: "Redemption Usage",
      value: (
        <>
          {totalUsedCount}{" "}
          <span className="text-xs font-semibold text-slate-400">
            / {totalUsageLimit}
          </span>
        </>
      ),
      subtext: "Orders redeemed under limits",
      icon: FiSliders,
      color: "text-slate-900",
      iconColor: "text-blue-600",
      bgColor: "bg-blue-50",
    },
    {
      label: "Featured Deals",
      value: featuredOffersCount,
      subtext: "Pinned to homepage banner",
      icon: FiStar,
      color: "text-amber-500",
      iconColor: "text-amber-500",
      bgColor: "bg-amber-50",
    },
  ];

  return (
    <div className="grid grid-cols-2 gap-3 sm:grid-cols-4 sm:gap-4">
      {metrics.map((item, idx) => {
        const Icon = item.icon;
        return (
          <Card
            key={idx}
            className="border border-stone-200/80 bg-white p-4 shadow-xs"
          >
            <CardContent className="p-0">
              <div className="flex items-center justify-between">
                <span className="text-[11px] font-bold text-slate-500">
                  {item.label}
                </span>
                <span
                  className={`flex size-7 items-center justify-center rounded-lg ${item.bgColor} ${item.iconColor}`}
                >
                  <Icon size={13} />
                </span>
              </div>
              <p className={`mt-2 text-2xl font-black ${item.color}`}>
                {item.value}
              </p>
              <p className="mt-0.5 text-[10px] text-slate-400">
                {item.subtext}
              </p>
            </CardContent>
          </Card>
        );
      })}
    </div>
  );
}
