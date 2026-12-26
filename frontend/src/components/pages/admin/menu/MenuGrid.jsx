import React from "react";
import { FiPlus, FiSearch } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import DishCard from "./DishCard";

export default function MenuGrid({
  filteredItems,
  searchQuery,
  onClearSearch,
  onOpenAddDish,
  onToggleStock,
  activeActionMenuDishId,
  setActiveActionMenuDishId,
  onOpenEditDish,
  onDeleteItem,
}) {
  if (filteredItems.length === 0) {
    return (
      <Card className="flex flex-col items-center justify-center border-stone-200/80 bg-white p-12 text-center shadow-xs">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
          <FiSearch className="h-6 w-6" />
        </div>
        <h3 className="mt-3 text-base font-bold text-slate-900">No dishes found</h3>
        <p className="mt-1 text-xs text-slate-500 max-w-sm">
          {searchQuery
            ? `No dishes matching "${searchQuery}". Try a different keyword or category.`
            : "No dishes added to this category yet. Click Add Menu Item to add delicious dishes!"}
        </p>
        <div className="mt-4 flex items-center gap-2">
          {searchQuery && (
            <Button
              variant="outline"
              size="sm"
              onClick={onClearSearch}
              className="text-xs"
            >
              Clear Search
            </Button>
          )}
          <Button
            size="sm"
            onClick={onOpenAddDish}
            className="bg-orange-500 text-xs font-bold text-white hover:bg-orange-600"
          >
            <FiPlus className="mr-1 h-3.5 w-3.5" />
            Add Menu Item
          </Button>
        </div>
      </Card>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-3">
      {filteredItems.map((dish) => (
        <DishCard
          key={dish.id}
          dish={dish}
          onToggleStock={onToggleStock}
          activeActionMenuDishId={activeActionMenuDishId}
          setActiveActionMenuDishId={setActiveActionMenuDishId}
          onOpenEditDish={onOpenEditDish}
          onDeleteItem={onDeleteItem}
        />
      ))}
    </div>
  );
}
