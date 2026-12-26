import { FiShoppingBag } from "react-icons/fi";
import {
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from "@/components/ui/dialog";

export default function CheckoutHeader() {
  return (
    <div className="bg-white px-5 pb-5 pt-6 sm:px-7 sm:pb-6 sm:pt-7">
      <DialogHeader className="text-left">
        <div className="flex items-center gap-3">
          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 sm:h-12 sm:w-12">
            <FiShoppingBag
              size={21}
              strokeWidth={2}
              className="size-5 sm:size-5.5"
            />
          </div>

          <div className="min-w-0">
            <DialogTitle className="pr-10 text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
              Checkout
            </DialogTitle>

            <DialogDescription className="mt-0.5 text-xs text-slate-500 sm:text-sm">
              Complete your order details before placing your order.
            </DialogDescription>
          </div>
        </div>
      </DialogHeader>
    </div>
  );
}
