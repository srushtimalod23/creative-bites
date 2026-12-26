import { FiShoppingBag } from "react-icons/fi";
import { Badge } from "@/components/ui/badge";

export default function CheckoutItems({ cart = [] }) {
  return (
    <section>
      <div className="mb-3">
        <h3 className="text-base font-black text-slate-900">Your Order</h3>
        <p className="mt-0.5 text-xs text-slate-400">
          {cart.length} {cart.length === 1 ? "item" : "items"} in your cart
        </p>
      </div>

      <div className="overflow-hidden rounded-2xl border border-stone-200 bg-white">
        {cart.length > 0 ? (
          cart.map((item, index) => (
            <div
              key={item.id}
              className={`flex gap-3 p-3.5 sm:p-4 ${
                index !== cart.length - 1 ? "border-b border-stone-100" : ""
              }`}
            >
              {/* Food Image */}
              <div className="h-16 w-16 shrink-0 overflow-hidden rounded-xl bg-stone-100 sm:h-20 sm:w-20">
                <img
                  src={item.image}
                  alt={item.name}
                  className="h-full w-full object-cover"
                />
              </div>

              {/* Food Details */}
              <div className="min-w-0 flex-1">
                <h4 className="truncate text-sm font-black text-slate-900">
                  {item.name}
                </h4>
                <p className="mt-1 text-xs text-slate-400">
                  ₹{item.price} × {item.quantity}
                </p>

                <Badge className="mt-2 inline-flex h-auto items-center rounded-md border-transparent bg-stone-100 px-2 py-1 text-[10px] font-bold text-slate-500 shadow-none hover:bg-stone-100">
                  Qty: {item.quantity}
                </Badge>
              </div>

              {/* Item Total */}
              <div className="shrink-0 text-right">
                <p className="text-sm font-black text-slate-900">
                  ₹{item.price * item.quantity}
                </p>
              </div>
            </div>
          ))
        ) : (
          <div className="p-6 text-center">
            <FiShoppingBag size={25} className="mx-auto text-slate-300" />
            <p className="mt-2 text-sm font-bold text-slate-500">
              Your cart is empty
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
