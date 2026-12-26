import {
  FiMinus,
  FiPlus,
  FiShoppingBag,
  FiTrash2,
} from "react-icons/fi";

import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function CartSheet({
  cart,
  setCart,
  open,
  onOpenChange,
  onPlaceOrder,
}) {
  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cart.length > 0 ? 40 : 0;
  const total = subtotal + deliveryFee;

  const updateQuantity = (id, change) => {
    setCart((currentCart) =>
      currentCart
        .map((item) =>
          item.id === id
            ? { ...item, quantity: item.quantity + change }
            : item,
        )
        .filter((item) => item.quantity > 0),
    );
  };

  const removeItem = (id) => {
    setCart((currentCart) =>
      currentCart.filter((item) => item.id !== id),
    );
  };

  return (
    <Sheet open={open} onOpenChange={onOpenChange}>
      <SheetContent
        side="right"
        className="flex h-full w-full max-w-107.5 flex-col overflow-hidden border-stone-200 bg-stone-50 px-3 sm:px-4 md:max-w-md lg:px-5"
      >
        {/* Header */}
        <SheetHeader className="shrink-0 border-b border-stone-200 pb-3 pt-1 sm:pb-4">
          <SheetTitle className="flex items-center gap-2.5 text-lg font-black text-slate-900 sm:gap-3 sm:text-xl md:text-2xl">
            <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-orange-100 text-orange-500 sm:h-10 sm:w-10">
              <FiShoppingBag size={17} className="size-4.25 sm:size-4.75" />
            </span>
            <span className="truncate">Your Cart</span>
            {cart.length > 0 && (
              <Badge className="h-auto shrink-0 rounded-full border-transparent bg-orange-100 px-2 py-0.5 text-[10px] font-bold text-orange-600 shadow-none hover:bg-orange-100 sm:px-2.5 sm:text-xs">
                {cart.length}
              </Badge>
            )}
          </SheetTitle>

          <SheetDescription className="mt-1 text-[11px] leading-4.5 text-slate-500 sm:text-xs sm:leading-5 md:text-sm md:leading-6">
            Review your items before placing your order.
          </SheetDescription>
        </SheetHeader>

        {cart.length === 0 ? (
          <div className="flex min-h-0 flex-1 flex-col items-center justify-center px-2 text-center sm:px-4">
            <div className="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-orange-50 text-orange-500 sm:h-20 sm:w-20">
              <FiShoppingBag size={27} className="size-6.75 sm:size-8" />
            </div>

            <h3 className="mt-4 text-base font-bold text-slate-900 sm:mt-5 sm:text-lg md:text-xl">
              Your cart is empty
            </h3>

            <p className="mt-2 max-w-67.5 text-[11px] leading-4.5 text-slate-500 sm:max-w-xs sm:text-xs sm:leading-5 md:text-sm md:leading-6">
              Looks like you haven't added anything yet. Explore our menu and find something delicious.
            </p>

            <Button
              type="button"
              onClick={() => onOpenChange(false)}
              className="mt-5 h-10 cursor-pointer rounded-xl bg-slate-900 px-5 text-xs font-bold text-white shadow-none hover:bg-orange-500 sm:mt-6 sm:h-11 sm:px-6 sm:text-sm"
            >
              Explore Menu
            </Button>
          </div>
        ) : (
          <div className="flex min-h-0 flex-1 flex-col">
            {/* Cart Items */}
            <div className="min-h-0 flex-1 space-y-2.5 overflow-y-auto py-3 pr-0.5 sm:space-y-3 sm:py-4 sm:pr-1 scrollbar-none ms-overflow-style:none [&::-webkit-scrollbar]:hidden">
              {cart.map((item) => (
                <div
                  key={item.id}
                  className="rounded-xl border border-stone-200 bg-white p-2.5 shadow-sm sm:rounded-2xl sm:p-3.5"
                >
                  <div className="flex gap-2.5 sm:gap-3">
                    {/* Image */}
                    <img
                      src={item.image}
                      alt={item.name}
                      className="h-15.5 w-15.5 shrink-0 rounded-lg object-cover sm:h-18 sm:w-18 sm:rounded-xl md:h-20 md:w-20"
                    />

                    <div className="min-w-0 flex-1">
                      {/* Name + Delete */}
                      <div className="flex items-start justify-between gap-1">
                        <h4 className="line-clamp-2 min-w-0 text-[11px] font-bold leading-4 text-slate-900 sm:text-xs sm:leading-4.5 md:text-sm md:leading-5">
                          {item.name}
                        </h4>

                        <Button
                          type="button"
                          variant="ghost"
                          size="icon"
                          onClick={() => removeItem(item.id)}
                          aria-label={`Remove ${item.name}`}
                          className="flex h-7 w-7 shrink-0 cursor-pointer items-center justify-center rounded-lg p-0 text-slate-400 transition hover:bg-red-50 hover:text-red-500 active:scale-95 sm:h-8 sm:w-8"
                        >
                          <FiTrash2 size={13} className="size-3.25 sm:size-3.75" />
                        </Button>
                      </div>

                      {/* Price */}
                      <p className="mt-0.5 text-[11px] font-bold text-orange-500 sm:mt-1 sm:text-xs md:text-sm">
                        ₹{item.price}
                      </p>

                      {/* Quantity + Total */}
                      <div className="mt-2 flex items-center justify-between gap-2 sm:mt-2.5 sm:gap-3">
                        <div className="flex shrink-0 items-center rounded-lg border border-stone-200 bg-stone-50 sm:rounded-xl">
                          {/* Minus */}
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, -1)}
                            aria-label={`Decrease ${item.name} quantity`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-l-lg rounded-r-none p-0 text-slate-500 shadow-none transition hover:bg-white hover:text-orange-500 active:scale-95 sm:h-8 sm:w-8 sm:rounded-l-xl sm:rounded-r-none"
                          >
                            <FiMinus size={11} className="size-2.75 sm:size-3.25" />
                          </Button>

                          {/* Quantity */}
                          <span className="flex h-7 min-w-7 items-center justify-center border-x border-stone-200 px-1.5 text-[11px] font-bold text-slate-900 sm:h-8 sm:min-w-8 sm:px-2 sm:text-xs md:text-sm">
                            {item.quantity}
                          </span>

                          {/* Plus */}
                          <Button
                            type="button"
                            variant="ghost"
                            size="icon"
                            onClick={() => updateQuantity(item.id, 1)}
                            aria-label={`Increase ${item.name} quantity`}
                            className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-r-lg rounded-l-none p-0 text-slate-500 shadow-none transition hover:bg-white hover:text-orange-500 active:scale-95 sm:h-8 sm:w-8 sm:rounded-r-xl sm:rounded-l-none"
                          >
                            <FiPlus size={11} className="size-2.75 sm:size-3.25" />
                          </Button>
                        </div>

                        <p className="shrink-0 text-[11px] font-black text-slate-900 sm:text-xs md:text-sm">
                          ₹{item.price * item.quantity}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Compact Order Summary */}
            <div className="shrink-0 border-t border-stone-200 bg-stone-50 py-2.5 sm:py-3">
              <div className="rounded-xl border border-stone-200 bg-white px-3 py-2.5 shadow-sm sm:rounded-2xl sm:px-4 sm:py-3.5">
                <div className="space-y-1.5 sm:space-y-2.5">
                  {/* Subtotal */}
                  <div className="flex items-center justify-between text-[11px] sm:text-xs md:text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-semibold text-slate-900">₹{subtotal}</span>
                  </div>

                  {/* Delivery */}
                  <div className="flex items-center justify-between text-[11px] sm:text-xs md:text-sm">
                    <span className="text-slate-500">Delivery fee</span>
                    <span className="font-semibold text-slate-900">₹{deliveryFee}</span>
                  </div>

                  <Separator />

                  {/* Total */}
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-bold text-slate-900 sm:text-base">Total</span>
                    <span className="text-base font-black text-slate-900 sm:text-lg">₹{total}</span>
                  </div>
                </div>

                {/* Place Order */}
                <Button
                  type="button"
                  onClick={onPlaceOrder}
                  className="mt-2.5 h-10 w-full cursor-pointer rounded-xl bg-orange-500 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600 active:scale-[0.99] sm:mt-3 sm:h-11 sm:text-sm"
                >
                  Place Order
                </Button>

                <p className="mt-1.5 text-center text-[8px] leading-3.5 text-slate-400 sm:mt-2 sm:text-[10px] sm:leading-4 md:text-[11px]">
                  Delivery fee may vary based on your location.
                </p>
              </div>
            </div>
          </div>
        )}
      </SheetContent>
    </Sheet>
  );
}
