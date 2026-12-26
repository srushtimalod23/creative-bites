import { FiMapPin, FiExternalLink } from "react-icons/fi";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import ProfileField from "../ProfileField";

export default function LocationSection({
  address = "",
  city = "",
  state = "",
  postalCode = "",
  googleMapsUrl = "",
  onChange,
}) {
  return (
    <Card className="border-stone-200/80 bg-white shadow-xs">
      <CardHeader className="border-b border-stone-100 pb-4">
        <CardTitle className="text-sm font-bold text-slate-900">
          Address & Location
        </CardTitle>
        <CardDescription className="text-xs">
          Pickup address for delivery riders and dining guests
        </CardDescription>
      </CardHeader>

      <CardContent className="space-y-4 pt-4 text-xs">
        <ProfileField
          id="address"
          label="Street Address"
          icon={FiMapPin}
          value={address}
          onChange={(val) => onChange("address", val)}
          placeholder="e.g. 742 Evergreen Avenue, Ground Floor"
        />

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          <ProfileField
            id="city"
            label="City"
            value={city}
            onChange={(val) => onChange("city", val)}
            placeholder="City"
          />

          <ProfileField
            id="state"
            label="State"
            value={state}
            onChange={(val) => onChange("state", val)}
            placeholder="State / Region"
          />

          <ProfileField
            id="postal-code"
            label="Postal Code"
            value={postalCode}
            onChange={(val) => onChange("postalCode", val)}
            placeholder="Postal Code"
          />
        </div>

        <div className="space-y-1">
          <ProfileField
            id="google-maps-url"
            label="Google Maps Location Link"
            value={googleMapsUrl}
            onChange={(val) => onChange("googleMapsUrl", val)}
            placeholder="https://maps.google.com/?q=..."
          />
          {googleMapsUrl && (
            <div className="pt-1">
              <a
                href={googleMapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-[11px] font-semibold text-orange-600 hover:text-orange-700 hover:underline"
              >
                <span>Test Maps Link</span>
                <FiExternalLink className="h-3 w-3" />
              </a>
            </div>
          )}
        </div>
      </CardContent>
    </Card>
  );
}
