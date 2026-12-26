import { User } from "lucide-react";
import { Badge } from "@/components/ui/badge";

export default function RegisterHeader() {
  return (
    <div>
      <Badge className="flex h-9 w-9 items-center justify-center rounded-xl bg-orange-50 p-0 text-orange-500 hover:bg-orange-50">
        <User size={17} strokeWidth={2.2} />
      </Badge>

      <p className="mt-2 text-[8px] font-extrabold uppercase tracking-[0.18em] text-orange-500">
        Create account
      </p>

      <h2 className="mt-0.5 text-2xl font-black tracking-[-0.04em] text-slate-900 sm:text-3xl">
        Join CraveBite
      </h2>

      <p className="mt-1 text-[11px] leading-4 text-slate-500 sm:text-xs">
        Create your account and start ordering delicious food.
      </p>
    </div>
  );
}
