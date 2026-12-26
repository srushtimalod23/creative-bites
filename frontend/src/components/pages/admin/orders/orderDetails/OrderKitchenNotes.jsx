import { Sparkles } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function OrderKitchenNotes({
  readyItemsCount,
  totalDishesCount,
  instructions,
  orderType,
}) {
  return (
    <Card className="rounded-2xl border border-amber-200/80 bg-amber-50/60 p-3 text-xs text-amber-900 space-y-1.5 shadow-none">
      <div className="flex items-center justify-between">
        <p className="font-bold flex items-center gap-1.5 text-xs text-amber-900">
          <Sparkles className="size-3.5 text-amber-600" />
          Kitchen Prep Cross-Check:
        </p>
        <span className="text-[11px] font-bold text-amber-800">
          {readyItemsCount} of {totalDishesCount} dishes plated in kitchen
        </span>
      </div>
      <p className="text-[11px] text-amber-800 leading-relaxed">
        <strong>Instructions:</strong>{" "}
        {instructions ||
          (orderType === "Dine-in"
            ? "Serve beverages and starters together. Ensure hot woodfire crust."
            : "Double pack sauces. Dispatch immediately upon kitchen readiness.")}
      </p>
    </Card>
  );
}
