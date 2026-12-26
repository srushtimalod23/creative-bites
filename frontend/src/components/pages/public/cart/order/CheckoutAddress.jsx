import { FiEdit2, FiHome, FiPhone, FiPlus } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function CheckoutAddress({ address }) {
  return (
    <section>
      <div className="mb-3 flex items-center justify-between">
        <div>
          <h3 className="text-base font-black text-slate-900">
            Delivery Address
          </h3>
          <p className="mt-0.5 text-xs text-slate-400">
            Where should we deliver your order?
          </p>
        </div>

        <Button
          type="button"
          variant="ghost"
          className="flex h-auto shrink-0 cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold text-orange-500 shadow-none transition hover:bg-orange-50 hover:text-orange-500"
        >
          <FiEdit2 size={13} className="size-3.25" />
          <span>Change</span>
        </Button>
      </div>

      <div className="rounded-2xl border border-stone-200 bg-white p-4 sm:p-5">
        <div className="flex gap-3.5">
          {/* Icon */}
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500">
            <FiHome size={18} />
          </div>

          {/* Address */}
          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-sm font-black text-slate-900">
                {address.type}
              </span>

              <Badge className="h-auto rounded-full border-transparent bg-orange-50 px-2 py-0.5 text-[9px] font-bold uppercase tracking-wide text-orange-600 shadow-none hover:bg-orange-50">
                Default
              </Badge>
            </div>

            <p className="mt-1.5 text-xs font-bold text-slate-700">
              {address.name}
            </p>
            <p className="mt-1 text-xs leading-5 text-slate-500">
              {address.address}
            </p>
            <p className="text-xs leading-5 text-slate-500">
              {address.city}, {address.state} - {address.pincode}
            </p>

            <div className="mt-2 flex items-center gap-1.5 text-[11px] text-slate-400">
              <FiPhone size={11} className="size-2.75 shrink-0" />
              <span>{address.phone}</span>
            </div>
          </div>
        </div>
      </div>

      <Button
        type="button"
        variant="outline"
        className="mt-3 flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-xl border border-dashed border-stone-300 bg-white py-2.5 text-xs font-bold text-slate-600 shadow-none transition hover:border-orange-300 hover:bg-orange-50 hover:text-orange-500"
      >
        <FiPlus size={14} className="size-3.5" />
        <span>Add New Address</span>
      </Button>
    </section>
  );
}
