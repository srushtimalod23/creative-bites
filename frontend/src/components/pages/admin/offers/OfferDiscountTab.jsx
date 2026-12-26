import React from "react";
import { FiDollarSign } from "react-icons/fi";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Button } from "@/components/ui/button";
import { calculateSimulatedDiscount } from "./offersConstants";

export default function OfferDiscountTab({
  formData,
  onFormChange,
  calcOrderAmount,
  setCalcOrderAmount,
}) {
  const sim = calculateSimulatedDiscount(formData, calcOrderAmount);

  return (
    <div className="space-y-4 text-xs">
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <Label htmlFor="disc-model" className="font-bold text-slate-800 block mb-1">
            Discount Model
          </Label>
          <select
            id="disc-model"
            value={formData.discountType}
            onChange={(e) => onFormChange("discountType", e.target.value)}
            className="w-full rounded-xl border border-stone-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 focus:outline-hidden focus:ring-1 focus:ring-orange-500 cursor-pointer"
          >
            <option value="percent">Percentage Off (%)</option>
            <option value="flat">Flat Cash Off (₹)</option>
            <option value="delivery">Free Delivery</option>
            <option value="bogo">Buy 1 Get 1 (BOGO)</option>
          </select>
        </div>

        <div>
          <Label htmlFor="disc-value" className="font-bold text-slate-800 block mb-1">
            {formData.discountType === "percent"
              ? "Percentage Value (%)"
              : formData.discountType === "flat"
              ? "Flat Rupee Discount (₹)"
              : "Discount Value"}
          </Label>
          <Input
            id="disc-value"
            type="number"
            min={formData.discountType === "delivery" || formData.discountType === "bogo" ? "0" : "1"}
            max={formData.discountType === "percent" ? "100" : "5000"}
            value={formData.discountValue}
            onChange={(e) => onFormChange("discountValue", e.target.value)}
            disabled={formData.discountType === "delivery" || formData.discountType === "bogo"}
            className="rounded-xl text-xs font-bold disabled:bg-stone-100 disabled:text-slate-400"
          />
        </div>
      </div>

      {/* Interactive Discount Simulator */}
      <Card className="rounded-2xl border border-orange-200 bg-orange-50/50 p-4 space-y-3 shadow-none ring-0">
        <div className="flex items-center justify-between">
          <span className="font-bold text-orange-950 flex items-center gap-1.5">
            <FiDollarSign className="size-4 text-orange-600" />
            Interactive Cart Savings Simulator
          </span>
          <span className="text-[10px] text-orange-700 font-semibold">
            Test how this discount behaves on real orders
          </span>
        </div>

        <div className="flex items-center gap-3">
          <Label htmlFor="test-cart-subtotal" className="text-xs font-semibold text-slate-700 shrink-0 cursor-pointer">
            Test Cart Subtotal:
          </Label>
          <div className="flex items-center gap-1">
            <span className="text-xs font-bold text-slate-400">₹</span>
            <Input
              id="test-cart-subtotal"
              type="number"
              min="50"
              step="50"
              value={calcOrderAmount}
              onChange={(e) => setCalcOrderAmount(Number(e.target.value) || 0)}
              className="h-8 w-24 rounded-lg bg-white text-xs font-bold text-slate-900"
            />
          </div>
          <div className="flex items-center gap-1.5">
            {[250, 500, 1000, 2000].map((amt) => (
              <Button
                key={amt}
                type="button"
                variant="outline"
                size="sm"
                onClick={() => setCalcOrderAmount(amt)}
                className="h-auto px-2 py-1 rounded-md bg-white border border-stone-200 text-[10px] font-bold text-slate-600 hover:border-orange-300 cursor-pointer shadow-none"
              >
                ₹{amt}
              </Button>
            ))}
          </div>
        </div>

        {/* Simulation Calculation Results */}
        <div className="grid grid-cols-3 gap-2.5 pt-2 border-t border-orange-200/60 text-center">
          <Card className="bg-white p-2.5 rounded-xl border border-orange-100 shadow-none ring-0 gap-0">
            <span className="text-[10px] font-bold text-slate-400 block">Subtotal</span>
            <span className="text-sm font-black text-slate-900">₹{calcOrderAmount}</span>
          </Card>
          <Card className="bg-white p-2.5 rounded-xl border border-orange-100 shadow-none ring-0 gap-0">
            <span className="text-[10px] font-bold text-emerald-600 block">Discount Deducted</span>
            <span className="text-sm font-black text-emerald-600">-₹{sim.applied}</span>
          </Card>
          <Card className="bg-white p-2.5 rounded-xl border border-orange-100 shadow-none ring-0 gap-0">
            <span className="text-[10px] font-bold text-orange-600 block">Customer Pays</span>
            <span className="text-sm font-black text-orange-600">₹{sim.payable}</span>
          </Card>
          <div className="col-span-3 text-left px-1">
            <p className={`text-[11px] font-semibold ${sim.qualified ? "text-slate-600" : "text-rose-600"}`}>
              ℹ️ {sim.reason}
            </p>
          </div>
        </div>
      </Card>
    </div>
  );
}
