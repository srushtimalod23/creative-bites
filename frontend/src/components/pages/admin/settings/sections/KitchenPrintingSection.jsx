import { FiPrinter, FiMessageSquare } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import SettingToggleItem from "../SettingToggleItem";

export default function KitchenPrintingSection({
  autoPrintKOT = true,
  smsUpdatesToCustomer = true,
  onChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <div className="flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-violet-100 text-violet-600">
            <FiPrinter className="size-4" />
          </div>
          <div>
            <CardTitle className="text-sm font-bold text-slate-900">
              Kitchen Printing & SMS
            </CardTitle>
            <CardDescription className="text-xs">
              Automated receipts and notifications
            </CardDescription>
          </div>
        </div>
      </CardHeader>

      <CardContent className="space-y-3 pt-4 text-xs">
        <SettingToggleItem
          id="auto-print-kot"
          title="Auto-Print KOT Slips"
          description="Send Kitchen Order Tickets straight to POS thermal printer"
          checked={autoPrintKOT}
          onCheckedChange={(val) => onChange("autoPrintKOT", val)}
          icon={FiPrinter}
        />

        <SettingToggleItem
          id="sms-updates"
          title="SMS / WhatsApp Order Tracking"
          description="Send live kitchen status alerts to the customer's phone"
          checked={smsUpdatesToCustomer}
          onCheckedChange={(val) => onChange("smsUpdatesToCustomer", val)}
          icon={FiMessageSquare}
        />
      </CardContent>
    </Card>
  );
}
