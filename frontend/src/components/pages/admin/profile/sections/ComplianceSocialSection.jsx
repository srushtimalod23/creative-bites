import { FiAward, FiFileText, FiInstagram, FiGlobe, FiCheck } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import ProfileField from "../ProfileField";

export default function ComplianceSocialSection({
  fssaiNumber = "",
  gstinNumber = "",
  socialLinks = {},
  hygieneRating = "5-Star Food Hygiene Certified",
  onChange,
  onSocialChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <CardTitle className="text-sm font-bold text-slate-900">
          Legal, Compliance & Socials
        </CardTitle>
        <CardDescription className="text-xs">
          Statutory licenses and social presence
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-4 text-xs">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProfileField
            id="fssai-number"
            label="FSSAI License No."
            icon={FiAward}
            value={fssaiNumber}
            onChange={(val) => onChange("fssaiNumber", val)}
            placeholder="14-digit FSSAI No."
          />

          <ProfileField
            id="gstin-number"
            label="GSTIN Tax ID"
            icon={FiFileText}
            value={gstinNumber}
            onChange={(val) => onChange("gstinNumber", val)}
            placeholder="e.g. 29AABCU9603R1ZM"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
          <ProfileField
            id="instagram-handle"
            label="Instagram Handle"
            icon={FiInstagram}
            value={socialLinks?.instagram || ""}
            onChange={(val) => onSocialChange("instagram", val)}
            placeholder="@yourrestaurant"
          />

          <ProfileField
            id="official-website"
            label="Official Website"
            icon={FiGlobe}
            value={socialLinks?.website || ""}
            onChange={(val) => onSocialChange("website", val)}
            placeholder="https://yourrestaurant.com"
          />
        </div>

        {/* Hygiene Certification Badge & Card */}
        <div className="rounded-xl border border-emerald-100 bg-emerald-50/70 p-3.5 text-emerald-800 space-y-1">
          <div className="flex items-center gap-2">
            <Badge
              variant="outline"
              className="bg-emerald-600 text-white border-transparent text-[10px] px-1.5 py-0.5 font-bold"
            >
              <FiCheck className="mr-0.5 h-3 w-3" /> VERIFIED
            </Badge>
            <span className="font-bold text-xs text-emerald-900">Food Hygiene Certified</span>
          </div>
          <p className="text-[11px] text-emerald-700">
            {hygieneRating || "5-Star Food Hygiene Certified"}
          </p>
        </div>
      </CardContent>
    </Card>
  );
}
