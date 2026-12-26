import { useEffect, useState, useCallback } from "react";
import { Search, Sparkles, Utensils, X } from "lucide-react";

import { fetchMenuCategories, fetchMenuItems } from "@/lib/api";
import { useSiteContent } from "@/hooks/useSiteContent";
import { categories as defaultCategories } from "@/data/foodData";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import CategoryFilter from "./CategoryFilter";
import FoodCard from "../food/FoodCard";

export default function MenuSection({
  onAddToCart,
  onOrder,
  cart,
  setCart,
  favorites,
  onToggleFavorite,
  searchQuery = "",
  onClearSearch,
}) {
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [foodList, setFoodList] = useState([]);
  const [categoryList, setCategoryList] = useState(defaultCategories);
  const [loading, setLoading] = useState(true);
  const siteContent = useSiteContent();
  const menuContent = siteContent?.menuSection;

  const loadMenu = useCallback(async () => {
    try {
      const [cats, items] = await Promise.all([
        fetchMenuCategories(),
        fetchMenuItems(),
      ]);
      setCategoryList(cats.length ? cats : defaultCategories);
      setFoodList(items);
    } catch {
      // Keep empty state on transient fetch error
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadMenu();
    window.addEventListener("cravebite_menu_updated", loadMenu);
    return () => {
      window.removeEventListener("cravebite_menu_updated", loadMenu);
    };
  }, [loadMenu]);

  const normalizedSearch = searchQuery.trim().toLowerCase();

  const filteredFood = foodList.filter((food) => {
    const matchesCategory =
      selectedCategory === "all" || food.category === selectedCategory;

    const matchesSearch =
      !normalizedSearch ||
      food.name.toLowerCase().includes(normalizedSearch) ||
      (food.description && food.description.toLowerCase().includes(normalizedSearch)) ||
      (food.category && food.category.toLowerCase().includes(normalizedSearch));

    return matchesCategory && matchesSearch;
  });

  const handleClearSearch = () => {
    if (onClearSearch) {
      onClearSearch();
    }
  };

  return (
    <section
      id="menu"
      className="relative scroll-mt-24 overflow-hidden bg-white px-4 py-8 sm:px-6 sm:py-10 md:px-8 lg:px-10 lg:py-12 xl:py-14"
    >
      {/* Background */}
      <div className="pointer-events-none absolute -right-32 top-16 h-56 w-56 rounded-full bg-orange-50/70 blur-3xl sm:-right-40 sm:h-80 sm:w-80 lg:top-20" />

      <div className="pointer-events-none absolute -left-32 bottom-16 h-56 w-56 rounded-full bg-stone-100/70 blur-3xl sm:-left-40 sm:h-80 sm:w-80" />

      <div className="relative mx-auto w-full max-w-7xl">
        {/* =========================
            HEADING
        ========================== */}
        <div className="flex flex-col gap-5 sm:gap-7">
          <div className="max-w-3xl">
            {/* Badge */}
            <Badge className="mb-3 inline-flex h-auto items-center gap-1.5 rounded-full border border-orange-100 bg-orange-50 px-3 py-1.5 text-[9px] font-extrabold uppercase tracking-[0.16em] text-orange-600 sm:mb-5 sm:gap-2 sm:px-3.5 sm:text-xs">
              <Sparkles size={12} className="shrink-0 sm:h-3.25 sm:w-3.25" />
              {menuContent?.badge || "Explore our menu"}
            </Badge>

            {/* Heading */}
            <h2 className="text-[2.15rem] font-black leading-[1.02] tracking-[-0.035em] text-slate-950 sm:text-5xl md:text-[3.4rem] lg:text-6xl">
              {menuContent?.headingPrefix || "Find your favorite"}
              <span className="block text-orange-500">
                {menuContent?.headingHighlight || "flavor."}
              </span>
            </h2>

            {/* Description */}
            <p className="mt-3 max-w-2xl text-[12px] leading-5.5 text-slate-500 sm:mt-5 sm:text-base sm:leading-7 lg:text-lg">
              {menuContent?.description ||
                "From crispy pizzas to juicy burgers and sweet treats, discover something delicious for every craving."}
            </p>
          </div>
        </div>

        {/* =========================
            SEARCH RESULT
        ========================== */}
        {normalizedSearch && (
          <Card className="mt-5 flex flex-col gap-2.5 rounded-2xl border border-orange-100 bg-orange-50/70 px-3 py-3 ring-0 sm:mt-8 sm:flex-row sm:items-center sm:justify-between sm:gap-3 sm:px-4">
            <div className="flex min-w-0 items-center gap-2.5">
              <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-white text-orange-500 shadow-sm sm:h-9 sm:w-9">
                <Search size={15} />
              </div>

              <p className="min-w-0 truncate text-xs text-slate-600 sm:text-sm">
                Results for{" "}
                <span className="font-black text-slate-950">"{searchQuery}"</span>
              </p>
            </div>

            <Button
              type="button"
              onClick={handleClearSearch}
              className="flex h-auto w-fit cursor-pointer items-center gap-1.5 rounded-lg border-0 bg-transparent px-2.5 py-1.5 text-xs font-bold text-orange-600 shadow-none transition hover:bg-white sm:px-3"
            >
              <X size={14} />
              Clear
            </Button>
          </Card>
        )}

        {/* =========================
            CATEGORY FILTER
        ========================== */}
        <Card className="mt-5 rounded-2xl border border-slate-100 bg-slate-50/70 p-1.5 ring-0 sm:mt-6 sm:p-2">
          <CategoryFilter
            selectedCategory={selectedCategory}
            onCategoryChange={setSelectedCategory}
            categoriesList={categoryList}
          />
        </Card>

        {/* =========================
            COUNT
        ========================== */}
        <div className="mt-4 flex items-center justify-between gap-3 border-b border-slate-100 pb-3 sm:mt-5 sm:pb-4">
          <div className="flex min-w-0 items-center gap-2">
            <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-orange-50 text-orange-500 sm:h-9 sm:w-9 sm:rounded-xl">
              <Utensils size={15} />
            </div>

            <p className="text-xs text-slate-500 sm:text-sm">
              Showing{" "}
              <span className="font-black text-slate-950">{filteredFood.length}</span>{" "}
              dishes
            </p>
          </div>

          {/* Freshly prepared */}
          <Badge className="hidden shrink-0 h-auto items-center gap-2 rounded-full border-0 bg-emerald-50 px-3 py-1.5 text-[10px] font-bold uppercase tracking-wider text-emerald-600 sm:flex">
            <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" />
            {menuContent?.freshBadge || "Freshly prepared"}
          </Badge>
        </div>

        {/* =========================
            FOOD CARDS
        ========================== */}
        {loading ? (
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3 lg:gap-6">
            {[1, 2, 3].map((n) => (
              <div
                key={n}
                className="h-80 animate-pulse rounded-3xl border border-slate-100 bg-slate-100/80"
              />
            ))}
          </div>
        ) : filteredFood.length > 0 ? (
          <div className="mt-4 grid grid-cols-1 gap-4 sm:mt-6 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:gap-7">
            {filteredFood.map((food) => {
              const isFavorite = favorites.some((item) => item.id === food.id);

              return (
                <FoodCard
                  key={food.id}
                  food={food}
                  cart={cart}
                  setCart={setCart}
                  onAddToCart={onAddToCart}
                  onOrder={onOrder}
                  isFavorite={isFavorite}
                  onToggleFavorite={onToggleFavorite}
                />
              );
            })}
          </div>
        ) : (
          <Card className="mt-5 flex min-h-60 items-center justify-center rounded-3xl border border-dashed border-slate-200 bg-slate-50/80 px-4 py-4 ring-0 sm:mt-8 sm:min-h-72 sm:rounded-[2rem]">
            <div className="max-w-md px-2 text-center">
              <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-xl bg-orange-50 text-orange-500 sm:h-14 sm:w-14 sm:rounded-2xl">
                <Search size={20} className="sm:h-5.5 sm:w-5.5" />
              </div>

              <p className="mt-4 text-base font-black text-slate-900 sm:text-lg">
                {menuContent?.emptyTitle || "No dishes found"}
              </p>

              <p className="mt-1 text-xs leading-5 text-slate-500 sm:text-sm">
                {normalizedSearch
                  ? menuContent?.emptySearchDescription ||
                    "We couldn't find anything matching your search."
                  : menuContent?.emptyDescription ||
                    "No dishes are currently available in this category."}
              </p>

              {(selectedCategory !== "all" || normalizedSearch) && (
                <Button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("all");
                    if (onClearSearch) {
                      onClearSearch();
                    }
                  }}
                  className="mt-4 h-auto cursor-pointer rounded-xl bg-slate-950 px-4 py-2.5 text-xs font-bold text-white transition-all duration-300 hover:bg-orange-500 sm:mt-5"
                >
                  View all dishes
                </Button>
              )}
            </div>
          </Card>
        )}
      </div>
    </section>
  );
}
