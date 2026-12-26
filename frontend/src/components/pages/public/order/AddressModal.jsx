import { FiCheck, FiMapPin, FiPhone, FiUser, FiX } from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";

export default function AddressModal({
  isOpen,
  onClose,
  addressForm,
  onAddressChange,
  onSaveAddress,
}) {
  return (
    <Dialog open={isOpen} onOpenChange={(open) => !open && onClose()}>
      <DialogContent
        showCloseButton={false}
        className="z-150 w-full max-w-lg gap-0 overflow-hidden rounded-3xl border border-stone-100 bg-white p-0 shadow-2xl ring-0 ring-transparent sm:max-w-lg"
      >
        {/* HEADER */}
        <DialogHeader className="flex flex-row items-center justify-between border-b border-stone-100 px-5 py-4 sm:px-6">
          <div>
            <DialogTitle className="text-lg font-extrabold text-slate-900">
              {addressForm.name ? "Edit Address" : "Add New Address"}
            </DialogTitle>
            <DialogDescription className="mt-0.5 text-xs text-slate-500">
              Enter your delivery details
            </DialogDescription>
          </div>

          <Button
            type="button"
            variant="ghost"
            size="icon"
            onClick={onClose}
            className="h-9 w-9 cursor-pointer rounded-full bg-stone-100 p-0 text-slate-500 transition hover:bg-stone-200 hover:text-slate-700"
          >
            <FiX size={17} />
          </Button>
        </DialogHeader>

        {/* FORM */}
        <div className="max-h-[75vh] overflow-y-auto p-5 sm:p-6">
          <div className="grid gap-4 sm:grid-cols-2">
            {/* NAME */}
            <div>
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">Full Name</Label>
              <div className="relative">
                <FiUser size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  type="text"
                  value={addressForm.name}
                  onChange={(event) => onAddressChange("name", event.target.value)}
                  placeholder="Enter full name"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            {/* PHONE */}
            <div>
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">Phone Number</Label>
              <div className="relative">
                <FiPhone size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
                <Input
                  type="tel"
                  value={addressForm.phone}
                  onChange={(event) => onAddressChange("phone", event.target.value)}
                  placeholder="Enter phone number"
                  className="w-full rounded-xl border border-stone-200 bg-stone-50 py-3 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            {/* ADDRESS */}
            <div className="sm:col-span-2">
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">Address</Label>
              <div className="relative">
                <FiMapPin size={15} className="absolute left-3 top-3.5 text-slate-400" />
                <Textarea
                  value={addressForm.address}
                  onChange={(event) => onAddressChange("address", event.target.value)}
                  rows={3}
                  placeholder="House no., street, area"
                  className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50 py-3 pl-9 pr-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
                />
              </div>
            </div>

            {/* CITY */}
            <div>
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">City</Label>
              <Input
                type="text"
                value={addressForm.city}
                onChange={(event) => onAddressChange("city", event.target.value)}
                placeholder="City"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* STATE */}
            <div>
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">State</Label>
              <Input
                type="text"
                value={addressForm.state}
                onChange={(event) => onAddressChange("state", event.target.value)}
                placeholder="State"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* PINCODE */}
            <div>
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">Pincode</Label>
              <Input
                type="text"
                value={addressForm.pincode}
                onChange={(event) => onAddressChange("pincode", event.target.value)}
                placeholder="Pincode"
                className="w-full rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              />
            </div>

            {/* TYPE */}
            <div>
              <Label className="mb-1.5 block text-xs font-bold text-slate-700">Address Type</Label>
              <select
                value={addressForm.type}
                onChange={(event) => onAddressChange("type", event.target.value)}
                className="w-full cursor-pointer rounded-xl border border-stone-200 bg-stone-50 px-3 py-3 text-sm outline-none transition focus:border-orange-300 focus:bg-white focus:ring-2 focus:ring-orange-100"
              >
                <option value="Home">Home</option>
                <option value="Work">Work</option>
                <option value="Other">Other</option>
              </select>
            </div>
          </div>

          {/* BUTTONS */}
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            <Button
              type="button"
              variant="outline"
              onClick={onClose}
              className="h-auto cursor-pointer rounded-xl border border-stone-200 bg-transparent px-4 py-3.5 text-sm font-bold text-slate-700 shadow-none transition hover:bg-stone-50 hover:text-slate-700"
            >
              Cancel
            </Button>

            <Button
              type="button"
              onClick={onSaveAddress}
              className="flex h-auto cursor-pointer items-center justify-center gap-2 rounded-xl bg-orange-500 px-4 py-3.5 text-sm font-bold text-white shadow-none transition hover:bg-orange-600"
            >
              <FiCheck size={16} />
              Save Address
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
