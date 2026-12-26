import { CreditCard } from "lucide-react";
import { Textarea } from "@/components/ui/textarea";
import { FormField, SelectField } from "./FormControls";
import { PAYMENT_STATUS_OPTIONS } from "./orderConstants";

export default function PaymentNotesSection({ formData, updateField }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-1.5 text-slate-800">
        <CreditCard className="size-3.5 text-orange-500" />
        <span className="text-xs font-bold">4. Payment & Kitchen Notes</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SelectField
          label="Payment Status"
          value={formData.paymentStatus}
          onChange={(e) => updateField("paymentStatus", e.target.value)}
          options={PAYMENT_STATUS_OPTIONS}
        />

        <FormField label="Chef Preparation Notes">
          <Textarea
            placeholder="e.g. Extra spicy, no onions, keep sauces separate"
            value={formData.instructions}
            onChange={(e) => updateField("instructions", e.target.value)}
            className="text-xs h-9 min-h-9 py-2"
            rows={1}
          />
        </FormField>
      </div>
    </section>
  );
}
