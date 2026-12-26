import React from "react";
import { FiShuffle } from "react-icons/fi";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { TAG_PRESETS } from "./offersConstants";

export default function OfferGeneralTab({ formData, onFormChange, onGenerateCode }) {
  return (
    <div className="space-y-4 text-xs">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="gen-offer-title" className="font-bold text-slate-800 block mb-1">
            Offer Title <span className="text-rose-500">*</span>
          </Label>
          <Input
            id="gen-offer-title"
            type="text"
            required
            placeholder="e.g. Festival Weekend Feast"
            value={formData.title}
            onChange={(e) => onFormChange("title", e.target.value)}
            className="rounded-xl text-xs"
          />
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Visible on customer cards, banners & cart drawer.
          </span>
        </div>

        <div>
          <div className="flex items-center justify-between mb-1">
            <Label htmlFor="gen-coupon-code" className="font-bold text-slate-800">
              Coupon Code <span className="text-rose-500">*</span>
            </Label>
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onGenerateCode}
              className="h-auto p-0 inline-flex cursor-pointer items-center gap-1 text-[10px] font-bold text-orange-600 hover:text-orange-700 hover:bg-transparent"
            >
              <FiShuffle size={10} />
              <span>Generate Code</span>
            </Button>
          </div>
          <Input
            id="gen-coupon-code"
            type="text"
            required
            placeholder="e.g. CRAVE40"
            value={formData.code}
            onChange={(e) => onFormChange("code", e.target.value.toUpperCase())}
            className="rounded-xl font-mono text-xs font-bold tracking-wider uppercase text-orange-600 bg-orange-50/30 border-orange-200"
          />
          <span className="text-[10px] text-slate-400 mt-0.5 block">
            Diners enter this exact code during checkout.
          </span>
        </div>

        <div>
          <Label htmlFor="gen-tag-preset" className="font-bold text-slate-800 block mb-1">
            Tag / Category Badge
          </Label>
          <select
            id="gen-tag-preset"
            value={formData.tag}
            onChange={(e) => onFormChange("tag", e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
          >
            {TAG_PRESETS.map((t) => (
              <option key={t} value={t}>{t}</option>
            ))}
          </select>
        </div>

        <div>
          <Label htmlFor="gen-tag-custom" className="font-bold text-slate-800 block mb-1">
            Custom Tag (Optional Override)
          </Label>
          <Input
            id="gen-tag-custom"
            type="text"
            placeholder="Or type custom badge name..."
            value={formData.tag}
            onChange={(e) => onFormChange("tag", e.target.value.toUpperCase())}
            className="rounded-xl text-xs"
          />
        </div>

        <div>
          <Label htmlFor="gen-icon-motif" className="font-bold text-slate-800 block mb-1">
            Visual Icon Motif
          </Label>
          <select
            id="gen-icon-motif"
            value={formData.iconName}
            onChange={(e) => onFormChange("iconName", e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
          >
            <option value="percent">% Percent (FiPercent)</option>
            <option value="tag">🏷️ Tag / Voucher (FiTag)</option>
            <option value="shopping-bag">🛍️ Bag (FiShoppingBag)</option>
            <option value="zap">⚡ Lightning (FiZap)</option>
            <option value="clock">⏰ Clock / Midnight (FiClock)</option>
          </select>
        </div>

        <div>
          <Label htmlFor="gen-description" className="font-bold text-slate-800 block mb-1">
            Description for Diners
          </Label>
          <Input
            id="gen-description"
            type="text"
            placeholder="e.g. Enjoy 30% off on your favorite artisanal dishes."
            value={formData.description}
            onChange={(e) => onFormChange("description", e.target.value)}
            className="rounded-xl text-xs"
          />
        </div>
      </div>
    </div>
  );
}
