import { Checkbox } from "@/components/ui/checkbox";
import { Label } from "@/components/ui/label";
import { Badge } from "@/components/ui/badge";

export default function SettingToggleItem({
  id,
  title,
  description,
  checked = false,
  onCheckedChange,
  icon: Icon,
  disabled = false,
  badgeText,
}) {
  return (
    <div className="flex items-center justify-between gap-3 rounded-xl border border-stone-100 bg-stone-50/60 p-3.5 hover:bg-stone-50 transition-colors">
      <div className="flex items-start gap-2.5">
        {Icon && (
          <div className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-lg bg-white shadow-2xs border border-stone-200/60 text-slate-500">
            <Icon className="size-3.5" />
          </div>
        )}
        <div className="space-y-0.5">
          <div className="flex items-center gap-2">
            <Label
              htmlFor={id}
              className="text-xs font-bold text-slate-800 cursor-pointer"
            >
              {title}
            </Label>
            {badgeText && (
              <Badge variant="secondary" className="text-[10px] px-1.5 py-0 font-semibold">
                {badgeText}
              </Badge>
            )}
          </div>
          {description && (
            <p className="text-[11px] text-muted-foreground leading-relaxed">
              {description}
            </p>
          )}
        </div>
      </div>

      <Checkbox
        id={id}
        checked={checked}
        onCheckedChange={onCheckedChange}
        disabled={disabled}
        className="size-5 rounded-md shrink-0 cursor-pointer"
      />
    </div>
  );
}
