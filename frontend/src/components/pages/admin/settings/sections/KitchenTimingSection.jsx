import { FiClock, FiTruck, FiAlertCircle } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import SettingInputField from "../SettingInputField";

export default function KitchenTimingSection({
  kitchenOpeningTime = "11:00",
  kitchenClosingTime = "23:00",
  avgPrepTimeMinutes = 18,
  deliveryRadiusKm = 8,
  onChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-blue-100 text-blue-600">
            <FiClock className="size-4" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-slate-900">
              Operating Hours & Prep Times
            </CardTitle>
            <CardDescription className="text-xs">
              Set daily kitchen schedule and customer ETA buffers
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-4 pt-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <SettingInputField
            id="kitchen-opening"
            label="Kitchen Opening"
            type="time"
            value={kitchenOpeningTime}
            onChange={(val) => onChange("kitchenOpeningTime", val)}
          />

          <SettingInputField
            id="kitchen-closing"
            label="Kitchen Closing"
            type="time"
            value={kitchenClosingTime}
            onChange={(val) => onChange("kitchenClosingTime", val)}
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <SettingInputField
            id="avg-prep-time"
            label="Avg Prep Time"
            type="number"
            suffix="min"
            icon={FiClock}
            value={avgPrepTimeMinutes}
            onChange={(val) => onChange("avgPrepTimeMinutes", parseInt(val, 10) || 0)}
          />

          <SettingInputField
            id="delivery-radius"
            label="Delivery Radius"
            type="number"
            step="0.5"
            suffix="KM"
            icon={FiTruck}
            value={deliveryRadiusKm}
            onChange={(val) => onChange("deliveryRadiusKm", parseFloat(val) || 0)}
          />
        </div>

        {/* Rush Hour Buffer Callout with Shadcn Badge */}
        <div className="rounded-xl border border-amber-200/60 bg-amber-50/70 p-3.5 text-amber-900 space-y-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="bg-amber-500 text-white border-transparent text-[10px] px-1.5 py-0.5 font-bold"
            >
              <FiAlertCircle className="mr-0.5 size-3" /> AUTO BUFFER
            </Badge>
            <span className="font-bold text-xs">Rush Hour Buffer</span>
          </div>
          <p className="text-[11px] text-amber-800 leading-relaxed">
            When the kitchen is busy, customer estimated delivery times are automatically padded by +10 minutes.
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
