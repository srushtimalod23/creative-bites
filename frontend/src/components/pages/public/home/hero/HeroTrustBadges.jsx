import { Clock3, UtensilsCrossed, ShieldCheck } from "lucide-react";
import { heroTrustFeatures } from "@/data/heroData";

const TRUST_ICON_MAP = {
  clock: Clock3,
  utensils: UtensilsCrossed,
  shield: ShieldCheck,
};

export default function HeroTrustBadges({ features }) {
  const list = features?.length ? features : heroTrustFeatures;

  return (
    <div className="mt-6 grid grid-cols-1 gap-4 border-t border-stone-200 pt-5 sm:flex sm:flex-wrap sm:items-center sm:gap-x-6 sm:gap-y-3">
      {list.map((item, index) => {
        const Icon =
          typeof item.icon === "string"
            ? TRUST_ICON_MAP[item.icon] || Clock3
            : item.icon || Clock3;
        const isLast = index === list.length - 1;

        return (
          <div key={item.id} className="contents">
            <div
              className={`items-center gap-2.5 ${
                item.hideBelowXl ? "hidden xl:flex" : "flex"
              }`}
            >
              <div
                className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${item.bgClass} ${item.textClass}`}
              >
                <Icon
                  size={16}
                  {...(item.fillIcon ? { fill: "currentColor" } : {})}
                />
              </div>

              <div>
                <p className="text-xs font-black text-slate-900">
                  {item.title}
                </p>
                <p className="text-[10px] font-medium text-slate-400">
                  {item.subtitle}
                </p>
              </div>
            </div>

            {!isLast && (
              <div
                className={`hidden h-8 w-px bg-stone-200 ${
                  index === 0 ? "sm:block" : "xl:block"
                }`}
              />
            )}
          </div>
        );
      })}
    </div>
  );
}
