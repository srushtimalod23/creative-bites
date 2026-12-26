import React from "react";
import { useOutletContext } from "react-router-dom";
import RestaurantProfileView from "@/components/pages/admin/profile/RestaurantProfileView";

export default function AdminProfile() {
  const {
    restaurantProfile,
    setRestaurantProfile,
    onSaveRestaurantProfile,
  } = useOutletContext();

  return (
    <RestaurantProfileView
      restaurantProfile={restaurantProfile}
      setRestaurantProfile={setRestaurantProfile}
      onSaveProfile={onSaveRestaurantProfile}
    />
  );
}
