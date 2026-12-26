import { useState, useEffect } from "react";
import SettingsHeader from "./SettingsHeader";
import OperationsSection from "./sections/OperationsSection";
import KitchenTimingSection from "./sections/KitchenTimingSection";
import BillingTaxesSection from "./sections/BillingTaxesSection";
import KitchenPrintingSection from "./sections/KitchenPrintingSection";

export default function RestaurantSettingsView({
  restaurantSettings = {},
  setRestaurantSettings = () => {},
  onSaveSettings,
}) {
  const [formData, setFormData] = useState(restaurantSettings);
  const [savedSuccess, setSavedSuccess] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");

  useEffect(() => {
    setFormData(restaurantSettings || {});
  }, [restaurantSettings]);

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setErrorMessage("");
    try {
      if (onSaveSettings) {
        await onSaveSettings(formData);
      } else {
        setRestaurantSettings(formData);
      }
      setSavedSuccess(true);
      setTimeout(() => setSavedSuccess(false), 4000);
    } catch (err) {
      setErrorMessage(err.message || "Failed to save settings");
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Header & Save Button */}
      <SettingsHeader savedSuccess={savedSuccess} />

      {errorMessage && (
        <div className="rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600">
          {errorMessage}
        </div>
      )}

      {/* Settings Grid Sections */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Store Operations & Orders (Toggles) */}
        <OperationsSection
          acceptingOrders={formData.acceptingOrders}
          autoAcceptOrders={formData.autoAcceptOrders}
          soundAlerts={formData.soundAlerts}
          dineInReservations={formData.dineInReservations}
          onChange={handleInputChange}
        />

        {/* 2. Kitchen Timings & Preparation Hours */}
        <KitchenTimingSection
          kitchenOpeningTime={formData.kitchenOpeningTime}
          kitchenClosingTime={formData.kitchenClosingTime}
          avgPrepTimeMinutes={formData.avgPrepTimeMinutes}
          deliveryRadiusKm={formData.deliveryRadiusKm}
          onChange={handleInputChange}
        />

        {/* 3. Pricing, Taxes & Fees */}
        <BillingTaxesSection
          gstPercentage={formData.gstPercentage}
          packagingCharge={formData.packagingCharge}
          minOrderAmount={formData.minOrderAmount}
          onChange={handleInputChange}
        />

        {/* 4. Automated Kitchen Printing & Alerts */}
        <KitchenPrintingSection
          autoPrintKOT={formData.autoPrintKOT}
          smsUpdatesToCustomer={formData.smsUpdatesToCustomer}
          onChange={handleInputChange}
        />
      </div>
    </form>
  );
}
