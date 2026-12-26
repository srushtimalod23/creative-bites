import { useState, useEffect } from "react";
import { motion } from "framer-motion";
import {
  Sparkles,
  Dices,
  RotateCw,
  ShoppingBag,
  Clock,
  Check,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { fetchMenuItems } from "@/lib/api";

const moods = [
  { id: "comfort", label: "Cheesy Comfort", emoji: "🧀", filter: (i) => i.category === "pizza" },
  { id: "spicy", label: "Fiery Kick", emoji: "🌶️", filter: (i) => i.type === "non-veg" },
  { id: "sweet", label: "Sweet Tooth", emoji: "🍫", filter: (i) => i.category === "dessert" || i.category === "drinks" },
  { id: "quick", label: "Quick Bite", emoji: "⚡", filter: (i) => i.category === "burger" },
  { id: "all", label: "Surprise Me", emoji: "✨", filter: () => true },
];

export default function CravingRoulette({ onAddToCart, openCart }) {
  const [menuList, setMenuList] = useState([]);
  const [selectedMood, setSelectedMood] = useState("all");
  const [isSpinning, setIsSpinning] = useState(false);
  const [selectedFood, setSelectedFood] = useState(null);
  const [spinCount, setSpinCount] = useState(0);
  const [addedToast, setAddedToast] = useState(false);

  useEffect(() => {
    fetchMenuItems({ inStock: true })
      .then((items) => {
        setMenuList(items);
        if (items.length > 0) setSelectedFood(items[0]);
      })
      .catch(() => {});
  }, []);

  const handleSpin = () => {
    if (isSpinning || menuList.length === 0) return;
    setIsSpinning(true);
    setAddedToast(false);

    const moodObj = moods.find((m) => m.id === selectedMood) || moods[4];
    const candidateList = menuList.filter(moodObj.filter);
    const pool = candidateList.length > 0 ? candidateList : menuList;

    let iterations = 0;
    const maxIterations = 14;
    const interval = setInterval(() => {
      const randomIdx = Math.floor(Math.random() * pool.length);
      setSelectedFood(pool[randomIdx]);
      iterations++;

      if (iterations >= maxIterations) {
        clearInterval(interval);
        // Final choice (ensure variation if possible)
        const finalItem = pool[Math.floor(Math.random() * pool.length)];
        setSelectedFood(finalItem);
        setIsSpinning(false);
        setSpinCount((c) => c + 1);
      }
    }, 90);
  };

  const handleOrder = () => {
    if (onAddToCart && selectedFood) {
      onAddToCart(selectedFood);
      setAddedToast(true);
      if (openCart) openCart();
      setTimeout(() => setAddedToast(false), 2500);
    }
  };

  return (
    <Card className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm">
      <CardHeader className="border-b border-stone-100 bg-stone-50/50 pb-4">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/20">
              <Dices size={18} />
            </div>
            <div>
              <CardTitle className="text-base font-black text-slate-900 sm:text-lg">
                Craving Roulette & Mood Decider
              </CardTitle>
              <CardDescription className="text-xs text-slate-500">
                Can't decide what to eat right now? Select your mood and let fate choose your feast!
              </CardDescription>
            </div>
          </div>

          <Badge className="w-fit border-amber-300 bg-amber-50 text-[10px] font-bold text-amber-800">
            <Sparkles size={11} className="mr-1 text-amber-600" />
            Zero Decision Fatigue
          </Badge>
        </div>
      </CardHeader>

      <CardContent className="p-6">
        {/* Mood Pill Selector */}
        <div>
          <span className="block text-xs font-bold text-slate-700">1. Pick Your Current Craving Vibe:</span>
          <div className="mt-2 flex flex-wrap gap-2">
            {moods.map((m) => (
              <Button
                key={m.id}
                type="button"
                variant={selectedMood === m.id ? "default" : "outline"}
                onClick={() => setSelectedMood(m.id)}
                className={`flex h-8 items-center gap-1.5 rounded-xl px-3 text-xs font-bold transition ${
                  selectedMood === m.id
                    ? "bg-orange-500 text-white shadow-md shadow-orange-500/20 hover:bg-orange-600"
                    : "border-stone-200 text-slate-600 hover:border-orange-200 hover:bg-orange-50/50 hover:text-orange-600"
                }`}
              >
                <span>{m.emoji}</span>
                <span>{m.label}</span>
              </Button>
            ))}
          </div>
        </div>

        {/* Roulette Display Box */}
        <div className="mt-5 rounded-2xl border-2 border-dashed border-orange-200 bg-linear-to-b from-orange-50/40 via-white to-amber-50/30 p-5">
          {!selectedFood ? (
            <p className="py-6 text-center text-xs font-semibold text-slate-500">
              No dishes available in the menu yet. Add dishes from the Admin Portal to spin!
            </p>
          ) : (
          <div className="flex flex-col items-center gap-5 sm:flex-row sm:items-center sm:justify-between">
            {/* Food Card Preview */}
            <div className="flex flex-1 items-center gap-4">
              <motion.div
                key={selectedFood?.id}
                animate={isSpinning ? { scale: [0.95, 1.05, 0.95], rotate: [0, 2, -2, 0] } : { scale: 1, rotate: 0 }}
                transition={{ duration: 0.15, repeat: isSpinning ? Infinity : 0 }}
                className="relative flex h-24 w-24 shrink-0 items-center justify-center overflow-hidden rounded-2xl border-2 border-white bg-white shadow-lg sm:h-28 sm:w-28"
              >
                <img
                  src={selectedFood?.image}
                  alt={selectedFood?.name}
                  className="h-full w-full object-cover"
                />
                {selectedFood?.popular && (
                  <Badge className="absolute top-1 left-1 border-none bg-orange-500 px-1.5 py-0.5 text-[8px] font-black text-white">
                    HOT
                  </Badge>
                )}
              </motion.div>

              <div className="min-w-0">
                <div className="flex items-center gap-2">
                  <Badge variant="outline" className="border-orange-200 bg-white text-[10px] font-bold text-orange-600">
                    {selectedFood?.category?.toUpperCase()}
                  </Badge>
                  <span className="flex items-center gap-1 text-[11px] text-slate-400">
                    <Clock size={11} />
                    <span>{selectedFood?.time}</span>
                  </span>
                </div>

                <h4 className="mt-1 text-base font-black text-slate-900 sm:text-lg">
                  {selectedFood?.name}
                </h4>
                <p className="mt-0.5 line-clamp-1 text-xs text-slate-500 max-w-sm">
                  {selectedFood?.description}
                </p>

                <div className="mt-2 flex items-baseline gap-2">
                  <span className="font-mono text-lg font-black text-orange-600">
                    ₹{selectedFood?.price}
                  </span>
                  <span className="text-[10px] text-emerald-600 font-semibold">
                    ✓ Freshly Prepared
                  </span>
                </div>
              </div>
            </div>

            {/* Actions: Spin Button & Order Button */}
            <div className="flex w-full flex-col gap-2.5 sm:w-auto sm:items-end">
              <Button
                type="button"
                onClick={handleSpin}
                disabled={isSpinning}
                className="flex h-11 w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 text-xs font-bold text-white shadow-lg shadow-orange-500/25 transition hover:bg-orange-600 disabled:opacity-75 sm:w-auto"
              >
                <RotateCw size={15} className={isSpinning ? "animate-spin" : ""} />
                <span>{isSpinning ? "Spinning Flavors..." : spinCount === 0 ? "Spin Roulette" : "Spin Again"}</span>
              </Button>

              <Button
                type="button"
                variant="outline"
                onClick={handleOrder}
                disabled={isSpinning}
                className="flex h-10 w-full cursor-pointer items-center justify-center gap-1.5 rounded-xl border-stone-200 bg-white px-4 text-xs font-bold text-slate-800 transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-600 sm:w-auto"
              >
                {addedToast ? (
                  <>
                    <Check size={14} className="text-emerald-500" />
                    <span className="text-emerald-600">Added to Cart!</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag size={14} className="text-orange-500" />
                    <span>Add to Order Now</span>
                  </>
                )}
              </Button>
            </div>
          </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
