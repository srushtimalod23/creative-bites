import { FiArrowLeft, FiLock } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function CheckoutSubBar({ onBack }) {
  return (
    <div className="border-b border-stone-200/80 bg-white/70 backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
        <Button
          type="button"
          variant="ghost"
          onClick={onBack}
          className="flex h-auto cursor-pointer items-center gap-2 rounded-xl px-2 py-1.5 text-sm font-bold text-slate-600 transition hover:bg-stone-100 hover:text-orange-500"
        >
          <FiArrowLeft size={18} />
          <span>Back to Menu</span>
        </Button>

        <Badge className="flex h-auto items-center gap-1.5 rounded-full border border-emerald-200/60 bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-600 shadow-none hover:bg-emerald-50">
          <FiLock size={13} />
          <span>100% Secure Checkout</span>
        </Badge>
      </div>
    </div>
  );
}
