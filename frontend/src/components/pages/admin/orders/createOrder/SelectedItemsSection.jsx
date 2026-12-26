import { Receipt, Minus, Plus, Trash2 } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function SelectedItemsSection({
  selectedItems = [],
  onUpdateQuantity,
  onRemoveItem,
}) {
  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5 text-slate-800">
          <Receipt className="size-3.5 text-orange-500" />
          <span className="text-xs font-bold">3. Selected Order Items</span>
        </div>
        <Badge variant="outline" className="text-[10px] font-bold">
          {selectedItems.length} {selectedItems.length === 1 ? "Item" : "Items"}
        </Badge>
      </div>

      {selectedItems.length === 0 ? (
        <div className="rounded-xl border border-dashed border-rose-200 bg-rose-50/50 p-3 text-center text-xs text-rose-600">
          Please select at least 1 menu item to route to the kitchen.
        </div>
      ) : (
        <div className="rounded-xl border border-stone-200 overflow-hidden text-xs">
          <table className="w-full text-left">
            <thead className="bg-stone-50 text-[11px] font-bold text-slate-500 border-b border-stone-200">
              <tr>
                <th className="py-2 px-3">Item Description</th>
                <th className="py-2 px-3 text-center w-28">Quantity</th>
                <th className="py-2 px-3 text-right w-20">Price</th>
                <th className="py-2 px-3 text-center w-12">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-stone-100 bg-white">
              {selectedItems.map((item) => (
                <tr key={item.name} className="hover:bg-stone-50/50">
                  <td className="py-2.5 px-3 font-semibold text-slate-800">
                    {item.name}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <div className="inline-flex items-center gap-1.5">
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        onClick={() => onUpdateQuantity(item.name, -1)}
                        className="size-5 rounded border-stone-200 text-slate-600 hover:bg-stone-100 cursor-pointer"
                      >
                        <Minus className="size-2.5" />
                      </Button>
                      <span className="w-6 font-mono font-bold text-center text-xs text-slate-800">
                        {item.quantity}
                      </span>
                      <Button
                        type="button"
                        variant="outline"
                        size="icon-xs"
                        onClick={() => onUpdateQuantity(item.name, 1)}
                        className="size-5 rounded border-stone-200 text-slate-600 hover:bg-stone-100 cursor-pointer"
                      >
                        <Plus className="size-2.5" />
                      </Button>
                    </div>
                  </td>
                  <td className="py-2.5 px-3 text-right font-mono font-bold text-slate-900">
                    ₹{item.price * item.quantity}
                  </td>
                  <td className="py-2.5 px-3 text-center">
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-xs"
                      onClick={() => onRemoveItem(item.name)}
                      className="text-slate-400 hover:text-rose-600 hover:bg-rose-50 cursor-pointer size-6 rounded-md"
                      title="Remove item"
                    >
                      <Trash2 className="size-3.5" />
                    </Button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
