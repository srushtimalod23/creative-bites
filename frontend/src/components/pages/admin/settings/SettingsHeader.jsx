import { FiSave, FiCheckCircle } from "react-icons/fi";
import { Button } from "@/components/ui/button";

export default function SettingsHeader({ savedSuccess = false, isSubmitting = false }) {
  return (
    <div className="space-y-4">
      {/* Top Header */}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-xl font-black tracking-tight text-slate-900 sm:text-2xl">
            Restaurant Settings
          </h1>
          <p className="mt-0.5 text-xs text-slate-500 sm:text-sm">
            Configure kitchen operations, delivery parameters, taxes, and alert preferences
          </p>
        </div>

        <Button
          type="submit"
          disabled={isSubmitting}
          className="bg-orange-500 text-xs font-bold text-white shadow-md shadow-orange-500/25 hover:bg-orange-600 sm:text-sm cursor-pointer transition-all"
        >
          <FiSave className="mr-1.5 size-4" />
          {isSubmitting ? "Saving..." : "Save Settings"}
        </Button>
      </div>

      {savedSuccess && (
        <div className="flex items-center gap-2.5 rounded-xl bg-emerald-50 p-4 text-xs font-semibold text-emerald-800 ring-1 ring-emerald-200 animate-in fade-in duration-200">
          <FiCheckCircle className="size-5 text-emerald-600 shrink-0" />
          <span>All restaurant operational settings have been saved successfully!</span>
        </div>
      )}
    </div>
  );
}
