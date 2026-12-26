import React from "react";
import { FiSearch, FiX } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

export default function OffersFilterBar({
  searchQuery,
  setSearchQuery,
  statusFilter,
  setStatusFilter,
  typeFilter,
  setTypeFilter,
  totalOffers,
  activeOffersCount,
  pausedOffersCount,
  featuredOffersCount,
}) {
  const statusTabs = [
    {
      id: "all",
      label: "All",
      count: totalOffers,
      activeClass: "bg-white text-slate-900 shadow-xs hover:bg-white hover:text-slate-900",
      idleClass: "text-slate-500 hover:text-slate-900",
      badgeColor: "bg-stone-200/60 text-slate-600",
    },
    {
      id: "active",
      label: "Active",
      count: activeOffersCount,
      activeClass: "bg-white text-emerald-700 shadow-xs hover:bg-white hover:text-emerald-700",
      idleClass: "text-slate-500 hover:text-emerald-600",
      badgeColor: "bg-emerald-100/70 text-emerald-700",
    },
    {
      id: "paused",
      label: "Paused",
      count: pausedOffersCount,
      activeClass: "bg-white text-amber-700 shadow-xs hover:bg-white hover:text-amber-700",
      idleClass: "text-slate-500 hover:text-amber-600",
      badgeColor: "bg-amber-100/70 text-amber-700",
    },
    {
      id: "featured",
      label: "Featured",
      count: featuredOffersCount,
      activeClass: "bg-white text-orange-600 shadow-xs hover:bg-white hover:text-orange-600",
      idleClass: "text-slate-500 hover:text-orange-600",
      badgeColor: "bg-orange-100/70 text-orange-700",
    },
  ];

  return (
    <Card className="rounded-2xl border border-stone-200 bg-white p-4 shadow-xs">
      <CardContent className="p-0 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        {/* Search Input */}
        <div className="relative flex-1 max-w-sm">
          <FiSearch className="absolute left-3.5 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
          <Input
            type="text"
            placeholder="Search deals by code, tag, or title..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="rounded-xl border-stone-200 pl-10 pr-8 text-xs focus-visible:ring-orange-500"
          />
          {searchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => setSearchQuery("")}
              className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-slate-400 hover:text-slate-600 p-0"
              title="Clear search"
            >
              <FiX className="h-3.5 w-3.5" />
            </Button>
          )}
        </div>

        {/* Status Tabs */}
        <div className="flex flex-wrap items-center gap-1.5">
          <div className="flex rounded-xl border border-stone-200 bg-stone-50 p-1">
            {statusTabs.map((tab) => {
              const isSelected = statusFilter === tab.id;
              return (
                <Button
                  key={tab.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setStatusFilter(tab.id)}
                  className={`h-auto cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition-all flex items-center gap-1.5 ${
                    isSelected ? tab.activeClass : tab.idleClass
                  }`}
                >
                  <span>{tab.label}</span>
                  <Badge
                    variant="secondary"
                    className={`rounded-md px-1.5 py-0.2 text-[10px] font-black border-none shadow-none font-normal ${
                      isSelected ? "bg-stone-100 text-slate-800" : tab.badgeColor
                    }`}
                  >
                    {tab.count}
                  </Badge>
                </Button>
              );
            })}
          </div>

          {/* Type Filter Select */}
          <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="cursor-pointer rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-bold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500"
          >
            <option value="all">All Discount Types</option>
            <option value="percent">Percentage (%)</option>
            <option value="flat">Flat Cash (₹)</option>
            <option value="delivery">Free Delivery</option>
            <option value="bogo">Buy 1 Get 1</option>
          </select>
        </div>
      </CardContent>
    </Card>
  );
}
