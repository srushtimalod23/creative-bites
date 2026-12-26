import { FileText, Check, CheckCircle2, Flame, Sparkles } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { getStationForDish } from "./liveOrderConfig";

export default function LiveOrderKOTChecklist({
  order,
  onToggleItemReady = () => {},
  onMarkAllItemsReady = () => {},
  onUnmarkAllItems = () => {},
  onAdvanceStatus = () => {},
}) {
  if (!order) return null;

  const totalDishesCount = order.items?.length || 0;
  const totalItemUnits =
    order.items?.reduce((sum, i) => sum + i.quantity, 0) || 0;
  const readyItemsCount =
    order.items?.filter((i) => i.isReady).length || 0;
  const allDishesReady =
    totalDishesCount > 0 && readyItemsCount === totalDishesCount;
  const prepPercent =
    totalDishesCount > 0
      ? Math.round((readyItemsCount / totalDishesCount) * 100)
      : 0;

  return (
    <div className="space-y-2.5">
      {/* Clean Kitchen KOT Header */}
      <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pb-2.5 border-b border-stone-100">
        <div className="flex items-center gap-2">
          <div className="flex size-7 items-center justify-center rounded-lg bg-orange-100 text-orange-600 shrink-0">
            <FileText className="size-4" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-black text-slate-900 tracking-tight">
                Kitchen Order Ticket (KOT)
              </span>
              <span className="rounded-md bg-stone-100 px-1.5 py-0.5 text-[10px] font-bold text-slate-600">
                {totalDishesCount} Dishes ({totalItemUnits} Items)
              </span>
            </div>
            <p className="text-[11px] text-slate-500">
              Check box when dish is cooked and plated
            </p>
          </div>
        </div>

        {/* Right: Plated Counter & Progress */}
        <div className="flex items-center gap-2.5 self-start sm:self-auto">
          <div className="text-right">
            <span className="text-xs font-bold text-slate-800">
              {readyItemsCount}/{totalDishesCount} Plated
            </span>
            <div className="w-20 h-1.5 bg-stone-100 rounded-full overflow-hidden border border-stone-200 mt-0.5">
              <div
                className={`h-full transition-all duration-300 ${
                  allDishesReady ? "bg-emerald-500" : "bg-orange-500"
                }`}
                style={{ width: `${prepPercent}%` }}
              />
            </div>
          </div>

          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() =>
              allDishesReady
                ? onUnmarkAllItems(order.id)
                : onMarkAllItemsReady(order.id)
            }
            className="h-7 px-2 text-[11px] font-bold rounded-lg border-stone-200 text-slate-700 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 cursor-pointer"
          >
            {allDishesReady ? "Uncheck All" : "Mark All Done"}
          </Button>
        </div>
      </div>

      {/* KOT Items Checklist Table */}
      <div className="rounded-2xl border border-stone-200 overflow-hidden text-xs shadow-2xs">
        <table className="w-full border-collapse">
          <thead className="bg-stone-50 border-b border-stone-200 text-slate-500 text-[11px] font-bold">
            <tr>
              <th className="py-2.5 px-3 text-center w-14">Ready</th>
              <th className="py-2.5 px-3 text-left">Dish Item & Kitchen Station</th>
              <th className="py-2.5 px-3 text-center w-16">Qty</th>
              <th className="py-2.5 px-3.5 text-right w-28">Prep Status</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 bg-white">
            {order.items?.map((item, idx) => {
              const isReady = Boolean(item.isReady);
              return (
                <tr
                  key={idx}
                  onClick={() => onToggleItemReady(order.id, idx)}
                  className={`transition-colors cursor-pointer select-none ${
                    isReady
                      ? "bg-emerald-50/50 hover:bg-emerald-50/80"
                      : "hover:bg-stone-50/80"
                  }`}
                >
                  {/* Checkbox Column */}
                  <td className="py-3 px-3 text-center">
                    <div
                      className={`size-5 mx-auto rounded-md border-2 flex items-center justify-center transition-all ${
                        isReady
                          ? "bg-emerald-600 border-emerald-600 text-white shadow-2xs"
                          : "border-stone-300 bg-white hover:border-orange-400"
                      }`}
                    >
                      {isReady && <Check className="size-3.5 stroke-[3]" />}
                    </div>
                  </td>

                  {/* Dish Name & Station */}
                  <td className="py-3 px-3">
                    <p className="font-bold text-xs text-slate-900">
                      {item.name}
                    </p>
                    <span className="text-[10px] font-semibold text-slate-400">
                      {getStationForDish(item.name)}
                    </span>
                  </td>

                  {/* Qty Badge */}
                  <td className="py-3 px-3 text-center">
                    <span
                      className={`inline-flex size-6 items-center justify-center rounded-md font-black text-xs transition-all ${
                        isReady
                          ? "bg-emerald-100 text-emerald-800 ring-1 ring-emerald-300"
                          : "bg-orange-100 text-orange-700 ring-1 ring-orange-200"
                      }`}
                    >
                      {item.quantity}×
                    </span>
                  </td>

                  {/* Prep Status Pill */}
                  <td className="py-3 px-3.5 text-right">
                    {isReady ? (
                      <Badge className="bg-emerald-100 text-emerald-800 border-emerald-200 font-bold text-[10px] px-2 py-0.5 gap-1">
                        <Check className="size-3" />
                        <span>Ready</span>
                      </Badge>
                    ) : (
                      <Badge
                        variant="outline"
                        className="bg-amber-50 text-amber-700 border-amber-200 font-bold text-[10px] px-2 py-0.5 gap-1"
                      >
                        <Flame className="size-3 text-amber-500" />
                        <span>Cooking...</span>
                      </Badge>
                    )}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* All Dishes Ready Notice */}
      {allDishesReady && (
        <div className="rounded-xl border border-emerald-200 bg-emerald-50 px-3.5 py-2.5 flex items-center justify-between text-xs text-emerald-800 animate-in fade-in duration-200 shadow-2xs">
          <div className="flex items-center gap-2 font-bold">
            <CheckCircle2 className="size-4 text-emerald-600 shrink-0" />
            <span>All items in this ticket are cooked and ready to serve!</span>
          </div>
          {order.status === "PREPARING" && (
            <Button
              type="button"
              size="sm"
              onClick={() => onAdvanceStatus(order.id, order.status)}
              className="h-7 text-[11px] font-bold bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg px-2.5 cursor-pointer shadow-2xs"
            >
              Mark Order Ready
            </Button>
          )}
        </div>
      )}

      {/* Special Kitchen Notes Box */}
      <div className="rounded-xl border border-amber-200/80 bg-amber-50/60 p-2.5 text-xs text-amber-900">
        <p className="font-bold flex items-center gap-1 text-[11px]">
          <Sparkles className="size-3 text-amber-600" />
          Chef Preparation Note:
        </p>
        <p className="text-[11px] text-amber-800 mt-0.5">
          {order.instructions ||
            (order.orderType === "Dine-in"
              ? "Serve beverages and starters together. Ensure hot woodfire crust."
              : "Double pack sauces. Dispatch immediately upon kitchen readiness.")}
        </p>
      </div>
    </div>
  );
}
