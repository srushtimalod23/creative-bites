import { useState, useEffect, useCallback } from "react";
import { Utensils, Plus, Search } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { fetchMenuItems } from "@/lib/api";

export default function MenuPickerSection({ onAddItem, isOpen = true }) {
  const [menuItems, setMenuItems] = useState([]);
  const [query, setQuery] = useState("");

  const loadAvailableMenu = useCallback(() => {
    fetchMenuItems({ inStock: true })
      .then(setMenuItems)
      .catch(() => {});
  }, []);

  useEffect(() => {
    if (isOpen) {
      loadAvailableMenu();
    }
  }, [isOpen, loadAvailableMenu]);

  useEffect(() => {
    window.addEventListener("cravebite_menu_updated", loadAvailableMenu);
    return () => {
      window.removeEventListener("cravebite_menu_updated", loadAvailableMenu);
    };
  }, [loadAvailableMenu]);

  const normalizedQuery = query.trim().toLowerCase();
  const visibleItems = normalizedQuery
    ? menuItems.filter(
        (item) =>
          item.name?.toLowerCase().includes(normalizedQuery) ||
          item.category?.toLowerCase().includes(normalizedQuery)
      )
    : menuItems;

  return (
    <section className="space-y-2">
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5 text-slate-800">
          <Utensils className="size-3.5 text-orange-500" />
          <span className="text-xs font-bold">2. Quick Dishes Picker</span>
        </div>
        <span className="text-[11px] text-slate-400">
          Live in-stock menu ({menuItems.length})
        </span>
      </div>

      {menuItems.length > 4 && (
        <div className="relative">
          <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 size-3.5 text-slate-400" />
          <Input
            type="text"
            placeholder="Filter dishes by name or category..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="h-8 pl-8 text-xs bg-white"
          />
        </div>
      )}

      <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto p-1.5 border border-stone-200 rounded-xl bg-stone-50/50">
        {visibleItems.length === 0 ? (
          <p className="px-2 py-2 text-[11px] text-slate-400">
            {menuItems.length === 0
              ? "No in-stock dishes found. Add dishes in Admin Menu first."
              : `No dishes matching "${query}".`}
          </p>
        ) : (
          visibleItems.map((item) => (
            <Button
              key={item.id || item.name}
              type="button"
              variant="outline"
              size="xs"
              onClick={() => onAddItem(item)}
              className="h-7 gap-1.5 rounded-lg border-stone-200 bg-white px-2 text-[11px] font-semibold text-slate-700 hover:border-orange-300 hover:text-orange-600 hover:bg-orange-50 cursor-pointer shadow-none"
            >
              <Plus className="size-3 text-orange-500" />
              <span>{item.name}</span>
              <Badge variant="secondary" className="px-1 py-0 font-mono text-[10px] font-bold">
                ₹{item.price}
              </Badge>
            </Button>
          ))
        )}
      </div>
    </section>
  );
}
