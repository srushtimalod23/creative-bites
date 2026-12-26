import { Heart, UtensilsCrossed } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import FoodCard from "@/components/pages/public/food/FoodCard";

export default function FavoritesSection({
  favorites,
  cart,
  setCart,
  onAddToCart,
  onOrder,
  onToggleFavorite,
  onNavigateHome,
}) {
  return (
    <div className="space-y-4">
      <div>
        <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
          Saved Favorite Dishes
        </h2>
        <p className="text-xs text-slate-500 sm:text-sm">
          All your hand-picked cravings saved in one convenient place.
        </p>
      </div>

      {favorites.length === 0 ? (
        <Card className="rounded-2xl border border-stone-200 bg-white p-7 sm:p-8 text-center shadow-sm">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-orange-50 text-orange-500">
            <Heart size={28} />
          </div>
          <h3 className="mt-4 text-lg font-bold text-slate-900">
            No favorite dishes saved yet
          </h3>
          <p className="mt-1 text-xs text-slate-500">
            Browse our menu and click the heart icon on any food item to save
            your top cravings here!
          </p>
          <Button
            type="button"
            onClick={onNavigateHome}
            className="mt-5 inline-flex h-10 cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-5 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
          >
            <UtensilsCrossed size={14} />
            <span>Explore Delicious Menu</span>
          </Button>
        </Card>
      ) : (
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {favorites.map((food) => (
            <FoodCard
              key={food.id}
              food={food}
              cart={cart}
              setCart={setCart}
              onAddToCart={onAddToCart}
              onOrder={onOrder}
              isFavorite={true}
              onToggleFavorite={onToggleFavorite}
            />
          ))}
        </div>
      )}
    </div>
  );
}
