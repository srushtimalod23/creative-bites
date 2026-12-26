import { FiUser, FiBriefcase, FiPhone, FiMail } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import ProfileField from "../ProfileField";

export default function ContactInfoSection({
  managerName = "",
  managerRole = "",
  contactPhone = "",
  kitchenHotline = "",
  businessEmail = "",
  onChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <CardTitle className="text-sm font-bold text-slate-900">
          Management & Contact
        </CardTitle>
        <CardDescription className="text-xs">
          Primary point of contact for customer and delivery inquiries
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProfileField
            id="manager-name"
            label="Manager Name"
            icon={FiUser}
            value={managerName}
            onChange={(val) => onChange("managerName", val)}
            placeholder="Chef / Manager Name"
          />

          <ProfileField
            id="manager-role"
            label="Designation / Role"
            icon={FiBriefcase}
            value={managerRole}
            onChange={(val) => onChange("managerRole", val)}
            placeholder="e.g. Head Chef & General Manager"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProfileField
            id="contact-phone"
            label="Official Phone"
            icon={FiPhone}
            type="tel"
            value={contactPhone}
            onChange={(val) => onChange("contactPhone", val)}
            placeholder="+91 98765 43210"
          />

          <ProfileField
            id="kitchen-hotline"
            label="Kitchen Hotline"
            icon={FiPhone}
            type="tel"
            value={kitchenHotline}
            onChange={(val) => onChange("kitchenHotline", val)}
            placeholder="+91 98765 43219"
          />
        </div>

        <ProfileField
          id="business-email"
          label="Business Email"
          icon={FiMail}
          type="email"
          value={businessEmail}
          onChange={(val) => onChange("businessEmail", val)}
          placeholder="contact@restaurant.com"
        />
      </CardContent>
    </Card>
  );
}
