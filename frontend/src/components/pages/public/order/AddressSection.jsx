import { motion } from "framer-motion";
import { FiEdit2, FiHome, FiPhone, FiPlus } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

export default function AddressSection({
  address,
  onAddAddress,
  onEditAddress,
}) {
  return (
    <motion.section
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      className="overflow-hidden rounded-2xl border border-stone-200 bg-white shadow-sm"
    >
      <div className="flex items-center justify-between border-b border-stone-100 px-5 py-4 sm:px-6">
        <div>
          <p className="text-[10px] font-extrabold uppercase tracking-[0.16em] text-orange-500">Step 1</p>
          <h2 className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">Delivery Address</h2>
        </div>

        <Button
          type="button"
          variant="ghost"
          onClick={onAddAddress}
          className="flex h-auto cursor-pointer items-center gap-1.5 rounded-lg px-2.5 py-2 text-xs font-bold text-orange-500 transition hover:bg-orange-50 hover:text-orange-500"
        >
          <FiPlus size={15} />
          Add New
        </Button>
      </div>

      <div className="p-5 sm:p-6">
        <div className="rounded-xl border border-orange-100 bg-orange-50/60 p-4">
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white">
              <FiHome size={18} />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2">
                <h3 className="text-sm font-extrabold text-slate-900">{address.type}</h3>
                <Badge className="rounded-full border-0 bg-white px-2 py-0.5 text-[9px] font-extrabold uppercase tracking-wide text-orange-500 shadow-none hover:bg-white">
                  Default
                </Badge>
              </div>

              <p className="mt-2 text-sm font-bold text-slate-800">
                {address.name || "No recipient name"}
              </p>
              <p className="mt-1 text-xs leading-5 text-slate-500">
                {address.address
                  ? `${address.address}, ${address.city}, ${address.state} - ${address.pincode}`
                  : "No delivery address saved yet. Click Edit or Add New to enter your address."}
              </p>

              {address.phone && (
                <div className="mt-2 flex items-center gap-1.5 text-xs text-slate-500">
                  <FiPhone size={12} />
                  {address.phone}
                </div>
              )}
            </div>

            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={onEditAddress}
              className="flex h-9 w-9 shrink-0 cursor-pointer items-center justify-center rounded-lg bg-white p-0 text-slate-500 shadow-sm transition hover:bg-white hover:text-orange-500"
              aria-label="Edit address"
            >
              <FiEdit2 size={15} />
            </Button>
          </div>
        </div>
      </div>
    </motion.section>
  );
}

