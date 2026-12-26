import React from "react";
import {
  FiClock,
  FiCheck,
  FiX,
  FiEdit2,
  FiTrash2,
  FiMoreVertical,
} from "react-icons/fi";
import { Card, CardContent, CardTitle, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function DishCard({
  dish,
  onToggleStock,
  activeActionMenuDishId,
  setActiveActionMenuDishId,
  onOpenEditDish,
  onDeleteItem,
}) {
  const isOutOfStock = dish.inStock === false;

  return (
    <Card
      className={`group rounded-xl border border-stone-200/80 bg-white p-0 shadow-xs transition-all duration-200 hover:border-orange-200 hover:shadow-md ${
        isOutOfStock ? "opacity-75" : ""
      }`}
    >
      {/* Dish Image - Flush with top edge, rounded top corners */}
      <div className="relative h-48 w-full overflow-hidden rounded-t-xl bg-stone-100">
        <img
          src={dish.image}
          alt={dish.name}
          className={`h-full w-full object-cover transition-transform duration-300 ${
            isOutOfStock ? "grayscale" : "group-hover:scale-105"
          }`}
        />

        {/* Veg / Non-Veg Badge */}
        <div className="absolute top-2.5 left-2.5 flex items-center gap-1.5">
          <span
            className={`flex h-4.5 w-4.5 items-center justify-center rounded-md border bg-white p-0.5 shadow-xs ${
              dish.type === "veg" ? "border-emerald-500" : "border-red-500"
            }`}
          >
            <span
              className={`h-2 w-2 rounded-full ${
                dish.type === "veg" ? "bg-emerald-500" : "bg-red-500"
              }`}
            />
          </span>
          {dish.popular && (
            <Badge className="bg-orange-500 text-[10px] font-bold text-white border-none shadow-xs">
              Popular
            </Badge>
          )}
        </div>

        {/* Prep Time */}
        <Badge
          variant="secondary"
          className="absolute bottom-2.5 right-2.5 flex items-center gap-1 rounded-md bg-black/65 px-2 py-0.5 text-[10px] font-semibold text-white backdrop-blur-xs border-none shadow-none font-normal"
        >
          <FiClock className="h-3 w-3" />
          <span>{dish.time || "15-20 min"}</span>
        </Badge>

        {/* Sold Out Banner */}
        {isOutOfStock && (
          <div className="absolute inset-0 flex items-center justify-center bg-black/40 backdrop-blur-[1px]">
            <Badge className="rounded-lg bg-red-600 px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow-md border-none">
              Sold Out
            </Badge>
          </div>
        )}
      </div>

      {/* Dish Body - Tight, crisp padding */}
      <CardContent className="p-3.5 space-y-2">
        <div className="flex items-start justify-between gap-2">
          <CardTitle className="font-bold text-slate-900 text-sm line-clamp-1 group-hover:text-orange-600 transition-colors">
            {dish.name}
          </CardTitle>
        </div>

        <CardDescription className="text-xs text-slate-500 line-clamp-2 leading-relaxed min-h-8">
          {dish.description}
        </CardDescription>

        <Separator className="bg-stone-100 mt-2" />

        {/* Price & Actions Row */}
        <div className="pt-2 flex items-center justify-between">
          <p className="text-base font-black text-slate-900">
            ₹{dish.price}
          </p>

          <div className="flex items-center gap-1.5">
            {/* Stock Toggle Button */}
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onToggleStock(dish.id)}
              className={`h-auto flex items-center gap-1 rounded-lg px-2.5 py-1 text-[11px] font-semibold transition cursor-pointer ${
                !isOutOfStock
                  ? "bg-emerald-50 text-emerald-700 hover:bg-emerald-100 hover:text-emerald-800"
                  : "bg-red-50 text-red-600 hover:bg-red-100 hover:text-red-700"
              }`}
              title={!isOutOfStock ? "Click to mark Sold Out" : "Click to mark In Stock"}
            >
              {!isOutOfStock ? (
                <>
                  <FiCheck className="h-3 w-3" /> In Stock
                </>
              ) : (
                <>
                  <FiX className="h-3 w-3" /> Sold Out
                </>
              )}
            </Button>

            {/* Three Dots Action Menu */}
            <div className="relative dish-actions-menu">
              <Button
                type="button"
                variant="ghost"
                size="icon"
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveActionMenuDishId(
                    activeActionMenuDishId === dish.id ? null : dish.id
                  );
                }}
                className={`h-7 w-7 rounded-lg transition cursor-pointer p-0 ${
                  activeActionMenuDishId === dish.id
                    ? "bg-stone-200 text-slate-900 shadow-xs"
                    : "text-slate-500 hover:bg-stone-100 hover:text-slate-900"
                }`}
                title="More options"
              >
                <FiMoreVertical className="h-4 w-4" />
              </Button>

              {/* Dropdown Menu */}
              {activeActionMenuDishId === dish.id && (
                <Card className="absolute right-0 bottom-full mb-1.5 z-40 w-32 rounded-xl border border-stone-200 bg-white p-1 shadow-lg animate-in fade-in zoom-in-95 duration-100 gap-0">
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveActionMenuDishId(null);
                      onOpenEditDish(dish);
                    }}
                    className="h-auto flex w-full items-center justify-start gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-slate-700 hover:bg-stone-100 hover:text-slate-900 transition cursor-pointer text-left"
                  >
                    <FiEdit2 className="h-3.5 w-3.5 text-slate-500 shrink-0" />
                    <span>Edit</span>
                  </Button>

                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={(e) => {
                      e.stopPropagation();
                      setActiveActionMenuDishId(null);
                      onDeleteItem(dish.id);
                    }}
                    className="h-auto flex w-full items-center justify-start gap-2 rounded-lg px-2.5 py-1.5 text-xs font-semibold text-red-600 hover:bg-red-50 hover:text-red-700 transition cursor-pointer text-left"
                  >
                    <FiTrash2 className="h-3.5 w-3.5 text-red-500 shrink-0" />
                    <span>Delete</span>
                  </Button>
                </Card>
              )}
            </div>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}
