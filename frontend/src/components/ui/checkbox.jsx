import * as React from "react";
import { cn } from "cn";

function Checkbox({ className, checked, onCheckedChange, onChange, ...props }) {
  return (
    <input
      type="checkbox"
      data-slot="checkbox"
      checked={checked}
      onChange={(e) => {
        if (onChange) onChange(e);
        if (onCheckedChange) onCheckedChange(e.target.checked);
      }}
      className={cn("h-4 w-4 cursor-pointer accent-orange-500", className)}
      {...props}
    />
  );
}

export { Checkbox };
