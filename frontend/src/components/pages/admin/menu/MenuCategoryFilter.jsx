import React from "react";
import { FiPlus, FiSearch, FiX } from "react-icons/fi";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { Separator } from "@/components/ui/separator";
import { renderCategoryIcon } from "./menuConstants";

export default function MenuCategoryFilter({
  categoryList,
  selectedCategory,
  setSelectedCategory,
  menuItems,
  searchQuery,
  setSearchQuery,
  typeFilter,
  setTypeFilter,
  onOpenAddCategoryTab,
}) {
  return (
    <Card className="border-stone-200/80 bg-white p-3 sm:p-3.5 shadow-xs">
      <CardContent className="p-0 flex flex-col gap-3">
        {/* Top Row: Category Tabs */}
        <div className="flex items-center justify-between gap-2">
          <div className="flex flex-1 items-center gap-1.5 overflow-x-auto pb-1 sm:pb-0 scrollbar-none">
            {categoryList.map((cat) => {
              const isSelected = selectedCategory === cat.id;
              const count =
                cat.id === "all"
                  ? menuItems.length
                  : menuItems.filter((i) => i.category === cat.id).length;

              return (
                <Button
                  key={cat.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedCategory(cat.id)}
                  className={`h-auto flex shrink-0 items-center gap-1.5 rounded-xl px-3 py-1.5 text-xs font-semibold transition-all cursor-pointer whitespace-nowrap ${
                    isSelected
                      ? "bg-orange-500 text-white shadow-xs shadow-orange-500/20 hover:bg-orange-500 hover:text-white"
                      : "bg-stone-100 text-slate-600 hover:bg-stone-200/80 hover:text-slate-900"
                  }`}
                >
                  {renderCategoryIcon(cat.icon, cat.id)}
                  <span>{cat.name}</span>
                  {cat.badge && (
                    <Badge
                      className={`rounded-md px-1.5 py-0.2 text-[9px] font-black uppercase tracking-wider border-none ${
                        isSelected
                          ? "bg-white/25 text-white"
                          : "bg-orange-100 text-orange-600"
                      }`}
                    >
                      {cat.badge}
                    </Badge>
                  )}
                  <Badge
                    className={`ml-0.5 rounded-md px-1.5 py-0.2 text-[10px] font-black border-none ${
                      isSelected
                        ? "bg-white/20 text-white"
                        : "bg-stone-200/70 text-slate-500"
                    }`}
                  >
                    {count}
                  </Badge>
                </Button>
              );
            })}

            {/* Inline "+ Add Tab" button */}
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onOpenAddCategoryTab}
              className="h-auto flex shrink-0 items-center gap-1 rounded-xl border border-dashed border-stone-300 bg-white px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:border-orange-400 hover:bg-orange-50 hover:text-orange-600 transition-all cursor-pointer whitespace-nowrap shadow-xs"
              title="Add a new category tab"
            >
              <FiPlus className="h-3.5 w-3.5 text-orange-500" />
              <span>Add Tab</span>
            </Button>
          </div>
        </div>

        <Separator className="bg-stone-100" />

        {/* Bottom Row: Search & Food Type Filter */}
        <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
          {/* Search Box */}
          <div className="relative w-full max-w-sm">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 h-3.5 w-3.5 text-slate-400" />
            <Input
              type="text"
              placeholder="Search dish name, ingredients, or category..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="pl-8 text-xs h-9 bg-stone-50/50"
            />
            {searchQuery && (
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={() => setSearchQuery("")}
                className="absolute right-1 top-1/2 -translate-y-1/2 h-7 w-7 text-slate-400 hover:text-slate-600 p-0"
              >
                <FiX className="h-3 w-3" />
              </Button>
            )}
          </div>

          {/* Veg / Non-Veg Quick Filter */}
          <div className="flex items-center gap-1.5 self-start sm:self-auto">
            <span className="text-[11px] font-bold text-slate-400 uppercase tracking-wider mr-1">
              Type:
            </span>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setTypeFilter("all")}
              className={`h-auto rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                typeFilter === "all"
                  ? "bg-slate-900 text-white hover:bg-slate-900 hover:text-white"
                  : "bg-stone-100 text-slate-600 hover:bg-stone-200/70 hover:text-slate-900"
              }`}
            >
              All
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setTypeFilter("veg")}
              className={`h-auto flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                typeFilter === "veg"
                  ? "bg-emerald-600 text-white hover:bg-emerald-600 hover:text-white"
                  : "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
              Veg
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => setTypeFilter("non-veg")}
              className={`h-auto flex items-center gap-1 rounded-lg px-2.5 py-1 text-xs font-semibold transition cursor-pointer ${
                typeFilter === "non-veg"
                  ? "bg-red-600 text-white hover:bg-red-600 hover:text-white"
                  : "bg-red-50 text-red-700 hover:bg-red-100 hover:text-red-800"
              }`}
            >
              <span className="h-1.5 w-1.5 rounded-full bg-red-400" />
              Non-Veg
            </Button>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
