import {
  FiSearch,
  FiX,
  FiPlus,
  FiEdit2,
  FiTrash2,
} from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { renderCategoryIcon } from "./menuConstants";

export default function CategoryManageTab({
  catSearchQuery,
  setCatSearchQuery,
  filteredCategories,
  getDishCount,
  onStartEditCategory,
  onDeleteCategory,
  onResetCatForm,
  setCategoryDialogTab,
}) {
  return (
    <div className="space-y-4">
      {/* Search Bar & Quick Add Banner */}
      <div className="flex items-center justify-between gap-2.5">
        <div className="relative flex-1">
          <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 size-3.5 text-slate-400" />
          <Input
            type="text"
            placeholder="Filter active categories..."
            value={catSearchQuery}
            onChange={(e) => setCatSearchQuery(e.target.value)}
            className="pl-8 text-xs h-8.5 bg-stone-50/70"
          />
          {catSearchQuery && (
            <Button
              type="button"
              variant="ghost"
              size="icon-xs"
              onClick={() => setCatSearchQuery("")}
              className="absolute right-1.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-600"
            >
              <FiX className="size-3" />
            </Button>
          )}
        </div>

        <Button
          type="button"
          size="sm"
          onClick={() => {
            onResetCatForm();
            setCategoryDialogTab("add");
          }}
          className="bg-orange-500 text-white text-xs font-bold hover:bg-orange-600 h-8.5 px-3 cursor-pointer shadow-xs"
        >
          <FiPlus className="mr-1 size-3.5" />
          Add Category
        </Button>
      </div>

      {/* Categories List Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {filteredCategories.map((cat) => {
          const count = getDishCount(cat.id);
          const isAll = cat.id === "all";

          return (
            <div
              key={cat.id}
              className="flex items-center justify-between gap-2 p-3 rounded-xl border border-stone-200 bg-white hover:border-orange-200 transition-all shadow-2xs"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="flex size-9 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-600 text-lg">
                  {renderCategoryIcon(cat.icon, cat.id)}
                </div>
                <div className="min-w-0">
                  <div className="flex items-center gap-1.5">
                    <span className="font-bold text-slate-900 text-xs truncate">
                      {cat.name}
                    </span>
                  </div>
                  <div className="flex items-center gap-2 mt-0.5 text-[11px] text-slate-400">
                    <span className="font-semibold text-slate-500">
                      {count} {count === 1 ? "dish" : "dishes"}
                    </span>
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1 shrink-0">
                {!isAll ? (
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onStartEditCategory(cat)}
                      className="text-slate-400 hover:bg-orange-50 hover:text-orange-600 transition-colors"
                      title={`Edit "${cat.name}" tab`}
                    >
                      <FiEdit2 className="size-3.5" />
                    </Button>
                    <Button
                      type="button"
                      variant="ghost"
                      size="icon-sm"
                      onClick={() => onDeleteCategory(cat.id, cat.name)}
                      className="text-slate-400 hover:bg-red-50 hover:text-red-600 transition-colors"
                      title={`Delete "${cat.name}" tab`}
                    >
                      <FiTrash2 className="size-3.5" />
                    </Button>
                  </>
                ) : (
                  <Badge
                    variant="outline"
                    className="text-[9px] font-black uppercase tracking-wider text-slate-400 border-stone-200 bg-stone-100"
                  >
                    Master
                  </Badge>
                )}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
