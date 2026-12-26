import { Label } from "@/components/ui/label";
import { cn } from "cn";

export function FormField({ label, required, children, className }) {
  return (
    <div className={cn("space-y-1.5", className)}>
      {label && (
        <Label className="text-xs font-bold text-slate-700">
          {label} {required && <span className="text-destructive">*</span>}
        </Label>
      )}
      {children}
    </div>
  );
}

export function SelectField({
  label,
  value,
  onChange,
  options = [],
  required,
  className,
}) {
  return (
    <FormField label={label} required={required} className={className}>
      <select
        value={value}
        onChange={onChange}
        className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-xs shadow-xs transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring disabled:cursor-not-allowed disabled:opacity-50 text-slate-800"
      >
        {options.map((opt) => (
          <option key={opt.value} value={opt.value}>
            {opt.label}
          </option>
        ))}
      </select>
    </FormField>
  );
}
