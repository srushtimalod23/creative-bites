import { useState, useEffect, useCallback } from "react";
import { decorateOfferForUi } from "@/data/offersData";
import { fetchOffers } from "@/lib/api";
import { useOffers } from "@/hooks/useOffers";
import OffersHero from "@/components/pages/public/offers/OffersHero";
import OffersGrid from "@/components/pages/public/offers/OffersGrid";
import OffersBottomCta from "@/components/pages/public/offers/OffersBottomCta";

export default function Offers() {
  const { copiedCode, handleCopyCode, handleClaimOffer } = useOffers();
  const [offersList, setOffersList] = useState([]);

  const loadOffers = useCallback(async () => {
    try {
      const items = await fetchOffers({ status: "active" });
      setOffersList(items.map(decorateOfferForUi));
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

  return (
    <div className="overflow-x-hidden bg-stone-50 text-slate-900">
      <main>
        {/* HERO SECTION */}
        <OffersHero />

        {/* OFFERS LIST & GRID SECTION */}
        <OffersGrid
          offers={offersList}
          copiedCode={copiedCode}
          onCopyCode={handleCopyCode}
          onClaimOffer={handleClaimOffer}
        />

        {/* BOTTOM CTA SECTION */}
        <OffersBottomCta onClaimOffer={handleClaimOffer} />
      </main>
    </div>
  );
}
