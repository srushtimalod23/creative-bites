import { ArrowLeft } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function AuthBackButton({ onBack }) {
  return (
    <Button
      type="button"
      variant="outline"
      onClick={onBack}
      className="group absolute left-4 top-4 z-30 flex h-auto cursor-pointer items-center gap-1.5 rounded-full border border-stone-200 bg-white px-3 py-1.5 text-[11px] font-bold text-slate-600 shadow-sm transition-all duration-300 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-500 sm:left-6 sm:top-6"
    >
      <ArrowLeft
        size={13}
        className="size-3.25 transition-transform duration-300 group-hover:-translate-x-1"
      />
      <span>Back</span>
    </Button>
  );
}
