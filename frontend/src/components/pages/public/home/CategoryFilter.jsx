import { categories as defaultCategories } from "@/data/foodData";
import { Button } from "@/components/ui/button";
import { Utensils, Pizza, Beef, IceCreamBowl, CupSoda } from "lucide-react";

const CATEGORY_ICON_MAP = {
  all: Utensils,
  pizza: Pizza,
  burger: Beef,
  dessert: IceCreamBowl,
  drinks: CupSoda,
};

export default function CategoryFilter({
  selectedCategory,
  onCategoryChange,
  categoriesList = defaultCategories,
}) {
  return (
    <div className="w-full">
      <div className="flex w-full items-center gap-2 overflow-x-auto pb-2 scrollbar-none [&::-webkit-scrollbar]:hidden sm:gap-3 lg:justify-center lg:overflow-x-visible lg:pb-0">
        {categoriesList.map((category) => {
          const Icon = category.icon || CATEGORY_ICON_MAP[category.id];
          const isActive = selectedCategory === category.id;

          return (
            <Button
              key={category.id}
              type="button"
              onClick={() => onCategoryChange(category.id)}
              className={`group flex h-auto shrink-0 cursor-pointer items-center gap-2 rounded-full px-4 py-2.5 text-xs font-semibold whitespace-nowrap transition-all duration-200 active:scale-95 sm:gap-2.5 sm:px-5 sm:py-3 sm:text-sm ${
                isActive
                  ? "bg-orange-500 text-white shadow-md shadow-orange-500/20 hover:bg-orange-600 hover:text-white"
                  : "bg-white text-slate-600 ring-1 ring-slate-200 hover:bg-orange-50 hover:text-orange-600 hover:ring-orange-200"
              }`}
            >
              {typeof Icon === "string" ? (
                <span className="text-sm shrink-0 leading-none">{Icon}</span>
              ) : Icon ? (
                <Icon
                  size={16}
                  strokeWidth={2.2}
                  className={`shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-orange-500 group-hover:text-orange-600"
                  }`}
                />
              ) : (
                <Utensils
                  size={16}
                  strokeWidth={2.2}
                  className={`shrink-0 transition-colors duration-200 ${
                    isActive
                      ? "text-white"
                      : "text-orange-500 group-hover:text-orange-600"
                  }`}
                />
              )}

              <span>{category.name}</span>
            </Button>
          );
        })}
      </div>
    </div>
  );
}
