import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export default function SettingInputField({
  id,
  label,
  value,
  onChange,
  type = "text",
  step,
  min,
  max,
  placeholder,
  suffix,
  icon: Icon,
  helperText,
  className = "",
}) {
  return (
    <div className={`space-y-1.5 ${className}`}>
      {label && (
        <Label
          htmlFor={id}
          className="text-xs font-bold text-slate-700 flex items-center gap-1.5"
        >
          {Icon && <Icon className="size-3.5 text-slate-400 shrink-0" />}
          <span>{label}</span>
        </Label>
      )}

      <div className="relative">
        <Input
          id={id}
          type={type}
          step={step}
          min={min}
          max={max}
          value={value ?? ""}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className={`text-xs bg-stone-50/50 focus:bg-white transition-colors ${
            suffix ? "pr-10" : ""
          }`}
        />
        {suffix && (
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-xs font-semibold text-slate-400 pointer-events-none select-none">
            {suffix}
          </span>
        )}
      </div>

      {helperText && (
        <p className="text-[11px] text-muted-foreground">{helperText}</p>
      )}
    </div>
  );
}
