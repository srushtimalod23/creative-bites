import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { FiCreditCard, FiShoppingBag } from "react-icons/fi";
import {
  apiRequest,
  fetchRestaurantConfig,
  normalizeCustomerOrder,
} from "@/lib/api";

import {
  AddressModal,
  AddressSection,
  CheckoutHeader,
  CheckoutSubBar,
  DeliveryInstructionsSection,
  EmptyCartState,
  OrderBillSummary,
  OrderConfirmationModal,
  OrderItemsSection,
  PaymentMethodSection,
} from "../../components/pages/public/order";

const getInitialAddress = () => {
  try {
    const savedAddresses = JSON.parse(
      localStorage.getItem("cravebite_addresses") || "[]",
    );
    const defaultAddr =
      savedAddresses.find((a) => a.isDefault) || savedAddresses[0];
    if (defaultAddr) {
      return defaultAddr;
    }
    const savedUser = JSON.parse(
      localStorage.getItem("cravebite_user") || "{}",
    );
    return {
      type: "Home",
      name: `${savedUser.firstName || ""} ${savedUser.lastName || ""}`.trim(),
      phone: savedUser.phone || "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    };
  } catch {
    return {
      type: "Home",
      name: "",
      phone: "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    };
  }
};

export default function OrderPage({ cart = [], onBack, onConfirm }) {
  const navigate = useNavigate();

  const [orderConfirmed, setOrderConfirmed] = useState(false);
  const [placedOrder, setPlacedOrder] = useState(null);
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [deliveryInstruction, setDeliveryInstruction] = useState("");
  const [placingOrder, setPlacingOrder] = useState(false);
  const [orderError, setOrderError] = useState("");

  // Coupon state
  const [appliedCoupon, setAppliedCoupon] = useState(null);
  const [discountAmount, setDiscountAmount] = useState(0);
  const [couponError, setCouponError] = useState("");
  const [couponLoading, setCouponLoading] = useState(false);

  // Restaurant operational settings
  const [restaurantSettings, setRestaurantSettings] = useState({
    acceptingOrders: true,
    minOrderAmount: 0,
    packagingCharge: 0,
    gstPercentage: 0,
    avgPrepTimeMinutes: 20,
  });

  const [address, setAddress] = useState(getInitialAddress);
  const [addressForm, setAddressForm] = useState(address);
  const [addressFormOpen, setAddressFormOpen] = useState(false);

  // Load saved addresses from user's MongoDB profile & restaurant settings
  useEffect(() => {
    let cancelled = false;

    const loadCheckoutData = async () => {
      try {
        const restRes = await fetchRestaurantConfig();
        if (!cancelled && restRes?.settings) {
          setRestaurantSettings(restRes.settings);
        }
      } catch {
        // Keep fallback settings if unreachable
      }

      if (localStorage.getItem("cravebite_token")) {
        try {
          const addrRes = await apiRequest("/profile/addresses");
          if (!cancelled && Array.isArray(addrRes?.addresses) && addrRes.addresses.length > 0) {
            const normalized = addrRes.addresses.map((a) => ({
              ...a,
              id: a.id || a._id,
            }));
            localStorage.setItem("cravebite_addresses", JSON.stringify(normalized));
            const defaultAddr =
              normalized.find((a) => a.isDefault) || normalized[0];
            setAddress(defaultAddr);
          }
        } catch {
          // Keep current local address state
        }
      }
    };

    loadCheckoutData();
    return () => {
      cancelled = true;
    };
  }, []);

  const itemTotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  const deliveryFee = cart.length ? 40 : 0;
  const packagingCharge = cart.length
    ? Number(restaurantSettings.packagingCharge) || 0
    : 0;
  const taxAmount = cart.length
    ? Math.round((itemTotal * (Number(restaurantSettings.gstPercentage) || 0)) / 100)
    : 0;
  const finalTotal = Math.max(
    0,
    itemTotal + deliveryFee + packagingCharge + taxAmount - discountAmount,
  );

  const totalItems = cart.reduce((total, item) => total + item.quantity, 0);

  const handleApplyCoupon = async (code) => {
    setCouponError("");
    setCouponLoading(true);
    try {
      const res = await apiRequest("/offers/validate", {
        method: "POST",
        body: JSON.stringify({
          code,
          subtotal: itemTotal,
          deliveryFee,
        }),
      });
      setAppliedCoupon(res.offer);
      setDiscountAmount(Number(res.discountAmount) || 0);
    } catch (err) {
      setAppliedCoupon(null);
      setDiscountAmount(0);
      setCouponError(err.message || "Invalid coupon code");
    } finally {
      setCouponLoading(false);
    }
  };

  const handleRemoveCoupon = () => {
    setAppliedCoupon(null);
    setDiscountAmount(0);
    setCouponError("");
  };

  const handlePlaceOrder = async () => {
    if (!cart.length || placingOrder) return;
    setOrderError("");

    if (
      !address.name?.trim() ||
      !address.phone?.trim() ||
      !address.address?.trim() ||
      !address.city?.trim() ||
      !address.state?.trim() ||
      !address.pincode?.trim()
    ) {
      setOrderError("Please fill in your complete delivery address first.");
      setAddressForm(address);
      setAddressFormOpen(true);
      return;
    }

    setPlacingOrder(true);
    try {
      const payload = {
        items: cart.map((item) => ({
          ...(typeof (item._id || item.id) === "string" &&
          (item._id || item.id).length === 24
            ? { menuItem: item._id || item.id }
            : {}),
          name: item.name,
          quantity: item.quantity,
          price: item.price,
          image: item.image,
        })),
        orderType: "Delivery",
        addressDetails: {
          type: address.type || "Home",
          name: address.name.trim(),
          phone: address.phone.trim(),
          address: address.address.trim(),
          city: address.city.trim(),
          state: address.state.trim(),
          pincode: address.pincode.trim(),
        },
        paymentMethod,
        instructions: deliveryInstruction.trim(),
        couponCode: appliedCoupon?.code || "",
      };

      const res = await apiRequest("/orders", {
        method: "POST",
        body: JSON.stringify(payload),
      });

      if (res?.order) {
        const normalizedOrder = normalizeCustomerOrder(res.order);
        setPlacedOrder(normalizedOrder);

        try {
          const existing = JSON.parse(
            localStorage.getItem("cravebite_orders") || "[]",
          );
          localStorage.setItem(
            "cravebite_orders",
            JSON.stringify([normalizedOrder, ...existing]),
          );
          window.dispatchEvent(new Event("cravebite_orders_updated"));
        } catch {
          // ignore local cache sync errors
        }
      }

      setOrderConfirmed(true);
    } catch (err) {
      setOrderError(err.message || "Unable to place order. Please try again.");
    } finally {
      setPlacingOrder(false);
    }
  };

  const handleContinueBrowsing = () => {
    setOrderConfirmed(false);
    onConfirm?.();
    onBack?.();
  };

  const handleViewOrders = () => {
    setOrderConfirmed(false);
    onConfirm?.();
    navigate("/profile?tab=orders");
  };

  const handleEditAddress = () => {
    setAddressForm(address);
    setAddressFormOpen(true);
  };

  const handleAddAddress = () => {
    setAddressForm({
      type: "Home",
      name: address.name || "",
      phone: address.phone || "",
      address: "",
      city: "",
      state: "",
      pincode: "",
    });

    setAddressFormOpen(true);
  };

  const handleAddressChange = (field, value) => {
    setAddressForm((current) => ({
      ...current,
      [field]: value,
    }));
  };

  const handleSaveAddress = async () => {
    if (
      !addressForm.name.trim() ||
      !addressForm.phone.trim() ||
      !addressForm.address.trim() ||
      !addressForm.city.trim() ||
      !addressForm.state.trim() ||
      !addressForm.pincode.trim()
    ) {
      return;
    }

    setAddress(addressForm);
    setOrderError("");
    setAddressFormOpen(false);

    // Persist new address to user's MongoDB profile if authenticated
    if (localStorage.getItem("cravebite_token") && !addressForm._id && !addressForm.id) {
      try {
        const res = await apiRequest("/profile/addresses", {
          method: "POST",
          body: JSON.stringify({ ...addressForm, isDefault: true }),
        });
        if (Array.isArray(res?.addresses) && res.addresses.length > 0) {
          const normalized = res.addresses.map((a) => ({
            ...a,
            id: a.id || a._id,
          }));
          localStorage.setItem("cravebite_addresses", JSON.stringify(normalized));
        }
      } catch {
        // Non-blocking profile address save
      }
    }
  };

  const paymentMethods = [
    {
      id: "cod",
      title: "Cash on Delivery",
      description: "Pay when your order arrives",
      icon: FiShoppingBag,
    },
    {
      id: "upi",
      title: "UPI",
      description: "Google Pay, PhonePe, Paytm & more",
      icon: FiCreditCard,
    },
    {
      id: "card",
      title: "Credit / Debit Card",
      description: "Secure card payment",
      icon: FiCreditCard,
    },
  ];

  if (!cart.length) {
    return <EmptyCartState onBack={onBack} />;
  }

  return (
    <div className="min-h-screen bg-[#faf9f7]">
      {/* CHECKOUT SUB-BAR */}
      <CheckoutSubBar onBack={onBack} />

      {/* MAIN */}
      <main className="mx-auto max-w-6xl px-4 py-5 sm:px-6 sm:py-7">
        {/* TITLE */}
        <CheckoutHeader />

        {/* CHECKOUT GRID */}
        <div className="grid items-start gap-6 lg:grid-cols-2">
          {/* LEFT COLUMN */}
          <div className="space-y-5">
            {/* ADDRESS */}
            <AddressSection
              address={address}
              onAddAddress={handleAddAddress}
              onEditAddress={handleEditAddress}
            />

            {/* ORDER ITEMS */}
            <OrderItemsSection cart={cart} totalItems={totalItems} />

            {/* INSTRUCTIONS */}
            <DeliveryInstructionsSection
              deliveryInstruction={deliveryInstruction}
              onInstructionChange={setDeliveryInstruction}
            />

            {/* PAYMENT */}
            <PaymentMethodSection
              paymentMethods={paymentMethods}
              paymentMethod={paymentMethod}
              onSelectPaymentMethod={setPaymentMethod}
            />
          </div>

          {/* RIGHT COLUMN */}
          <OrderBillSummary
            totalItems={totalItems}
            itemTotal={itemTotal}
            deliveryFee={deliveryFee}
            packagingCharge={packagingCharge}
            taxAmount={taxAmount}
            gstPercentage={Number(restaurantSettings.gstPercentage) || 0}
            discountAmount={discountAmount}
            appliedCoupon={appliedCoupon}
            couponError={couponError}
            couponLoading={couponLoading}
            onApplyCoupon={handleApplyCoupon}
            onRemoveCoupon={handleRemoveCoupon}
            finalTotal={placedOrder?.total ?? finalTotal}
            address={address}
            paymentMethod={paymentMethod}
            onPlaceOrder={handlePlaceOrder}
            placingOrder={placingOrder}
            orderError={orderError}
            acceptingOrders={restaurantSettings.acceptingOrders !== false}
            minOrderAmount={Number(restaurantSettings.minOrderAmount) || 0}
            estimatedTime={`${Number(restaurantSettings.avgPrepTimeMinutes || 20) + 15}–${Number(restaurantSettings.avgPrepTimeMinutes || 20) + 25} minutes`}
          />
        </div>
      </main>

      {/* ORDER CONFIRMATION MODAL */}
      <OrderConfirmationModal
        isOpen={orderConfirmed}
        onClose={handleContinueBrowsing}
        onViewOrders={handleViewOrders}
        onContinueBrowsing={handleContinueBrowsing}
        orderNumber={placedOrder?.id}
        address={address}
        paymentMethod={paymentMethod}
        totalItems={totalItems}
        finalTotal={placedOrder?.total ?? finalTotal}
      />

      {/* ADDRESS MODAL */}
      <AddressModal
        isOpen={addressFormOpen}
        onClose={() => setAddressFormOpen(false)}
        addressForm={addressForm}
        onAddressChange={handleAddressChange}
        onSaveAddress={handleSaveAddress}
      />
    </div>
  );
}
