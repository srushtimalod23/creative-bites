import { FiSave, FiCheckCircle } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function ProfileHeader({
  saveSuccess = false,
  toastMessage = "",
  isSubmitting = false,
}) {
  return (
    <div className="space-y-4">
      {/* Top Action Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
            Restaurant Profile
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Manage public restaurant storefront branding, address, licenses, and chef contacts
          </p>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-orange-500 text-xs font-bold text-white shadow-md shadow-orange-500/25 hover:bg-orange-600 sm:text-sm cursor-pointer transition-all"
        >
          <FiSave className="mr-1.5 h-4 w-4" />
          {isSubmitting ? "Saving..." : "Save Changes"}
        </Button>
      </div>

      {/* Save Success Alert */}
      {saveSuccess && (
        <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200">
          <FiCheckCircle className="h-5 w-5 text-emerald-600 shrink-0" />
          <span>Restaurant profile and branding updated successfully!</span>
        </div>
      )}

      {/* Toast Notice (e.g. image cropped) */}
      {toastMessage && (
        <div className="flex items-center gap-2.5 rounded-xl bg-amber-50 p-3 text-xs font-semibold text-amber-900 ring-1 ring-amber-200">
          <FiCheckCircle className="h-4 w-4 text-amber-600 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
