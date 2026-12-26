"use client";

import { motion } from "framer-motion";
import { Clock3, Heart, Minus, Plus, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function FoodCard({
  food,
  cart = [],
  setCart,
  onAddToCart,
  onOrder,
  isFavorite,
  onToggleFavorite,
}) {
  const isOutOfStock = food.inStock === false;
  const foodType =
    food.type === "veg"
      ? { label: "Veg", dot: "bg-emerald-500", style: "border-emerald-200 bg-emerald-50 text-emerald-600" }
      : food.type === "non-veg"
        ? { label: "Non-Veg", dot: "bg-red-500", style: "border-red-200 bg-red-50 text-red-500" }
        : { label: "Vegan", dot: "bg-teal-500", style: "border-teal-200 bg-teal-50 text-teal-600" };

  /* Find this food inside cart */
  const cartItem = cart.find((item) => item.id === food.id);

  /* Current quantity */
  const quantity = cartItem?.quantity || 0;

  /* Increase / decrease quantity */
  const updateQuantity = (change) => {
    if (!setCart) return;

    setCart((currentCart) => {
      return currentCart
        .map((item) =>
          item.id === food.id
            ? { ...item, quantity: item.quantity + change }
            : item
        )
        .filter((item) => item.quantity > 0);
    });
  };

  /* Add food to cart */
  const handleAdd = () => {
    if (!onAddToCart) return;
    onAddToCart(food);
  };

  /* Order this food */
  const handleOrder = () => {
    if (!onOrder) return;
    onOrder(food);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.35, ease: "easeOut" }}
      className="h-full"
    >
      <Card className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-white py-0 shadow-sm transition-all duration-300 hover:-translate-y-1.5 hover:border-slate-200 hover:shadow-2xl hover:shadow-slate-900/10 sm:rounded-3xl">
        {/* Food Image */}
        <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
          <img
            src={food.image}
            alt={food.name}
            loading="lazy"
            className={`h-full w-full object-cover transition-transform duration-700 ease-out ${
              isOutOfStock ? "grayscale opacity-75" : "group-hover:scale-105"
            }`}
          />

          {isOutOfStock && (
            <div className="pointer-events-none absolute inset-0 flex items-center justify-center bg-black/35">
              <Badge className="rounded-lg border-0 bg-red-600 px-3 py-1 text-xs font-black uppercase tracking-wider text-white shadow-md">
                Sold Out
              </Badge>
            </div>
          )}

          {/* Image Overlay */}
          <div className="pointer-events-none absolute inset-0 bg-linear-to-t from-black/30 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

          {/* Popular Badge */}
          {food.popular && (
            <Badge className="absolute left-3 top-3 flex items-center gap-1 rounded-full border-0 bg-orange-500 px-2.5 py-1.5 text-[10px] font-bold text-white shadow-lg shadow-orange-500/20 sm:left-4 sm:top-4 sm:gap-1.5 sm:px-3 sm:text-xs">
              <Flame size={12} fill="currentColor" strokeWidth={2} className="sm:hidden" />
              <Flame size={13} fill="currentColor" strokeWidth={2} className="hidden sm:block" />
              Popular
            </Badge>
          )}

          {/* Favorite Button */}
          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={() => onToggleFavorite(food)}
            aria-label={isFavorite ? `Remove ${food.name} from favorites` : `Add ${food.name} to favorites`}
            aria-pressed={isFavorite}
            className={`absolute right-3 top-3 z-20 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border p-0 shadow-lg backdrop-blur-md transition-all duration-300 active:scale-90 sm:right-4 sm:top-4 sm:h-10 sm:w-10 ${
              isFavorite
                ? "border-orange-100 bg-orange-500 text-white shadow-orange-500/25 hover:bg-orange-500 hover:text-white"
                : "border-white/70 bg-white/90 text-slate-600 hover:scale-105 hover:bg-white hover:text-orange-500"
            }`}
          >
            <Heart size={16} strokeWidth={2} fill={isFavorite ? "currentColor" : "none"} className="size-4 sm:hidden" />
            <Heart size={17} strokeWidth={2} fill={isFavorite ? "currentColor" : "none"} className="size-4.5 hidden sm:block" />
          </Button>
        </div>

        {/* Content */}
        <div className="flex flex-1 flex-col p-3 sm:p-4">
          {/* Food Type + Time */}
          <div className="flex items-center justify-between gap-2 sm:gap-3">
            {/* Food Type */}
            <Badge className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide shadow-none hover:bg-inherit sm:gap-1.5 sm:px-2.5 sm:py-1 sm:text-[10px] ${foodType.style}`}>
              <span className={`h-1.5 w-1.5 rounded-full sm:h-2 sm:w-2 ${foodType.dot}`} />
              {foodType.label}
            </Badge>

            {/* Time */}
            <div className="flex shrink-0 items-center gap-1 text-[10px] font-medium text-slate-400 sm:gap-1.5 sm:text-xs">
              <Clock3 size={12} className="sm:hidden" />
              <Clock3 size={14} className="hidden sm:block" />
              <span>{food.time}</span>
            </div>
          </div>

          {/* Food Name */}
          <h3 className="mt-2.5 line-clamp-1 text-base font-extrabold tracking-tight text-slate-900 transition-colors duration-300 group-hover:text-orange-500 sm:mt-3 sm:text-lg">
            {food.name}
          </h3>

          {/* Description */}
          <p className="mt-1 line-clamp-2 min-h-8 text-xs leading-relaxed text-slate-500 sm:mt-1.5 sm:min-h-9 sm:text-xs">
            {food.description}
          </p>

          {/* Bottom Section */}
          <div className="mt-auto flex items-end justify-between gap-2 pt-3 sm:gap-3 sm:pt-3.5">
            {/* Price */}
            <div className="min-w-0">
              <p className="text-[9px] font-semibold uppercase tracking-wide text-slate-400 sm:text-[11px]">
                Starting from
              </p>
              <p className="mt-0.5 text-xl font-black tracking-tight text-slate-950 sm:text-2xl">
                ₹{food.price}
              </p>
            </div>

            {/* Buttons */}
            <div className="flex items-center gap-2">
              {quantity === 0 ? (
                <>
                  {/* Add Button */}
                  <Button
                    type="button"
                    disabled={isOutOfStock}
                    onClick={handleAdd}
                    className="relative z-30 h-10 cursor-pointer gap-1.5 rounded-xl bg-orange-500 px-3 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:gap-2 sm:px-4 sm:text-sm"
                  >
                    <Plus size={15} strokeWidth={2.5} className="size-3.75 sm:hidden" />
                    <Plus size={17} strokeWidth={2.5} className="size-4.25 hidden sm:block" />
                    Add
                  </Button>

                  {/* Order Button */}
                  <Button
                    type="button"
                    variant="outline"
                    disabled={isOutOfStock}
                    onClick={handleOrder}
                    className="relative z-30 h-10 cursor-pointer rounded-xl border border-orange-500 bg-white px-3 text-xs font-bold text-orange-500 shadow-sm transition-all duration-300 hover:bg-orange-50 hover:text-orange-500 active:scale-95 disabled:cursor-not-allowed disabled:opacity-50 sm:h-11 sm:px-4 sm:text-sm"
                  >
                    Order
                  </Button>
                </>
              ) : (
                <>
                  {/* QUANTITY CONTROLS */}
                  <div className="flex h-10 items-center overflow-hidden rounded-xl border border-orange-200 bg-orange-50 shadow-sm sm:h-11">
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => updateQuantity(-1)}
                      aria-label={`Decrease ${food.name} quantity`}
                      className="flex h-10 w-8 cursor-pointer items-center justify-center text-orange-600 transition hover:bg-orange-100 active:scale-95 sm:h-11 sm:w-10"
                    >
                      <Minus size={15} strokeWidth={2.5} className="sm:hidden" />
                      <Minus size={16} strokeWidth={2.5} className="hidden sm:block" />
                    </Button>

                    <span className="flex h-10 min-w-8 items-center justify-center border-x border-orange-200 px-1.5 text-xs font-black text-orange-600 sm:h-11 sm:min-w-9 sm:px-2 sm:text-sm">
                      {quantity}
                    </span>

                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => updateQuantity(1)}
                      aria-label={`Increase ${food.name} quantity`}
                      className="flex h-10 w-8 cursor-pointer items-center justify-center text-orange-600 transition hover:bg-orange-100 active:scale-95 sm:h-11 sm:w-10"
                    >
                      <Plus size={15} strokeWidth={2.5} className="sm:hidden" />
                      <Plus size={16} strokeWidth={2.5} className="hidden sm:block" />
                    </Button>
                  </div>

                  {/* Order Button */}
                  <Button
                    type="button"
                    onClick={handleOrder}
                    className="relative z-30 h-10 cursor-pointer rounded-xl bg-orange-500 px-3 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition-all duration-300 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/25 active:scale-95 sm:h-11 sm:px-4 sm:text-sm"
                  >
                    Order
                  </Button>
                </>
              )}
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
}