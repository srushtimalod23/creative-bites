import React from "react";
import { FiTag } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import OfferCard from "./OfferCard";

export default function OffersGrid({
  filteredOffers,
  copiedCode,
  onCopy,
  onToggleStatus,
  onToggleFeatured,
  onEdit,
  onDelete,
  onOpenCreateModal,
}) {
  if (filteredOffers.length === 0) {
    return (
      <div className="rounded-2xl border border-dashed border-stone-200 bg-white p-12 text-center shadow-xs">
        <FiTag className="mx-auto size-12 text-stone-300" />
        <h3 className="mt-3 text-base font-bold text-slate-800">No Offers Found</h3>
        <p className="mt-1 text-xs text-slate-500">
          No offers match your search or filter criteria. Try clearing your filters or create a new deal.
        </p>
        <Button
          type="button"
          onClick={onOpenCreateModal}
          className="mt-4 cursor-pointer rounded-xl bg-orange-500 px-4 py-2 text-xs font-bold text-white hover:bg-orange-600"
        >
          + Create New Offer
        </Button>
      </div>
    );
  }

  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {filteredOffers.map((offer) => (
        <OfferCard
          key={offer.id}
          offer={offer}
          copiedCode={copiedCode}
          onCopy={onCopy}
          onToggleStatus={onToggleStatus}
          onToggleFeatured={onToggleFeatured}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
