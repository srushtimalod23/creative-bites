import React from "react";
import { FiPlus, FiExternalLink } from "react-icons/fi";
import { useNavigate } from "react-router-dom";
import { Button } from "@/components/ui/button";

export default function OffersHeader({ onOpenCreateModal }) {
  const navigate = useNavigate();

  return (
    <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
      <div>
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-orange-500" />
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500">
            Admin Promotions Control
          </p>
        </div>
        <h1 className="mt-1 text-2xl font-black tracking-tight text-slate-900 sm:text-3xl">
          Offers & Discount Deals
        </h1>
        <p className="mt-1 text-xs text-slate-500 sm:text-sm">
          Create coupon deals, set redemption limits, adjust customer caps, and publish deals to the live storefront.
        </p>
      </div>

      <div className="flex flex-wrap items-center gap-2 shrink-0">
        <Button
          type="button"
          variant="outline"
          onClick={() => navigate("/offers")}
          className="cursor-pointer rounded-xl border-stone-200 bg-white text-xs font-bold text-slate-700 hover:bg-orange-50 hover:text-orange-600 shadow-xs"
        >
          <FiExternalLink className="mr-1.5 size-3.5" />
          <span>View Public Storefront</span>
        </Button>

        <Button
          type="button"
          onClick={onOpenCreateModal}
          className="cursor-pointer rounded-xl bg-orange-500 px-4 py-2.5 text-xs font-extrabold text-white shadow-md shadow-orange-500/20 hover:bg-orange-600"
        >
          <FiPlus className="mr-1.5 size-4 stroke-[3]" />
          <span>+ Create New Offer</span>
        </Button>
      </div>
    </div>
  );
}
