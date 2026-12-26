import React from "react";
import { FiShield } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { USER_LIMIT_OPTIONS } from "./offersConstants";

// Reusable limit threshold card using shadcn Card and Badge
function LimitFieldCard({ id, label, badgeText, badgeColor, input, helpText }) {
  return (
    <Card className="p-3.5 rounded-xl border border-stone-200 bg-white shadow-none ring-0 gap-0">
      <div className="flex items-center justify-between mb-1">
        <Label htmlFor={id} className="font-bold text-slate-800 text-xs cursor-pointer">
          {label}
        </Label>
        <Badge
          variant="secondary"
          className={`text-[10px] font-bold px-1.5 py-0.5 rounded border-none shadow-none font-normal ${badgeColor}`}
        >
          {badgeText}
        </Badge>
      </div>
      {input}
      <span className="text-[10px] text-slate-400 mt-1 block">{helpText}</span>
    </Card>
  );
}

export default function OfferLimitsTab({ formData, onFormChange }) {
  return (
    <div className="space-y-4 text-xs">
      <Card className="rounded-xl bg-orange-50/70 border border-orange-200 p-3 shadow-none ring-0 gap-0">
        <h4 className="font-bold text-orange-900 text-xs flex items-center gap-1.5">
          <FiShield className="size-4 text-orange-600" />
          Enforce Financial Safeguards & Redemption Thresholds
        </h4>
        <p className="text-[11px] text-orange-700/90 mt-0.5">
          These parameters protect restaurant margins by setting minimum check thresholds, capping max rupee discount, and limiting redemption volume.
        </p>
      </Card>

      <div className="grid gap-3 sm:grid-cols-2">
        <LimitFieldCard
          id="lim-min-order"
          label="Minimum Order Value (₹)"
          badgeText="Prerequisite"
          badgeColor="text-orange-600 bg-orange-50"
          input={
            <Input
              id="lim-min-order"
              type="number"
              min="0"
              placeholder="e.g. 299"
              value={formData.minOrder}
              onChange={(e) => onFormChange("minOrder", e.target.value)}
              className="mt-1 rounded-xl text-xs"
            />
          }
          helpText={`Order must reach ₹${formData.minOrder || 0} to activate this discount.`}
        />

        <LimitFieldCard
          id="lim-max-cap"
          label="Max Discount Cap (₹)"
          badgeText="Margin Guard"
          badgeColor="text-amber-600 bg-amber-50"
          input={
            <Input
              id="lim-max-cap"
              type="number"
              min="0"
              placeholder="e.g. 150 (0 = uncapped)"
              value={formData.maxDiscountCap}
              onChange={(e) => onFormChange("maxDiscountCap", e.target.value)}
              disabled={formData.discountType === "flat" || formData.discountType === "delivery"}
              className="mt-1 rounded-xl text-xs disabled:bg-stone-100 disabled:text-slate-400"
            />
          }
          helpText={
            formData.discountType === "flat" || formData.discountType === "delivery"
              ? "Not needed for Flat Cash Off or Free Delivery."
              : "Maximum rupee savings allowed per order (0 = uncapped)."
          }
        />

        <LimitFieldCard
          id="lim-usage-quota"
          label="Total Campaign Claims Limit"
          badgeText="Budget Cap"
          badgeColor="text-blue-600 bg-blue-50"
          input={
            <Input
              id="lim-usage-quota"
              type="number"
              min="1"
              placeholder="e.g. 100"
              value={formData.usageLimit}
              onChange={(e) => onFormChange("usageLimit", e.target.value)}
              className="mt-1 rounded-xl text-xs"
            />
          }
          helpText={`Campaign automatically pauses after ${formData.usageLimit || 100} claims.`}
        />

        <LimitFieldCard
          id="lim-user-restriction"
          label="Customer Usage Limit"
          badgeText="Diner Quota"
          badgeColor="text-purple-600 bg-purple-50"
          input={
            <select
              id="lim-user-restriction"
              value={formData.userLimit}
              onChange={(e) => onFormChange("userLimit", e.target.value)}
              className="mt-1 w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
            >
              {USER_LIMIT_OPTIONS.map((opt) => (
                <option key={opt} value={opt}>{opt}</option>
              ))}
            </select>
          }
          helpText="Eligibility enforced per individual customer account."
        />
      </div>
    </div>
  );
}
