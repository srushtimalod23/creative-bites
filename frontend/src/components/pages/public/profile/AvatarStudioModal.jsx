import { useState, useEffect, useRef } from "react";
import { Dialog, DialogContent } from "@/components/ui/dialog";
import {
  avatarOptions,
  themeOptions,
  titleSuggestions,
} from "@/data/avatarStudioData";
import AvatarStudioHeader from "./avatarStudio/AvatarStudioHeader";
import AvatarSelectionTab from "./avatarStudio/AvatarSelectionTab";
import ThemeSelectionTab from "./avatarStudio/ThemeSelectionTab";
import PersonaTitleTab from "./avatarStudio/PersonaTitleTab";
import AvatarStudioFooter from "./avatarStudio/AvatarStudioFooter";
import ImageCropperModal from "@/components/ui/ImageCropperModal";

export default function AvatarStudioModal({
  open,
  onOpenChange,
  user,
  onSaveCustomization,
}) {
  const [activeTab, setActiveTab] = useState("avatar");
  const [selectedAvatar, setSelectedAvatar] = useState(
    user?.avatar || "pizza-maestro"
  );
  const [selectedProfileImage, setSelectedProfileImage] = useState(
    user?.profileImage || ""
  );
  const [selectedTheme, setSelectedTheme] = useState(user?.theme || "sunset");
  const [selectedTitle, setSelectedTitle] = useState(
    user?.foodieTitle || "Supreme Spice Explorer & Pizza Connoisseur"
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");
  const [photoSaved, setPhotoSaved] = useState(false);

  // Cropper state for profile photo upload
  const [cropOpen, setCropOpen] = useState(false);
  const [cropSrc, setCropSrc] = useState("");
  const prevOpenRef = useRef(false);

  useEffect(() => {
    if (open && !prevOpenRef.current) {
      setSelectedAvatar(user?.avatar || "pizza-maestro");
      setSelectedProfileImage(user?.profileImage || "");
      setSelectedTheme(user?.theme || "sunset");
      setSelectedTitle(
        user?.foodieTitle || "Supreme Spice Explorer & Pizza Connoisseur"
      );
      setError("");
      setPhotoSaved(false);
    }
    prevOpenRef.current = open;
  }, [open, user]);

  const handleSave = async () => {
    if (saving) return;
    setSaving(true);
    setError("");
    try {
      await onSaveCustomization({
        avatar: selectedAvatar,
        theme: selectedTheme,
        foodieTitle: selectedTitle,
        profileImage: selectedProfileImage,
      });
      onOpenChange(false);
    } catch (err) {
      setError(err?.message || "Failed to save profile customization.");
    } finally {
      setSaving(false);
    }
  };

  const handlePhotoFileSelect = (file) => {
    if (!file || !file.type?.startsWith("image/")) return;
    setError("");
    setPhotoSaved(false);
    const reader = new FileReader();
    reader.onload = (ev) => {
      if (typeof ev.target?.result === "string") {
        setCropSrc(ev.target.result);
        setCropOpen(true);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleCroppedPhotoSave = async (croppedDataUrl) => {
    setSelectedProfileImage(croppedDataUrl);
    setSaving(true);
    setError("");
    setPhotoSaved(false);
    try {
      await onSaveCustomization({
        avatar: selectedAvatar,
        theme: selectedTheme,
        foodieTitle: selectedTitle,
        profileImage: croppedDataUrl,
      });
      setPhotoSaved(true);
    } catch (err) {
      setError(err?.message || "Failed to save profile photo to server.");
    } finally {
      setSaving(false);
    }
  };

  const currentAvatar =
    avatarOptions.find((a) => a.id === selectedAvatar) || avatarOptions[1];
  const currentTheme =
    themeOptions.find((t) => t.id === selectedTheme) || themeOptions[0];

  return (
    <>
      <Dialog
        open={open && !cropOpen}
        onOpenChange={(nextOpen) => {
          if (!cropOpen) onOpenChange(nextOpen);
        }}
      >
        <DialogContent className="flex flex-col h-155 max-h-[88vh] w-[calc(100%-1.5rem)] max-w-2xl sm:max-w-3xl p-0 rounded-3xl bg-white shadow-2xl overflow-hidden border border-stone-200">
          {/* 1. Header & Tab Navigation Pills */}
          <AvatarStudioHeader
            activeTab={activeTab}
            setActiveTab={setActiveTab}
            selectedAvatar={selectedAvatar}
            selectedProfileImage={selectedProfileImage}
            currentAvatar={currentAvatar}
            currentTheme={currentTheme}
          />

          {/* 2. Scrollable Tabular Content Body */}
          <div className="flex-1 overflow-y-auto p-5 sm:p-6 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden">
            {error && (
              <div className="mb-4 rounded-xl border border-red-200 bg-red-50 px-4 py-2.5 text-xs font-semibold text-red-600">
                {error}
              </div>
            )}
            {photoSaved && !error && (
              <div className="mb-4 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs font-semibold text-emerald-700">
                Profile photo saved to your account!
              </div>
            )}
            {activeTab === "avatar" && (
              <AvatarSelectionTab
                avatarOptions={avatarOptions}
                selectedAvatar={selectedAvatar}
                setSelectedAvatar={(avatarId) => {
                  setSelectedAvatar(avatarId);
                  setSelectedProfileImage("");
                }}
                selectedProfileImage={selectedProfileImage}
                onSelectPhotoFile={handlePhotoFileSelect}
                onRemovePhoto={() => setSelectedProfileImage("")}
                currentAvatar={currentAvatar}
              />
            )}

            {activeTab === "theme" && (
              <ThemeSelectionTab
                themeOptions={themeOptions}
                selectedTheme={selectedTheme}
                setSelectedTheme={setSelectedTheme}
              />
            )}

            {activeTab === "title" && (
              <PersonaTitleTab
                user={user}
                currentTheme={currentTheme}
                currentAvatar={currentAvatar}
                selectedTitle={selectedTitle}
                setSelectedTitle={setSelectedTitle}
                titleSuggestions={titleSuggestions}
              />
            )}
          </div>

          {/* 3. Fixed Bottom Apply Section */}
          <AvatarStudioFooter
            currentAvatar={currentAvatar}
            selectedProfileImage={selectedProfileImage}
            currentTheme={currentTheme}
            saving={saving}
            onClose={() => onOpenChange(false)}
            onSave={handleSave}
          />
        </DialogContent>
      </Dialog>

      <ImageCropperModal
        open={cropOpen}
        onOpenChange={setCropOpen}
        imageSrc={cropSrc}
        cropType="profile"
        onCropSave={handleCroppedPhotoSave}
      />
    </>
  );
}
