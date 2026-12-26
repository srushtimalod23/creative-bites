import { Check, Lock } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import OfferCard from "./OfferCard";

export default function OffersGrid({
  offers = [],
  copiedCode,
  onCopyCode,
  onClaimOffer,
}) {
  const unlockedCount = offers.slice(0, 3).length;
  const lockedCount = Math.max(0, offers.length - 3);

  return (
    <section
      id="offers-list"
      className="relative overflow-hidden border-b border-stone-200 bg-white"
    >
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8 lg:py-10">
        {/* Section Header */}
        <div className="mb-8 flex flex-col gap-2.5 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="mb-1.5 text-[11px] font-bold uppercase tracking-[0.18em] text-orange-500">
              Today's deals
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-slate-950 sm:text-3xl">
              Pick your favorite deal
            </h2>
            <p className="mt-1.5 max-w-xl text-sm leading-5 text-slate-500">
              Choose an offer, copy the code, and enjoy more value on your next
              order.
            </p>
          </div>

          {/* Unlocked / Locked Status Pill */}
          <Badge
            variant="outline"
            className="hidden h-auto items-center gap-2 rounded-full border-stone-200 bg-stone-50 px-3 py-1.5 text-[11px] font-medium text-slate-500 shadow-none hover:bg-stone-50 sm:inline-flex"
          >
            <span className="inline-flex items-center gap-1 font-semibold text-emerald-600">
              <Check className="size-3" /> {unlockedCount} Unlocked
            </span>
            <span className="text-stone-300">•</span>
            <span className="inline-flex items-center gap-1 text-slate-500">
              <Lock className="size-3 text-slate-400" /> {lockedCount} Locked
            </span>
          </Badge>
        </div>

        {/* Offers Cards Grid */}
        {offers.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-stone-200 bg-stone-50/70 px-6 py-12 text-center">
            <p className="text-base font-bold text-slate-800">No live offers right now</p>
            <p className="mt-1 text-xs text-slate-500">
              New promotional deals created in the admin portal will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {offers.map((offer, index) => {
              const isLocked = index >= 3;
              const copied = copiedCode === offer.code;

              return (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  index={index}
                  isLocked={isLocked}
                  copied={copied}
                  onCopyCode={onCopyCode}
                  onClaimOffer={onClaimOffer}
                />
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

