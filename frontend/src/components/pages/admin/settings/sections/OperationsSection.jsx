import { FiSliders, FiShoppingCart, FiZap, FiBell, FiCalendar } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import SettingToggleItem from "../SettingToggleItem";

export default function OperationsSection({
  acceptingOrders = true,
  autoAcceptOrders = true,
  soundAlerts = true,
  dineInReservations = true,
  onChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
            <FiSliders className="size-4" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-slate-900">
              Store Operations
            </CardTitle>
            <CardDescription className="text-xs">
              Live availability and kitchen queue rules
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-4 text-xs">
        <SettingToggleItem
          id="accept-orders"
          title="Accept Online Orders"
          description="Allow customers to place delivery and pickup orders"
          checked={acceptingOrders}
          onCheckedChange={(val) => onChange("acceptingOrders", val)}
          icon={FiShoppingCart}
        />

        <SettingToggleItem
          id="auto-accept-orders"
          title="Auto-Confirm Incoming Orders"
          description="Automatically send orders directly to the kitchen display"
          checked={autoAcceptOrders}
          onCheckedChange={(val) => onChange("autoAcceptOrders", val)}
          icon={FiZap}
        />

        <SettingToggleItem
          id="sound-alerts"
          title="Kitchen Chime Sound Alerts"
          description="Play loud sound when a new order arrives on the dashboard"
          checked={soundAlerts}
          onCheckedChange={(val) => onChange("soundAlerts", val)}
          icon={FiBell}
        />

        <SettingToggleItem
          id="dine-in-reservations"
          title="Dine-in Table Reservations"
          description="Allow customers to book dining tables in advance"
          checked={dineInReservations}
          onCheckedChange={(val) => onChange("dineInReservations", val)}
          icon={FiCalendar}
        />
      </CardContent>
    </Card>
  );
}
