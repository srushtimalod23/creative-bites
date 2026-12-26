import { ArrowRight, Utensils } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function HeroActionButtons({
  onOrderNow,
  primaryText = "Order Now",
  secondaryText = "Explore Menu",
}) {
  return (
    <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
      <Button
        type="button"
        onClick={onOrderNow}
        className="group inline-flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-5 py-3 text-sm font-bold text-white shadow-lg shadow-orange-500/20 transition-all duration-300 hover:-translate-y-0.5 hover:bg-orange-600 sm:w-auto"
      >
        {primaryText}
        <ArrowRight
          size={16}
          className="transition-transform duration-300 group-hover:translate-x-1"
        />
      </Button>

      <Button
        type="button"
        onClick={onOrderNow}
        className="inline-flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-stone-200 bg-white px-5 py-3 text-sm font-bold text-slate-700 transition-all duration-300 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500 sm:w-auto"
      >
        <Utensils size={16} />
        {secondaryText}
      </Button>
    </div>
  );
}
