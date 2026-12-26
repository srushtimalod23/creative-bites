import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

export default function ProfileField({
  id,
  label,
  value,
  onChange,
  type = "text",
  placeholder,
  required = false,
  icon: Icon,
  as = "input",
  rows = 3,
  helperText,
  className = "",
  inputClassName = "",
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <Label
          htmlFor={id}
          className="text-xs font-bold text-slate-700 flex items-center gap-1.5"
        >
          {Icon && <Icon className="h-3.5 w-3.5 text-slate-400 shrink-0" />}
          <span>{label}</span>
          {required && <span className="text-rose-500">*</span>}
        </Label>
      )}

      {as === "textarea" ? (
        <Textarea
          id={id}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          rows={rows}
          className={`text-xs bg-stone-50/50 focus:bg-white transition-colors ${inputClassName}`}
        />
      ) : (
        <Input
          id={id}
          type={type}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          required={required}
          className={`text-xs bg-stone-50/50 focus:bg-white transition-colors ${inputClassName}`}
        />
      )}

      {helperText && (
        <p className="text-[11px] text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}
