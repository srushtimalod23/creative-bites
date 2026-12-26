import { Fragment } from "react";
import {
  Palette,
  CheckCircle2,
  X,
  Check,
  Lock,
  LogOut,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Separator } from "@/components/ui/separator";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";
import {
  profileFormFields,
  passwordFormFields,
  dietaryPreferenceItems,
  notificationPreferenceItems,
} from "@/data/profileData";

const CARD_BASE_CLASS = "rounded-2xl border border-stone-200 bg-white shadow-sm";

const PREFERENCE_SECTIONS = [
  {
    title: "Dietary Preferences",
    description: "Personalize menu recommendations to match your dietary lifestyle.",
    items: dietaryPreferenceItems,
  },
  {
    title: "Notifications & Alerts",
    description: "Control how CraveBite updates you about orders and promos.",
    items: notificationPreferenceItems,
  },
];

/* =========================================================
   REUSABLE SECTION CARD HEADER
========================================================= */

function SectionHeader({ title, description, badge, size = "lg" }) {
  const titleSize = size === "lg" ? "text-lg sm:text-xl" : "text-base sm:text-lg";
  return (
    <CardHeader className="border-b border-stone-100 p-4 pb-3 sm:p-5 sm:pb-3">
      <div className="flex items-center justify-between">
        <div>
          <CardTitle className={`font-black text-slate-900 ${titleSize}`}>
            {title}
          </CardTitle>
          <CardDescription className="text-xs text-slate-500 sm:text-sm">
            {description}
          </CardDescription>
        </div>
        {badge}
      </div>
    </CardHeader>
  );
}

/* =========================================================
   REUSABLE FORM ALERT BANNER
========================================================= */

function FormAlert({ message, error, className = "mb-5" }) {
  const isSuccess = Boolean(message);
  const text = message || error;
  if (!text) return null;

  const Icon = isSuccess ? CheckCircle2 : X;
  return (
    <div
      className={`flex items-center gap-2 rounded-xl border px-4 py-3 text-xs font-semibold ${className} ${
        isSuccess
          ? "border-emerald-200 bg-emerald-50 text-emerald-700"
          : "border-red-200 bg-red-50 text-red-600"
      }`}
    >
      <Icon
        size={16}
        className={`shrink-0 ${isSuccess ? "text-emerald-600" : "text-red-500"}`}
      />
      <span>{text}</span>
    </div>
  );
}

/* =========================================================
   REUSABLE SETTINGS FORM FIELD
========================================================= */

function SettingsField({
  id,
  label,
  type = "text",
  required,
  value,
  onChange,
  placeholder,
  className,
}) {
  return (
    <div className={className}>
      <Label htmlFor={id} className="mb-1 block text-xs font-bold text-slate-700">
        {label}
      </Label>
      <Input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="h-10 w-full rounded-xl border border-stone-200 bg-stone-50/60 px-3 text-xs font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 sm:text-sm"
      />
    </div>
  );
}

/* =========================================================
   PREFERENCE CARD COMPONENT
========================================================= */

function PreferenceCard({
  title,
  description,
  items,
  preferences,
  onTogglePreference,
}) {
  return (
    <Card className={CARD_BASE_CLASS}>
      <SectionHeader title={title} description={description} />
      <CardContent className="space-y-3 p-4 pt-3.5 sm:p-5 sm:pt-4">
        {items.map((item, index) => (
          <Fragment key={item.key}>
            {index > 0 && <Separator className="bg-stone-100" />}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs font-bold text-slate-900 sm:text-sm">
                  {item.title}
                </p>
                <p className="text-[11px] text-slate-500">{item.description}</p>
              </div>
              <Checkbox
                checked={preferences[item.key]}
                onCheckedChange={() => onTogglePreference(item.key)}
                className="h-4 w-4 cursor-pointer accent-orange-500"
              />
            </div>
          </Fragment>
        ))}
      </CardContent>
    </Card>
  );
}

/* =========================================================
   MAIN SETTINGS SECTION
========================================================= */

export default function SettingsSection({
  user,
  currentAvatarConfig,
  onOpenAvatarStudio,
  profileForm,
  setProfileForm,
  onProfileSave,
  profileMessage,
  profileError,
  passwordForm,
  setPasswordForm,
  onPasswordSave,
  passwordMessage,
  passwordError,
  preferences,
  onTogglePreference,
  onOpenLogout,
}) {
  const updateProfileField = (key, value) => {
    setProfileForm((prev) => ({ ...prev, [key]: value }));
  };

  const updatePasswordField = (key, value) => {
    setPasswordForm((prev) => ({ ...prev, [key]: value }));
  };

  return (
    <div className="space-y-4">
      {/* Style Customization Quick Card */}
      <Card className="overflow-hidden rounded-2xl border border-orange-200 bg-linear-to-r from-orange-50 via-white to-amber-50 p-4 sm:p-4.5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex items-center gap-4">
            <div className="flex h-14 w-14 shrink-0 items-center justify-center overflow-hidden rounded-2xl bg-white text-3xl shadow-md">
              {user?.profileImage ? (
                <img
                  src={user.profileImage}
                  alt={user.firstName || "Profile"}
                  className="h-full w-full object-cover"
                />
              ) : (
                currentAvatarConfig.emoji
              )}
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="text-base font-black text-slate-900 sm:text-lg">
                  Foodie Persona & Theme
                </h3>
                <Badge className="bg-orange-500 text-white font-bold border-none text-[10px]">
                  {currentAvatarConfig.label}
                </Badge>
              </div>
              <p className="mt-0.5 text-xs text-slate-500">
                Current Aura:{" "}
                <strong className="capitalize font-bold text-slate-700">
                  {user?.theme || "Sunset"}
                </strong>{" "}
                • Title:{" "}
                <span className="font-semibold text-orange-600">
                  {user?.foodieTitle}
                </span>
              </p>
            </div>
          </div>

          <Button
            type="button"
            onClick={onOpenAvatarStudio}
            className="h-10 cursor-pointer rounded-xl bg-orange-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/20 hover:bg-orange-600"
          >
            <Palette size={14} className="mr-1.5" />
            <span>Change Persona & Aura</span>
          </Button>
        </div>
      </Card>

      {/* Personal Information & Account Security Grid */}
      <div className="grid grid-cols-1 gap-4 sm:gap-4.5 lg:grid-cols-3">
        {/* Personal Information Card (2 cols) */}
        <Card className={`${CARD_BASE_CLASS} lg:col-span-2`}>
          <SectionHeader
            title="Personal Information"
            description="Update your personal information, contact number and email."
            badge={
              <Badge className="bg-orange-50 text-orange-600 border border-orange-200 font-bold hover:bg-orange-50">
                Active Account
              </Badge>
            }
          />

          <CardContent className="p-4 pt-4 sm:p-5 sm:pt-4">
            <FormAlert message={profileMessage} error={profileError} />

            <form onSubmit={onProfileSave} className="space-y-4">
              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profileFormFields.map((field) => (
                  <SettingsField
                    key={field.id}
                    id={field.id}
                    label={field.label}
                    type={field.type}
                    required={field.required}
                    value={profileForm[field.id]}
                    onChange={(e) => updateProfileField(field.id, e.target.value)}
                  />
                ))}
              </div>

              <div>
                <Label htmlFor="bio" className="mb-1 block text-xs font-bold text-slate-700">
                  Foodie Bio / Personal Note
                </Label>
                <Textarea
                  id="bio"
                  rows={3}
                  value={profileForm.bio}
                  onChange={(e) => updateProfileField("bio", e.target.value)}
                  placeholder="Tell us about your favorite cravings, taste habits or foodie stories..."
                  className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50/60 p-3 text-xs font-medium text-slate-900 outline-none transition placeholder:text-slate-400 focus:border-orange-400 focus:bg-white focus:ring-4 focus:ring-orange-500/10 sm:text-sm"
                />
              </div>

              <div className="pt-2">
                <Button
                  type="submit"
                  className="flex h-10 cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-6 text-xs font-bold text-white shadow-lg shadow-orange-500/20 transition hover:bg-orange-600 sm:text-sm"
                >
                  <Check size={16} />
                  <span>Save Changes</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>

        {/* Account Security Card (1 col) */}
        <Card className={CARD_BASE_CLASS}>
          <SectionHeader
            title="Account Security"
            description="Keep your account safe by updating your password regularly."
            size="base"
          />

          <CardContent className="p-4 pt-3.5 sm:p-5 sm:pt-4">
            <FormAlert
              message={passwordMessage}
              error={passwordError}
              className="mb-4"
            />

            <form onSubmit={onPasswordSave} className="space-y-3.5">
              {passwordFormFields.map((field) => (
                <SettingsField
                  key={field.id}
                  id={field.id}
                  label={field.label}
                  type="password"
                  required
                  value={passwordForm[field.id]}
                  placeholder={field.placeholder}
                  onChange={(e) => updatePasswordField(field.id, e.target.value)}
                />
              ))}

              <div className="pt-2">
                <Button
                  type="submit"
                  variant="outline"
                  className="flex h-10 w-full cursor-pointer items-center justify-center gap-2 rounded-xl border-stone-200 text-xs font-bold text-slate-800 transition hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                >
                  <Lock size={15} />
                  <span>Update Password</span>
                </Button>
              </div>
            </form>
          </CardContent>
        </Card>
      </div>

      {/* Dietary Preferences & Notifications */}
      <div className="grid grid-cols-1 gap-4 sm:gap-4.5 lg:grid-cols-2">
        {PREFERENCE_SECTIONS.map((sec) => (
          <PreferenceCard
            key={sec.title}
            title={sec.title}
            description={sec.description}
            items={sec.items}
            preferences={preferences}
            onTogglePreference={onTogglePreference}
          />
        ))}
      </div>

      {/* Account Actions / Danger Zone */}
      <Card className="rounded-2xl border border-red-200 bg-red-50/30 p-5 shadow-sm">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h3 className="text-sm font-black text-red-900 sm:text-base">
              Account Actions
            </h3>
            <p className="text-xs text-red-700/80">
              Sign out of your session on this device or reset saved cache.
            </p>
          </div>

          <Button
            type="button"
            variant="outline"
            onClick={onOpenLogout}
            className="flex h-9 w-fit cursor-pointer items-center gap-2 rounded-xl border-red-200 bg-white text-xs font-bold text-red-600 hover:bg-red-500 hover:text-white"
          >
            <LogOut size={14} />
            <span>Log Out of CraveBite</span>
          </Button>
        </div>
      </Card>
    </div>
  );
}
