import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  CardHeader,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { FILTER_TABS } from "./liveOrderConfig";

export default function LiveOrdersFilterBar({
  orders = [],
  statusFilter = "ALL",
  setStatusFilter = () => {},
}) {
  return (
    <CardHeader className="flex flex-col gap-4 border-b border-stone-100 pb-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <CardTitle className="text-base font-bold text-slate-900 tracking-tight">
            Live Kitchen Order Queue
          </CardTitle>
          <Badge className="bg-orange-500 text-white font-bold text-[10px] px-2 py-0.5 border-none">
            {orders.length} Active
          </Badge>
        </div>
        <CardDescription className="text-xs text-slate-500 mt-0.5">
          Real-time kitchen order tickets (KOT), prep stages & dispatch management
        </CardDescription>
      </div>

      {/* Filter Tabs using Shadcn Button and Count Badges */}
      <div className="flex flex-wrap items-center gap-1.5">
        {FILTER_TABS.map((tab) => {
          const isSelected = statusFilter === tab.id;
          const TabIcon = tab.icon;
          const count =
            tab.id === "ALL"
              ? orders.length
              : orders.filter((o) => o.status === tab.id).length;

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
                {count}
              </Badge>
            </Button>
          );
        })}
      </div>
    </CardHeader>
  );
}
