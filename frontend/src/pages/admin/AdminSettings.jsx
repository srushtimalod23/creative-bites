import React from "react";
import { useOutletContext } from "react-router-dom";
import RestaurantSettingsView from "@/components/pages/admin/settings/RestaurantSettingsView";

export default function AdminSettings() {
  const {
    restaurantSettings,
    setRestaurantSettings,
    onSaveRestaurantSettings,
  } = useOutletContext();

  return (
    <RestaurantSettingsView
      restaurantSettings={restaurantSettings}
      setRestaurantSettings={setRestaurantSettings}
      onSaveSettings={onSaveRestaurantSettings}
    />
  );
}
