import { useState } from "react";
import { Plus, ShoppingBag } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Separator } from "@/components/ui/separator";

import {
  INITIAL_FORM_STATE,
} from "./createOrder/orderConstants";
import CustomerSection from "./createOrder/CustomerSection";
import MenuPickerSection from "./createOrder/MenuPickerSection";
import SelectedItemsSection from "./createOrder/SelectedItemsSection";
import PaymentNotesSection from "./createOrder/PaymentNotesSection";
import OrderTotalSection from "./createOrder/OrderTotalSection";

export default function CreateOrderModal({
  isOpen,
  onClose,
  onCreateOrder,
  restaurantSettings = {},
}) {
  const [formData, setFormData] = useState(INITIAL_FORM_STATE);
  const [selectedItems, setSelectedItems] = useState([]);
  const [submitting, setSubmitting] = useState(false);
  const [formError, setFormError] = useState("");

  const updateField = (field, value) => {
    setFormError("");
    setFormData((prev) => ({ ...prev, [field]: value }));
  };

  // Pure quantity update function: handles adding, incrementing, decrementing, and auto-removal
  const updateQuantity = (itemOrName, delta, price = 0) => {
    setFormError("");
    const isObj = typeof itemOrName === "object" && itemOrName !== null;
    const name = isObj ? itemOrName.name : itemOrName;
    const itemPrice = isObj ? itemOrName.price : price;
    const menuItem = isObj ? itemOrName._id || itemOrName.id : undefined;

    setSelectedItems((prev) => {
      const existing = prev.find((i) => i.name === name);
      if (!existing && delta > 0) {
        return [...prev, { menuItem, name, price: itemPrice, quantity: delta }];
      }
      return prev
        .map((i) => (i.name === name ? { ...i, quantity: i.quantity + delta } : i))
        .filter((i) => i.quantity > 0);
    });
  };

  const removeItem = (name) => {
    setSelectedItems((prev) => prev.filter((i) => i.name !== name));
  };

  const subtotal = selectedItems.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );
  const deliveryFee = selectedItems.length > 0 && formData.orderType === "Delivery" ? 40 : 0;
  const packagingCharge =
    selectedItems.length > 0 ? Number(restaurantSettings?.packagingCharge) || 0 : 0;
  const gstPercentage = Number(restaurantSettings?.gstPercentage) || 0;
  const taxAmount =
    selectedItems.length > 0 ? Math.round((subtotal * gstPercentage) / 100) : 0;
  const totalAmount = Math.max(0, subtotal + deliveryFee + packagingCharge + taxAmount);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (submitting) return;
    setFormError("");

    if (!formData.customerName.trim()) {
      setFormError("Please enter the customer name.");
      return;
    }

    const digitsOnly = formData.customerPhone.replace(/\D/g, "");
    if (digitsOnly.length < 10) {
      setFormError("Please enter a valid 10-digit customer phone number.");
      return;
    }

    if (formData.orderType === "Dine-in" && !formData.tableNumber?.trim()) {
      setFormError("Please select a table number for Dine-in orders.");
      return;
    }

    if (formData.orderType === "Delivery" && !formData.deliveryAddress.trim()) {
      setFormError("Please enter the delivery address.");
      return;
    }

    if (selectedItems.length === 0) {
      setFormError("Please add at least 1 dish from the menu.");
      return;
    }

    const orderPayload = {
      customerName: formData.customerName.trim(),
      customerPhone: formData.customerPhone.trim(),
      orderType: formData.orderType,
      tableNumber: formData.orderType === "Dine-in" ? formData.tableNumber : "",
      deliveryAddress:
        formData.orderType === "Delivery" ? formData.deliveryAddress.trim() : "",
      items: selectedItems,
      paymentMethod: formData.paymentStatus,
      instructions: formData.instructions.trim(),
    };

    setSubmitting(true);
    try {
      await onCreateOrder(orderPayload);
      onClose();
      setFormData(INITIAL_FORM_STATE);
      setSelectedItems([]);
      setFormError("");
    } catch (err) {
      setFormError(err.message || "Failed to save order to database.");
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        {/* Fixed Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-stone-200/80 shrink-0 bg-white pr-12">
          <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
            <ShoppingBag className="size-4 text-orange-500" />
            <span>Create Manual Kitchen Order (KOT)</span>
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Take a phone or direct walk-in order and route it directly to the live kitchen queue.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={handleSubmit} className="flex-1 min-h-0 flex flex-col overflow-hidden">
          {/* Scrollable Form Body composed of modular sections */}
          <div
            style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
            className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-4 text-xs scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
          >
            {/* Section 1: Customer Details & Fulfillment */}
            <CustomerSection formData={formData} updateField={updateField} />

            <Separator className="bg-stone-200/80" />

            {/* Section 2: Quick Menu Dish Selector */}
            <MenuPickerSection
              isOpen={isOpen}
              onAddItem={(item) => updateQuantity(item, 1, item.price)}
            />

            {/* Section 3: Selected Order Items Table */}
            <SelectedItemsSection
              selectedItems={selectedItems}
              onUpdateQuantity={updateQuantity}
              onRemoveItem={removeItem}
            />

            <Separator className="bg-stone-200/80" />

            {/* Section 4: Payment Status & Chef Preparation Notes */}
            <PaymentNotesSection formData={formData} updateField={updateField} />

            {/* Section 5: Order Total Summary Card */}
            <OrderTotalSection
              subtotal={subtotal}
              deliveryFee={deliveryFee}
              packagingCharge={packagingCharge}
              taxAmount={taxAmount}
              gstPercentage={gstPercentage}
              totalAmount={totalAmount}
            />
          </div>

          {formError && (
            <div className="mx-5 mb-2 rounded-xl border border-rose-200 bg-rose-50 px-3.5 py-2 text-xs font-semibold text-rose-700">
              {formError}
            </div>
          )}

          {/* Fixed Footer */}
          <DialogFooter className="p-4 sm:px-6 sm:py-3.5 border-t border-stone-200 bg-stone-50/80 shrink-0 m-0 flex items-center justify-end gap-2 rounded-b-xl">
            <Button
              type="button"
              variant="outline"
              size="sm"
              disabled={submitting}
              onClick={onClose}
              className="text-xs cursor-pointer"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              size="sm"
              disabled={selectedItems.length === 0 || submitting}
              className="bg-orange-500 text-white hover:bg-orange-600 text-xs font-bold cursor-pointer gap-1.5"
            >
              <span>{submitting ? "Sending..." : "Send to Kitchen (KOT)"}</span>
              <Plus className="size-3.5" />
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
