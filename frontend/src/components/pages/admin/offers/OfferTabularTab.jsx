import React from "react";
import { FiShuffle } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Checkbox } from "@/components/ui/checkbox";
import { TAG_PRESETS, USER_LIMIT_OPTIONS } from "./offersConstants";

// Reusable parameter table row to reduce duplicate markup in tabular view
function ParameterTableRow({ id, icon, title, required, subtitle, control, rule }) {
  return (
    <tr className="even:bg-stone-50/40 hover:bg-orange-50/25 transition-colors">
      <td className="py-2 px-3.5 align-middle">
        <Label htmlFor={id} className="font-bold text-xs text-slate-800 flex items-center gap-1.5 cursor-pointer">
          <span className="text-xs">{icon}</span>
          <span>{title}</span>
          {required && <span className="text-rose-500 font-bold">*</span>}
        </Label>
        {subtitle && (
          <span className="text-[10px] text-slate-400 block mt-0.5">{subtitle}</span>
        )}
      </td>
      <td className="py-2 px-3.5 align-middle">{control}</td>
      <td className="py-2 px-3.5 align-middle text-[11px] leading-relaxed text-slate-500">
        {rule}
      </td>
    </tr>
  );
}

export default function OfferTabularTab({ formData, onFormChange, onGenerateCode }) {
  return (
    <div className="space-y-2">
      <Card
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        className="overflow-x-auto rounded-xl border border-stone-200 bg-white shadow-2xs scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden p-0 gap-0"
      >
        <table className="w-full border-collapse text-left text-xs">
          <thead>
            <tr className="border-b border-stone-200 bg-stone-50 text-[10px] font-black uppercase tracking-wider text-slate-500">
              <th className="py-2.5 px-3.5 w-[28%] min-w-[170px]">Parameter / Field</th>
              <th className="py-2.5 px-3.5 w-[42%] min-w-[240px]">Configuration Value</th>
              <th className="py-2.5 px-3.5 w-[30%] min-w-[200px]">Enforced Rule & Impact</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone-100 text-slate-700">
            <ParameterTableRow
              id="tab-title"
              icon="🏷️"
              title="Offer Title"
              required
              subtitle="Marketing headline"
              control={
                <Input
                  id="tab-title"
                  type="text"
                  required
                  placeholder="e.g. Festival Weekend Feast"
                  value={formData.title}
                  onChange={(e) => onFormChange("title", e.target.value)}
                  className="h-8 rounded-lg text-xs py-1 px-2.5"
                />
              }
              rule="Displayed on customer offer cards, hero banners, and checkout discounts drawer."
            />

            <ParameterTableRow
              id="tab-code"
              icon="🔑"
              title="Coupon Code"
              required
              subtitle="Unique alphanumeric"
              control={
                <div className="flex items-center gap-2">
                  <Input
                    id="tab-code"
                    type="text"
                    required
                    placeholder="e.g. CRAVE40"
                    value={formData.code}
                    onChange={(e) => onFormChange("code", e.target.value.toUpperCase())}
                    className="h-8 rounded-lg font-mono text-xs font-bold uppercase tracking-wider text-orange-600 bg-orange-50/30 border-orange-200 py-1 px-2.5"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    onClick={onGenerateCode}
                    className="h-8 shrink-0 flex items-center gap-1 rounded-lg border border-stone-200 bg-stone-50 px-2.5 text-[10px] font-bold text-orange-600 hover:bg-orange-50 hover:border-orange-300 hover:text-orange-700 transition-colors cursor-pointer"
                    title="Generate random code"
                  >
                    <FiShuffle size={11} />
                    <span>Generate</span>
                  </Button>
                </div>
              }
              rule="Uppercase promo code entered by diners. Must be unique across all active campaigns."
            />

            <ParameterTableRow
              id="tab-tag"
              icon="🔖"
              title="Tag / Badge"
              subtitle="Category badge"
              control={
                <div className="grid grid-cols-2 gap-2">
                  <select
                    id="tab-tag"
                    value={formData.tag}
                    onChange={(e) => onFormChange("tag", e.target.value)}
                    className="h-8 w-full rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
                  >
                    {TAG_PRESETS.map((t) => (
                      <option key={t} value={t}>{t}</option>
                    ))}
                  </select>
                  <Input
                    type="text"
                    placeholder="Or custom tag..."
                    value={formData.tag}
                    onChange={(e) => onFormChange("tag", e.target.value.toUpperCase())}
                    className="h-8 rounded-lg text-xs py-1 px-2.5"
                  />
                </div>
              }
              rule={
                <span>
                  Badge rendered on top of the offer tile (e.g.{" "}
                  <strong className="font-bold text-orange-600">{formData.tag}</strong>).
                </span>
              }
            />

            <ParameterTableRow
              id="tab-discount-type"
              icon="💰"
              title="Discount Model"
              subtitle="Type & discount rate"
              control={
                <div className="grid grid-cols-2 gap-2">
                  <select
                    id="tab-discount-type"
                    value={formData.discountType}
                    onChange={(e) => onFormChange("discountType", e.target.value)}
                    className="h-8 w-full rounded-lg border border-stone-200 bg-white px-2 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
                  >
                    <option value="percent">Percentage Off (%)</option>
                    <option value="flat">Flat Cash Off (₹)</option>
                    <option value="delivery">Free Delivery</option>
                    <option value="bogo">Buy 1 Get 1 (BOGO)</option>
                  </select>
                  <Input
                    type="number"
                    min={formData.discountType === "delivery" || formData.discountType === "bogo" ? "0" : "1"}
                    max={formData.discountType === "percent" ? "100" : "5000"}
                    value={formData.discountValue}
                    onChange={(e) => onFormChange("discountValue", e.target.value)}
                    disabled={formData.discountType === "delivery" || formData.discountType === "bogo"}
                    className="h-8 rounded-lg text-xs font-bold py-1 px-2.5 disabled:bg-stone-100 disabled:text-slate-400"
                  />
                </div>
              }
              rule={
                <div className="flex items-center gap-2">
                  <Badge className="rounded-md bg-orange-100 border border-orange-200 px-2 py-0.5 text-xs font-black text-orange-700 shrink-0 shadow-none">
                    {formData.discount}
                  </Badge>
                  <span className="text-[11px] text-slate-500 leading-tight">
                    Deducted from order subtotal
                  </span>
                </div>
              }
            />

            <ParameterTableRow
              id="tab-min-order"
              icon="🛑"
              title="Minimum Order (₹)"
              subtitle="Order qualification"
              control={
                <Input
                  id="tab-min-order"
                  type="number"
                  min="0"
                  placeholder="e.g. 299"
                  value={formData.minOrder}
                  onChange={(e) => onFormChange("minOrder", e.target.value)}
                  className="h-8 rounded-lg text-xs py-1 px-2.5"
                />
              }
              rule={`Subtotal must reach ₹${formData.minOrder || 0} before coupon activates. Set 0 for no threshold.`}
            />

            <ParameterTableRow
              id="tab-max-cap"
              icon="🎯"
              title="Max Discount Cap (₹)"
              subtitle="Financial safeguard"
              control={
                <Input
                  id="tab-max-cap"
                  type="number"
                  min="0"
                  placeholder="e.g. 150 (0 = uncapped)"
                  value={formData.maxDiscountCap}
                  onChange={(e) => onFormChange("maxDiscountCap", e.target.value)}
                  disabled={formData.discountType === "flat" || formData.discountType === "delivery"}
                  className="h-8 rounded-lg text-xs py-1 px-2.5 disabled:bg-stone-100 disabled:text-slate-400"
                />
              }
              rule={
                formData.discountType === "flat" || formData.discountType === "delivery"
                  ? "Cap is not needed for Flat Cash Off or Free Delivery deals."
                  : "Capped maximum rupee discount per order (0 = no cap)."
              }
            />

            <ParameterTableRow
              id="tab-usage-limit"
              icon="📊"
              title="Total Claims Quota"
              subtitle="Campaign budget cap"
              control={
                <Input
                  id="tab-usage-limit"
                  type="number"
                  min="1"
                  placeholder="e.g. 100"
                  value={formData.usageLimit}
                  onChange={(e) => onFormChange("usageLimit", e.target.value)}
                  className="h-8 rounded-lg text-xs py-1 px-2.5"
                />
              }
              rule={`Campaign will automatically pause after ${formData.usageLimit || 100} total orders redeem it.`}
            />

            <ParameterTableRow
              id="tab-user-limit"
              icon="👤"
              title="Customer Usage Limit"
              subtitle="Fairness restriction"
              control={
                <select
                  id="tab-user-limit"
                  value={formData.userLimit}
                  onChange={(e) => onFormChange("userLimit", e.target.value)}
                  className="h-8 w-full rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
                >
                  {USER_LIMIT_OPTIONS.map((opt) => (
                    <option key={opt} value={opt}>{opt}</option>
                  ))}
                </select>
              }
              rule="Prevents abuse by repeat redemptions on the same diner phone or registered account."
            />

            <ParameterTableRow
              id="tab-timing"
              icon="⏰"
              title="Validity Window"
              subtitle="Schedule label"
              control={
                <Input
                  id="tab-timing"
                  type="text"
                  placeholder="e.g. Limited time, Sat & Sun, After 10 PM"
                  value={formData.timing}
                  onChange={(e) => onFormChange("timing", e.target.value)}
                  className="h-8 rounded-lg text-xs py-1 px-2.5"
                />
              }
              rule="Timing badge displayed to diners indicating active meal hours or expiry."
            />

            <ParameterTableRow
              id="tab-icon"
              icon="🎨"
              title="Offer Icon"
              subtitle="Visual motif"
              control={
                <select
                  id="tab-icon"
                  value={formData.iconName}
                  onChange={(e) => onFormChange("iconName", e.target.value)}
                  className="h-8 w-full rounded-lg border border-stone-200 bg-white px-2.5 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
                >
                  <option value="percent">% Percent (FiPercent)</option>
                  <option value="tag">🏷️ Tag / Voucher (FiTag)</option>
                  <option value="shopping-bag">🛍️ Bag (FiShoppingBag)</option>
                  <option value="zap">⚡ Lightning (FiZap)</option>
                  <option value="clock">⏰ Clock / Midnight (FiClock)</option>
                </select>
              }
              rule="Accent motif shown on public promotional cards and notifications."
            />

            <ParameterTableRow
              id="tab-desc"
              icon="📝"
              title="Diner Description"
              subtitle="Marketing copy"
              control={
                <Input
                  id="tab-desc"
                  type="text"
                  placeholder="e.g. Enjoy 30% off on your favorite artisanal dishes."
                  value={formData.description}
                  onChange={(e) => onFormChange("description", e.target.value)}
                  className="h-8 rounded-lg text-xs py-1 px-2.5"
                />
              }
              rule="Helpful guidance shown when diners click the info badge on checkout."
            />

            {/* Visibility & Status */}
            <tr className="even:bg-stone-50/40 hover:bg-orange-50/25 transition-colors bg-stone-50/20">
              <td className="py-2 px-3.5 align-middle">
                <div className="font-bold text-xs text-slate-800 flex items-center gap-1.5">
                  <span className="text-xs">⚙️</span>
                  <span>Visibility & Status</span>
                </div>
                <span className="text-[10px] text-slate-400 block mt-0.5">Live deployment</span>
              </td>
              <td className="py-2 px-3.5 align-middle" colSpan={2}>
                <div className="flex flex-wrap items-center gap-6">
                  <Label htmlFor="tab-featured" className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                    <Checkbox
                      id="tab-featured"
                      checked={formData.featured}
                      onCheckedChange={(checked) => onFormChange("featured", Boolean(checked))}
                      className="size-4 rounded-md border-stone-300 text-orange-500 focus:ring-orange-500 cursor-pointer"
                    />
                    <span>⭐ Pin to Homepage Featured Deals Carousel</span>
                  </Label>

                  <Label htmlFor="tab-status" className="flex cursor-pointer items-center gap-2 text-xs font-bold text-slate-700">
                    <Checkbox
                      id="tab-status"
                      checked={formData.status === "active"}
                      onCheckedChange={(checked) =>
                        onFormChange("status", checked ? "active" : "paused")
                      }
                      className="size-4 rounded-md border-stone-300 text-emerald-500 focus:ring-emerald-500 cursor-pointer"
                    />
                    <span>● Active (Immediately Live for Diners)</span>
                  </Label>
                </div>
              </td>
            </tr>
          </tbody>
        </table>
      </Card>
    </div>
  );
}
