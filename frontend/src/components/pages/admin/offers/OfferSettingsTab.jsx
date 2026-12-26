import React from "react";
import { FiEye } from "react-icons/fi";
import { Card, CardTitle, CardDescription } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Checkbox } from "@/components/ui/checkbox";
import { Separator } from "@/components/ui/separator";

export default function OfferSettingsTab({ formData, onFormChange }) {
  return (
    <div className="space-y-4 text-xs">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="set-timing" className="font-bold text-slate-800 block mb-1">
            Validity / Timing Window
          </Label>
          <Input
            id="set-timing"
            type="text"
            placeholder="e.g. Limited time, Sat & Sun, After 10 PM"
            value={formData.timing}
            onChange={(e) => onFormChange("timing", e.target.value)}
            className="rounded-xl text-xs"
          />
        </div>

        <div>
          <Label htmlFor="set-status" className="font-bold text-slate-800 block mb-1">
            Deployment Status
          </Label>
          <select
            id="set-status"
            value={formData.status}
            onChange={(e) => onFormChange("status", e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 cursor-pointer"
          >
            <option value="active">Active (Live in Storefront)</option>
            <option value="paused">Paused (Temporarily Hidden)</option>
          </select>
        </div>
      </div>

      <div className="flex items-center gap-4 pt-1">
        <Label htmlFor="set-featured" className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
          <Checkbox
            id="set-featured"
            checked={formData.featured}
            onCheckedChange={(checked) => onFormChange("featured", Boolean(checked))}
            className="size-4 rounded-md border-stone-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
          />
          <span>⭐ Pin this offer to Homepage Featured Deals Carousel</span>
        </Label>
      </div>

      {/* Live Deal Card Preview */}
      <div className="pt-3 border-t border-stone-200">
        <div className="flex items-center justify-between mb-2">
          <span className="font-bold text-slate-800 flex items-center gap-1.5">
            <FiEye className="size-3.5 text-orange-500" />
            Live Storefront Card Preview
          </span>
          <span className="text-[10px] text-slate-400">
            Matches customer-facing visual presentation
          </span>
        </div>

        <Card className="max-w-md mx-auto rounded-2xl border border-stone-200 bg-white overflow-hidden shadow-md gap-0">
          <div
            className={`h-1.5 w-full ${
              formData.status === "paused" ? "bg-stone-300" : "bg-orange-500"
            }`}
          />
          <div className="p-4 space-y-3">
            <div className="flex items-center justify-between">
              <Badge
                variant="secondary"
                className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-orange-600 border-none shadow-none"
              >
                {formData.tag}
              </Badge>
              <Badge
                variant="secondary"
                className="text-[10px] font-bold text-emerald-600 bg-emerald-50 px-2 py-0.5 rounded-full border-none shadow-none font-normal"
              >
                ● {formData.status === "active" ? "Live" : "Paused"}
              </Badge>
            </div>
            <div className="flex items-center justify-between">
              <p className="text-xl font-black text-slate-900">{formData.discount}</p>
              <span className="font-mono text-xs font-black tracking-widest text-orange-600 bg-stone-50 px-2.5 py-1 rounded-lg border border-stone-200">
                {formData.code || "CODE"}
              </span>
            </div>
            <CardTitle className="text-xs font-bold text-slate-800">
              {formData.title || "Offer Title"}
            </CardTitle>
            <CardDescription className="text-[11px] text-slate-500 line-clamp-1">
              {formData.description || "Description"}
            </CardDescription>
            <Separator className="bg-stone-100" />
            <div className="flex items-center justify-between text-[10px] text-slate-400">
              <span>{formData.minimum}</span>
              <span>
                {formData.discountType === "flat" || formData.discountType === "delivery"
                  ? "No Cap Needed"
                  : Number(formData.maxDiscountCap) > 0
                    ? `Max ₹${formData.maxDiscountCap}`
                    : "Uncapped"}
              </span>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}
