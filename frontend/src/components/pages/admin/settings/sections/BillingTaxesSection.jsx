import { FiDollarSign, FiPercent, FiShoppingCart } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import SettingInputField from "../SettingInputField";

export default function BillingTaxesSection({
  gstPercentage = 5,
  packagingCharge = 25,
  minOrderAmount = 199,
  onChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-emerald-100 text-emerald-600">
            <FiDollarSign className="size-4" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-slate-900">
              Billing, Taxes & Packaging
            </CardTitle>
            <CardDescription className="text-xs">
              Configure government taxes and minimum checkout thresholds
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <SettingInputField
            id="gst-percentage"
            label="GST / Tax Rate"
            type="number"
            suffix="%"
            icon={FiPercent}
            value={gstPercentage}
            onChange={(val) => onChange("gstPercentage", parseFloat(val) || 0)}
          />

          <SettingInputField
            id="packaging-charge"
            label="Packaging Fee"
            type="number"
            suffix="₹"
            icon={FiDollarSign}
            value={packagingCharge}
            onChange={(val) => onChange("packagingCharge", parseFloat(val) || 0)}
          />

          <SettingInputField
            id="min-order-amount"
            label="Min Order"
            type="number"
            suffix="₹"
            icon={FiShoppingCart}
            value={minOrderAmount}
            onChange={(val) => onChange("minOrderAmount", parseFloat(val) || 0)}
          />
        </div>
      </CardContent>
    </Card>
  );
}
