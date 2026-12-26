import { MapPin, Sparkles, ShieldCheck } from "lucide-react";
import { Link } from "react-router-dom";

export default function NavbarTopStrip({ topStrip }) {
  const tagline = topStrip?.tagline || "Freshly prepared. Delivered with care.";
  const locationText = topStrip?.locationText || "Delivering near you";
  const adminLabel = topStrip?.adminLabel || "Restaurant Admin";

  return (
    <div className="hidden border-b border-stone-100 bg-stone-50/80 sm:block">
      <div className="mx-auto flex h-8 w-full max-w-7xl items-center justify-between px-4 sm:px-6 md:px-8 lg:px-10">
        <div className="flex min-w-0 items-center gap-2 text-[10px] font-medium text-slate-500 sm:text-[11px]">
          <Sparkles size={12} className="size-3 shrink-0 text-orange-500" />
          <span className="truncate">{tagline}</span>
        </div>

        <div className="flex shrink-0 items-center gap-4 text-[10px] font-medium text-slate-500 sm:text-[11px]">
          <div className="hidden items-center gap-1.5 md:flex">
            <MapPin size={12} className="size-3 text-orange-500" />
            <span>{locationText}</span>
          </div>

          <Link
            to="/admin/overview"
            className="flex items-center gap-1 font-bold text-orange-600 hover:text-orange-700 transition"
          >
            <ShieldCheck size={13} className="text-orange-500" />
            <span>{adminLabel}</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

