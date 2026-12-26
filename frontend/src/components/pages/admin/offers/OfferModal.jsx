import React from "react";
import {
  FiSliders,
  FiTable,
  FiTag,
  FiDollarSign,
  FiEye,
  FiShield,
} from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import OfferTabularTab from "./OfferTabularTab";
import OfferGeneralTab from "./OfferGeneralTab";
import OfferDiscountTab from "./OfferDiscountTab";
import OfferLimitsTab from "./OfferLimitsTab";
import OfferSettingsTab from "./OfferSettingsTab";

export default function OfferModal({
  isOpen,
  onOpenChange,
  editingOfferId,
  formData,
  formError = "",
  savingOffer = false,
  onFormChange,
  offerModalTab,
  setOfferModalTab,
  calcOrderAmount,
  setCalcOrderAmount,
  onGenerateCode,
  onSubmit,
}) {
  const tabs = [
    { id: "tabular", label: "Tabular Table View", icon: FiTable, count: "All" },
    { id: "general", label: "General Info", icon: FiTag },
    { id: "discount", label: "Discount Logic", icon: FiDollarSign },
    { id: "limits", label: "Limits & Thresholds", icon: FiSliders },
    { id: "settings", label: "Settings & Preview", icon: FiEye },
  ];

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent
        style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
        className="max-h-[88vh] w-full max-w-4xl flex flex-col p-0 gap-0 overflow-hidden rounded-3xl border border-stone-200 bg-white shadow-2xl"
      >
        {/* Header */}
        <DialogHeader className="px-6 pt-5 pb-3.5 border-b border-stone-200/80 bg-stone-50/70 shrink-0">
          <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-2.5 pr-10">
            <div>
              <DialogTitle className="text-lg font-black text-slate-900 flex items-center gap-2">
                <FiSliders className="text-orange-500 size-5" />
                {editingOfferId
                  ? "Edit Promotional Offer & Limits"
                  : "+ Create New Promotional Offer"}
              </DialogTitle>
              <DialogDescription className="text-xs text-slate-500 mt-0.5">
                Define coupon parameters, calculate discount logic, and enforce redemption and order limits.
              </DialogDescription>
            </div>

            {/* Live Preview Pill */}
            <div className="flex items-center gap-2 self-start sm:self-auto bg-white border border-stone-200 px-3 py-1.5 rounded-xl shadow-2xs shrink-0">
              <span className="font-mono text-xs font-black text-orange-600 tracking-wider">
                {formData.code || "CODE"}
              </span>
              <span className="text-slate-300">•</span>
              <span className="text-xs font-black text-slate-900">
                {formData.discount}
              </span>
              <span className="text-slate-300">•</span>
              <Badge
                className={`text-[10px] font-black uppercase rounded-md px-1.5 py-0.2 border-none shadow-none ${
                  formData.status === "active"
                    ? "bg-emerald-100 text-emerald-700"
                    : "bg-stone-200 text-slate-600"
                }`}
              >
                {formData.status}
              </Badge>
            </div>
          </div>

          {/* Segmented Tab Navigation */}
          <div className="flex items-center gap-1 rounded-xl bg-stone-200/60 p-1 mt-3.5 overflow-x-auto scrollbar-none">
            {tabs.map((tab) => {
              const TabIcon = tab.icon;
              const isSelected = offerModalTab === tab.id;
              return (
                <Button
                  key={tab.id}
                  type="button"
                  variant="ghost"
                  size="sm"
                  onClick={() => setOfferModalTab(tab.id)}
                  className={`h-auto flex-1 min-w-fit flex items-center justify-center gap-1.5 rounded-lg py-1.5 px-3 text-xs font-bold transition-all cursor-pointer ${
                    isSelected
                      ? "bg-white text-orange-600 shadow-xs hover:bg-white hover:text-orange-600"
                      : "text-slate-600 hover:text-slate-900 hover:bg-white/50"
                  }`}
                >
                  <TabIcon className="size-3.5" />
                  <span>{tab.label}</span>
                  {tab.count && (
                    <Badge
                      variant="secondary"
                      className="rounded-md bg-stone-100 px-1.5 py-0.2 text-[9px] font-black text-slate-600 border-none shadow-none"
                    >
                      {tab.count}
                    </Badge>
                  )}
                </Button>
              );
            })}
          </div>
        </DialogHeader>

        {/* Form Body Container */}
        <form onSubmit={onSubmit} className="flex-1 flex flex-col min-h-0 overflow-hidden">
          <div
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="flex-1 overflow-y-auto px-6 py-4 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Tab 1: Tabular Table View */}
            {offerModalTab === "tabular" && (
              <OfferTabularTab
                formData={formData}
                onFormChange={onFormChange}
                onGenerateCode={onGenerateCode}
              />
            )}

            {/* Tab 2: General Information */}
            {offerModalTab === "general" && (
              <OfferGeneralTab
                formData={formData}
                onFormChange={onFormChange}
                onGenerateCode={onGenerateCode}
              />
            )}

            {/* Tab 3: Discount Logic & Live Calculator */}
            {offerModalTab === "discount" && (
              <OfferDiscountTab
                formData={formData}
                onFormChange={onFormChange}
                calcOrderAmount={calcOrderAmount}
                setCalcOrderAmount={setCalcOrderAmount}
              />
            )}

            {/* Tab 4: Limits & Thresholds */}
            {offerModalTab === "limits" && (
              <OfferLimitsTab
                formData={formData}
                onFormChange={onFormChange}
              />
            )}

            {/* Tab 5: Settings & Live Preview */}
            {offerModalTab === "settings" && (
              <OfferSettingsTab
                formData={formData}
                onFormChange={onFormChange}
              />
            )}
          </div>

          {/* Inline Validation / API Error Banner */}
          {formError && (
            <div className="mx-6 mb-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          )}

          {/* Modal Fixed Footer */}
          <DialogFooter className="m-0 px-6 py-3 border-t border-stone-200 bg-stone-50/90 shrink-0 flex flex-col sm:flex-row items-center justify-between gap-3">
            <div className="flex items-center gap-2 text-xs text-slate-500">
              <FiShield className="text-orange-500 size-3.5 shrink-0" />
              <span className="text-[11px]">
                Enforcing: <strong>Min ₹{formData.minOrder || 0}</strong> •{" "}
                <strong>
                  {formData.discountType === "flat" || formData.discountType === "delivery"
                    ? "No Cap Needed"
                    : Number(formData.maxDiscountCap) > 0
                      ? `Cap ₹${formData.maxDiscountCap}`
                      : "Uncapped"}
                </strong>{" "}
                • <strong>{formData.userLimit}</strong>
              </span>
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-end">
              <Button
                type="button"
                variant="outline"
                disabled={savingOffer}
                onClick={() => onOpenChange(false)}
                className="cursor-pointer rounded-xl border-stone-200 text-xs font-bold text-slate-700"
              >
                Cancel
              </Button>
              <Button
                type="submit"
                disabled={savingOffer}
                className="cursor-pointer rounded-xl bg-orange-500 px-5 text-xs font-extrabold text-white hover:bg-orange-600 shadow-xs shadow-orange-500/25 disabled:opacity-60"
              >
                {savingOffer
                  ? "Saving..."
                  : editingOfferId
                    ? "Save Changes"
                    : "Publish Promotional Offer"}
              </Button>
            </div>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
