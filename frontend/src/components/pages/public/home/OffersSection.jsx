import { useState, useEffect, useCallback } from "react";
import { decorateOfferForUi } from "@/data/offersData";
import { fetchOffers } from "@/lib/api";
import { useSiteContent } from "@/hooks/useSiteContent";
import OffersHeader from "./offers/OffersHeader";
import OfferCard from "./offers/OfferCard";
import OfferDetailsDialog from "./offers/OfferDetailsDialog";

export default function OffersSection() {
  const [offers, setOffers] = useState([]);
  const [selectedOffer, setSelectedOffer] = useState(null);
  const [applied, setApplied] = useState(false);
  const siteContent = useSiteContent();
  const offersContent = siteContent?.offersSection;

  const loadOffers = useCallback(async () => {
    try {
      const featured = await fetchOffers({ status: "active", featured: true });
      const list =
        featured.length > 0
          ? featured
          : (await fetchOffers({ status: "active" })).slice(0, 3);
      setOffers(list.map(decorateOfferForUi));
    } catch {
      // Keep empty list on error
    }
  }, []);

  useEffect(() => {
    loadOffers();
    window.addEventListener("cravebite_offers_updated", loadOffers);
    return () => {
      window.removeEventListener("cravebite_offers_updated", loadOffers);
    };
  }, [loadOffers]);

  // Open selected offer details
  const handleClaim = (offer) => {
    setSelectedOffer(offer);
    setApplied(false);
  };

  // Apply selected offer
  const handleApplyOffer = () => {
    setApplied(true);
  };

  // Close offer details dialog
  const handleOfferDialogChange = (open) => {
    if (!open) {
      setSelectedOffer(null);
      setApplied(false);
    }
  };

  return (
    <>
      <section
        id="offers"
        className="relative w-full overflow-hidden bg-stone-50 px-4 py-8 sm:px-6 sm:py-10 md:px-8 md:py-12 lg:px-10 lg:py-14 xl:py-16"
      >
        {/* Background decoration */}
        <div className="pointer-events-none absolute -left-24 top-8 h-48 w-48 rounded-full bg-orange-100/50 blur-3xl sm:-left-32 sm:top-10 sm:h-64 sm:w-64 md:h-72 md:w-72 lg:h-80 lg:w-80" />
        <div className="pointer-events-none absolute -right-24 bottom-0 h-56 w-56 rounded-full bg-orange-50/80 blur-3xl sm:-right-32 sm:h-72 sm:w-72 md:h-80 md:w-80 lg:h-96 lg:w-96" />

        <div className="relative mx-auto w-full max-w-7xl">
          {/* Section Header */}
          <OffersHeader offersContent={offersContent} />

          {/* Offer Cards */}
          {offers.length === 0 ? (
            <div className="mt-6 rounded-2xl border border-dashed border-stone-200 bg-white px-6 py-10 text-center sm:mt-8">
              <p className="text-sm font-bold text-slate-800">
                {offersContent?.emptyTitle || "No featured offers live right now"}
              </p>
              <p className="mt-1 text-xs text-slate-500">
                {offersContent?.emptyDescription ||
                  "Create and pin an active offer in the Admin Portal to feature it here."}
              </p>
            </div>
          ) : (
            <div className="mt-6 grid grid-cols-1 gap-4 sm:mt-8 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 lg:gap-6 xl:gap-7">
              {offers.map((offer, index) => (
                <OfferCard
                  key={offer.id}
                  offer={offer}
                  index={index}
                  onClaim={handleClaim}
                />
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Selected Offer Details Dialog */}
      <OfferDetailsDialog
        selectedOffer={selectedOffer}
        applied={applied}
        onOpenChange={handleOfferDialogChange}
        onApply={handleApplyOffer}
      />
    </>
  );
}
