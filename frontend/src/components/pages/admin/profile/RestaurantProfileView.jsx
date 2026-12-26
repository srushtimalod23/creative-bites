import { useState, useEffect } from "react";
import ProfileHeader from "./ProfileHeader";
import ProfileHeroBanner from "./ProfileHeroBanner";
import BasicInfoSection from "./sections/BasicInfoSection";
import ContactInfoSection from "./sections/ContactInfoSection";
import LocationSection from "./sections/LocationSection";
import ComplianceSocialSection from "./sections/ComplianceSocialSection";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

export default function RestaurantProfileView({
  restaurantProfile = {},
  setRestaurantProfile = () => {},
  onSaveProfile,
}) {
  const [formData, setFormData] = useState(restaurantProfile);
  const [saveSuccess, setSaveSuccess] = useState(false);
  const [toastMessage, setToastMessage] = useState("");

  useEffect(() => {
    setFormData(restaurantProfile || {});
  }, [restaurantProfile]);

  // Image Cropper States for Cover and Profile Photo
  const [cropModalOpen, setCropModalOpen] = useState(false);
  const [cropTarget, setCropTarget] = useState("cover"); // "cover" | "logo"
  const [cropImageSrc, setCropImageSrc] = useState("");

  const showToast = (msg) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(""), 3500);
  };

  const handleInputChange = (field, value) => {
    setFormData((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  const handleSocialChange = (key, value) => {
    setFormData((prev) => ({
      ...prev,
      socialLinks: {
        ...prev.socialLinks,
        [key]: value,
      },
    }));
  };

  const handleAddCuisine = (cuisine) => {
    if (!cuisine) return;
    if (!formData.cuisineTypes?.includes(cuisine)) {
      setFormData((prev) => ({
        ...prev,
        cuisineTypes: [...(prev.cuisineTypes || []), cuisine],
      }));
    }
  };

  const handleRemoveCuisine = (cuisineToRemove) => {
    setFormData((prev) => ({
      ...prev,
      cuisineTypes: (prev.cuisineTypes || []).filter((c) => c !== cuisineToRemove),
    }));
  };

  // Unified image file selection handler (eliminates duplicate FileReader code)
  const handleImageSelect = (target, e) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (!file.type.startsWith("image/")) {
      alert("Please upload a valid image file (PNG, JPG, WebP)");
      return;
    }

    const reader = new FileReader();
    reader.onload = (uploadEvent) => {
      const dataUrl = uploadEvent.target?.result;
      if (typeof dataUrl === "string") {
        setCropTarget(target);
        setCropImageSrc(dataUrl);
        setCropModalOpen(true);
      }
    };
    reader.readAsDataURL(file);
    e.target.value = "";
  };

  // Callback when crop modal confirms image crop (immediately persists to MongoDB)
  const handleCropSave = async (croppedDataUrl) => {
    const updatedProfile =
      cropTarget === "cover"
        ? { ...formData, bannerImage: croppedDataUrl }
        : { ...formData, logoImage: croppedDataUrl };

    setFormData(updatedProfile);
    try {
      if (onSaveProfile) {
        await onSaveProfile(updatedProfile);
        showToast(
          cropTarget === "cover"
            ? "Cover photo uploaded and saved to database!"
            : "Profile photo uploaded and saved to database!"
        );
      } else {
        setRestaurantProfile(updatedProfile);
        showToast(
          cropTarget === "cover"
            ? "Cover photo cropped and updated!"
            : "Profile photo cropped and updated!"
        );
      }
    } catch (err) {
      showToast(err.message || "Failed to save uploaded photo to database");
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    try {
      if (onSaveProfile) {
        await onSaveProfile(formData);
      } else {
        setRestaurantProfile(formData);
      }
      setSaveSuccess(true);
      showToast("Restaurant profile saved to database!");
      setTimeout(() => setSaveSuccess(false), 4000);
    } catch (err) {
      showToast(err.message || "Failed to save restaurant profile");
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-6">
      {/* Top Header & Save Button */}
      <ProfileHeader saveSuccess={saveSuccess} toastMessage={toastMessage} />

      {/* Hero Banner with Cover Photo, Avatar, Badges & Crop Upload Triggers */}
      <ProfileHeroBanner
        bannerImage={formData.bannerImage}
        logoImage={formData.logoImage}
        name={formData.name}
        establishedYear={formData.establishedYear}
        totalReviews={formData.totalReviews}
        rating={formData.rating}
        onImageSelect={handleImageSelect}
      />

      {/* Structured Sections Grid */}
      <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
        {/* 1. Basic Restaurant Information & Cuisine Badges */}
        <BasicInfoSection
          name={formData.name}
          tagline={formData.tagline}
          cuisineTypes={formData.cuisineTypes}
          onChange={handleInputChange}
          onAddCuisine={handleAddCuisine}
          onRemoveCuisine={handleRemoveCuisine}
        />

        {/* 2. Management & Contact Hotlines */}
        <ContactInfoSection
          managerName={formData.managerName}
          managerRole={formData.managerRole}
          contactPhone={formData.contactPhone}
          kitchenHotline={formData.kitchenHotline}
          businessEmail={formData.businessEmail}
          onChange={handleInputChange}
        />

        {/* 3. Physical Address & Location */}
        <LocationSection
          address={formData.address}
          city={formData.city}
          state={formData.state}
          postalCode={formData.postalCode}
          googleMapsUrl={formData.googleMapsUrl}
          onChange={handleInputChange}
        />

        {/* 4. Legal Compliance, Social Handles & Hygiene Rating */}
        <ComplianceSocialSection
          fssaiNumber={formData.fssaiNumber}
          gstinNumber={formData.gstinNumber}
          socialLinks={formData.socialLinks}
          hygieneRating={formData.hygieneRating}
          onChange={handleInputChange}
          onSocialChange={handleSocialChange}
        />
      </div>

      {/* Interactive Image Cropper Modal */}
      <ImageCropperModal
        open={cropModalOpen}
        onOpenChange={setCropModalOpen}
        imageSrc={cropImageSrc}
        cropType={cropTarget === "cover" ? "cover" : "profile"}
        title={
          cropTarget === "cover"
            ? "Crop & Adjust Cover Photo"
            : "Crop & Adjust Profile Photo"
        }
        onCropSave={handleCropSave}
      />
    </form>
  );
}
