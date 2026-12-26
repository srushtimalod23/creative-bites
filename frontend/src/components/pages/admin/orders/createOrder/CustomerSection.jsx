import { User } from "lucide-react";
import { Input } from "@/components/ui/input";
import { FormField, SelectField } from "./FormControls";
import { ORDER_TYPE_OPTIONS, TABLE_OPTIONS } from "./orderConstants";

export default function CustomerSection({ formData, updateField }) {
  return (
    <section className="space-y-3">
      <div className="flex items-center gap-1.5 text-slate-800">
        <User className="size-3.5 text-orange-500" />
        <span className="text-xs font-bold">1. Customer & Table Details</span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <FormField label="Customer Name" required>
          <Input
            type="text"
            placeholder="e.g. Siddharth Verma"
            value={formData.customerName}
            onChange={(e) => updateField("customerName", e.target.value)}
            required
            className="text-xs"
          />
        </FormField>

        <FormField label="Contact Phone" required>
          <Input
            type="tel"
            placeholder="e.g. 9811122334"
            value={formData.customerPhone}
            onChange={(e) => updateField("customerPhone", e.target.value)}
            required
            className="text-xs"
          />
        </FormField>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <SelectField
          label="Order Type"
          value={formData.orderType}
          onChange={(e) => updateField("orderType", e.target.value)}
          options={ORDER_TYPE_OPTIONS}
        />

        {formData.orderType === "Dine-in" && (
          <SelectField
            label="Table Number"
            value={formData.tableNumber}
            onChange={(e) => updateField("tableNumber", e.target.value)}
            options={TABLE_OPTIONS}
          />
        )}

        {formData.orderType === "Delivery" && (
          <FormField label="Delivery Address" required>
            <Input
              type="text"
              placeholder="e.g. Flat 301, Palm Court, Indiranagar"
              value={formData.deliveryAddress}
              onChange={(e) => updateField("deliveryAddress", e.target.value)}
              required
              className="text-xs"
            />
          </FormField>
        )}
      </div>
    </section>
  );
}
