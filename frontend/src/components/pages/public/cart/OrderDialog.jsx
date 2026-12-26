import { useState } from "react";
import { FiX } from "react-icons/fi";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import { defaultDeliveryAddress } from "@/data/orderData";
import CheckoutHeader from "./order/CheckoutHeader";
import CheckoutAddress from "./order/CheckoutAddress";
import CheckoutItems from "./order/CheckoutItems";
import CheckoutInstructions from "./order/CheckoutInstructions";
import CheckoutPayment from "./order/CheckoutPayment";
import CheckoutBillSummary from "./order/CheckoutBillSummary";
import OrderConfirmedView from "./order/OrderConfirmedView";

export default function OrderDialog({
  open,
  onOpenChange,
  cart = [],
  onConfirm,
}) {
  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [deliveryInstruction, setDeliveryInstruction] = useState("");
  const [address] = useState(defaultDeliveryAddress);

  const itemTotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0,
  );
  const deliveryFee = cart.length > 0 ? 40 : 0;
  const finalTotal = itemTotal + deliveryFee;

  const handleConfirmOrder = () => {
    setOrderConfirmed(true);
  };

  const handleClose = () => {
    onConfirm();
    setOrderConfirmed(false);
    setDeliveryInstruction("");
    setPaymentMethod("cod");
    onOpenChange(false);
  };

  const handleDialogChange = (isOpen) => {
    if (!isOpen) {
      setOrderConfirmed(false);
    }
    onOpenChange(isOpen);
  };

  return (
    <Dialog open={open} onOpenChange={handleDialogChange}>
      <DialogContent
        showCloseButton={false}
        className="max-h-[calc(100vh-1rem)] w-[calc(100%-1rem)] max-w-225 overflow-x-hidden overflow-y-auto rounded-2xl border-stone-200 bg-stone-50 p-0 shadow-2xl scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden sm:max-h-[92vh] sm:w-[calc(100%-2rem)] sm:rounded-3xl"
      >
        {/* Close Button */}
        <Button
          type="button"
          variant="ghost"
          size="icon"
          onClick={() => onOpenChange(false)}
          aria-label="Close checkout"
          className="absolute right-3 top-3 z-30 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full bg-white p-0 text-slate-500 shadow-sm transition hover:bg-stone-100 hover:text-slate-900 active:scale-95 sm:right-5 sm:top-5"
        >
          <FiX size={16} strokeWidth={2.5} className="size-4" />
        </Button>

        {!orderConfirmed ? (
          <>
            <CheckoutHeader />

            <div className="border-t border-stone-200 p-4 sm:p-6">
              <div className="grid gap-5 lg:grid-cols-[1fr_340px]">
                {/* Left Column */}
                <div className="min-w-0 space-y-5">
                  <CheckoutAddress address={address} />
                  <CheckoutItems cart={cart} />
                  <CheckoutInstructions
                    value={deliveryInstruction}
                    onChange={setDeliveryInstruction}
                  />
                  <CheckoutPayment
                    paymentMethod={paymentMethod}
                    onSelectPayment={setPaymentMethod}
                  />
                </div>

                {/* Right Column - Bill Summary */}
                <CheckoutBillSummary
                  itemTotal={itemTotal}
                  deliveryFee={deliveryFee}
                  finalTotal={finalTotal}
                  cartEmpty={cart.length === 0}
                  onPlaceOrder={handleConfirmOrder}
                />
              </div>
            </div>
          </>
        ) : (
          <OrderConfirmedView
            address={address}
            finalTotal={finalTotal}
            onContinue={handleClose}
          />
        )}
      </DialogContent>
    </Dialog>
  );
}