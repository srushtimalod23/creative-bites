import { useOutletContext } from "react-router-dom";
import { ChefHat, Clock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import AdminStatsGrid from "@/components/pages/admin/overview/AdminStatsGrid";
import LiveOrdersQueue from "@/components/pages/admin/overview/LiveOrdersQueue";
import QuickActionsCard from "@/components/pages/admin/overview/QuickActionsCard";

export default function AdminOverview() {
  const {
    restaurantProfile = {},
    restaurantSettings = {},
    orders = [],
    setOrders = () => {},
    searchQuery = "",
  } = useOutletContext();

  return (
    <div className="space-y-6">
      {/* Welcome Banner */}
      <div className="flex flex-col gap-4 rounded-2xl border border-stone-200/80 bg-gradient-to-r from-orange-500/10 via-amber-500/5 to-transparent p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div>
          <span className="text-xs font-bold text-orange-600 uppercase tracking-wider">
            Restaurant Command Center
          </span>
          <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
            Welcome back, {restaurantProfile.managerName || "Chef Marco"}!
          </h1>
          <p className="mt-1 text-xs text-slate-600 sm:text-sm">
            {restaurantProfile.name} is currently active and processing live dine-in & delivery orders.
          </p>
        </div>

        {/* Attractive Kitchen Shift Status Card */}
        <div className="shrink-0">
          <div className="group relative overflow-hidden rounded-2xl border border-orange-200/90 bg-gradient-to-br from-white via-orange-50/40 to-amber-50/60 p-3 sm:px-4 sm:py-3 shadow-xs hover:shadow-md transition-all duration-300">
            {/* Ambient decorative glow */}
            <div className="pointer-events-none absolute -right-6 -top-6 size-16 rounded-full bg-orange-400/10 blur-xl group-hover:bg-orange-400/20 transition-all duration-500" />

            <div className="flex items-center gap-3">
              {/* Animated Icon Avatar with Live Pulse */}
              <div className="relative flex size-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-orange-500 to-amber-500 text-white shadow-md shadow-orange-500/25 ring-2 ring-orange-100">
                <ChefHat className="size-5 transition-transform duration-300 group-hover:scale-110" />
                <span className="absolute -top-0.5 -right-0.5 flex size-2.5">
                  <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex size-2.5 rounded-full bg-emerald-500 ring-2 ring-white" />
                </span>
              </div>

              {/* Shift Details */}
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-black uppercase tracking-wider text-slate-400">
                    Kitchen Shift
                  </span>
                  <Badge
                    variant="outline"
                    className="border-emerald-200 bg-emerald-50/90 text-emerald-700 font-extrabold text-[9px] px-1.5 py-0 rounded-full h-4 leading-none"
                  >
                    LIVE
                  </Badge>
                </div>

                <div className="flex items-center gap-2 mt-0.5">
                  <p className="text-sm font-black text-slate-900 tracking-tight">
                    Evening Service
                  </p>
                  <span className="inline-flex items-center gap-1 rounded-md bg-orange-100/80 px-1.5 py-0.5 text-[10px] font-bold text-orange-700">
                    <Clock className="size-2.5" />
                    18:00 - 23:00
                  </span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* 1. Stats Grid */}
      <AdminStatsGrid orders={orders} restaurantSettings={restaurantSettings} />

      {/* 2. Quick Kitchen Actions (Full-width horizontal manager controls) */}
      <QuickActionsCard orders={orders} setOrders={setOrders} />

      {/* 3. Live Kitchen Order Queue (Full-width, spacious & easy to scan) */}
      <LiveOrdersQueue
        orders={orders}
        setOrders={setOrders}
        searchQuery={searchQuery}
      />
    </div>
  );
}
