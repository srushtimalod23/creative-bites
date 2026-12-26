import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Checkbox } from "@/components/ui/checkbox";

export default function AddressModal({
  open,
  onOpenChange,
  editingAddressId,
  addressForm,
  setAddressForm,
  onSaveAddress,
}) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl bg-white p-6 shadow-2xl">
        <DialogHeader>
          <DialogTitle className="text-lg font-black text-slate-900">
            {editingAddressId
              ? "Edit Delivery Address"
              : "Add New Delivery Address"}
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Enter your complete address details for seamless food deliveries.
          </DialogDescription>
        </DialogHeader>

        <form onSubmit={onSaveAddress} className="mt-4 space-y-3.5">
          <div>
            <Label className="mb-1 block text-xs font-bold text-slate-700">
              Address Type
            </Label>
            <div className="flex gap-2">
              {["Home", "Work", "Other"].map((type) => (
                <Button
                  key={type}
                  type="button"
                  variant={addressForm.type === type ? "default" : "outline"}
                  onClick={() => setAddressForm({ ...addressForm, type })}
                  className={`flex-1 h-9 rounded-xl text-xs font-bold ${
                    addressForm.type === type
                      ? "bg-orange-500 text-white hover:bg-orange-600"
                      : "border-stone-200 text-slate-700 hover:bg-stone-50"
                  }`}
                >
                  {type}
                </Button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div>
              <Label className="mb-1 block text-xs font-bold text-slate-700">
                Contact Name
              </Label>
              <Input
                type="text"
                required
                value={addressForm.name}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, name: e.target.value })
                }
                className="h-9 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 text-xs outline-none focus:border-orange-400 focus:bg-white"
              />
            </div>

            <div>
              <Label className="mb-1 block text-xs font-bold text-slate-700">
                Phone Number
              </Label>
              <Input
                type="tel"
                required
                value={addressForm.phone}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, phone: e.target.value })
                }
                className="h-9 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-3 text-xs outline-none focus:border-orange-400 focus:bg-white"
              />
            </div>
          </div>

          <div>
            <Label className="mb-1 block text-xs font-bold text-slate-700">
              Street / Flat / Area
            </Label>
            <Textarea
              rows={2}
              required
              value={addressForm.address}
              onChange={(e) =>
                setAddressForm({ ...addressForm, address: e.target.value })
              }
              placeholder="House No, Apartment name, Road or Landmark"
              className="w-full resize-none rounded-xl border border-stone-200 bg-stone-50/70 p-2.5 text-xs outline-none focus:border-orange-400 focus:bg-white"
            />
          </div>

          <div className="grid grid-cols-3 gap-2.5">
            <div>
              <Label className="mb-1 block text-xs font-bold text-slate-700">
                City
              </Label>
              <Input
                type="text"
                required
                value={addressForm.city}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, city: e.target.value })
                }
                className="h-9 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 text-xs outline-none focus:border-orange-400 focus:bg-white"
              />
            </div>

            <div>
              <Label className="mb-1 block text-xs font-bold text-slate-700">
                State
              </Label>
              <Input
                type="text"
                required
                value={addressForm.state}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, state: e.target.value })
                }
                className="h-9 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 text-xs outline-none focus:border-orange-400 focus:bg-white"
              />
            </div>

            <div>
              <Label className="mb-1 block text-xs font-bold text-slate-700">
                Pincode
              </Label>
              <Input
                type="text"
                required
                value={addressForm.pincode}
                onChange={(e) =>
                  setAddressForm({ ...addressForm, pincode: e.target.value })
                }
                className="h-9 w-full rounded-xl border border-stone-200 bg-stone-50/70 px-2.5 text-xs outline-none focus:border-orange-400 focus:bg-white"
              />
            </div>
          </div>

          <Label className="flex cursor-pointer items-center gap-2 pt-1 font-normal">
            <Checkbox
              checked={addressForm.isDefault}
              onCheckedChange={(checked) =>
                setAddressForm({
                  ...addressForm,
                  isDefault: Boolean(checked),
                })
              }
              className="h-4 w-4 accent-orange-500"
            />
            <span className="text-xs font-semibold text-slate-600">
              Set as default delivery address
            </span>
          </Label>

          <DialogFooter className="mt-4 flex gap-2 sm:justify-end">
            <Button
              type="button"
              variant="outline"
              onClick={() => onOpenChange(false)}
              className="h-9 rounded-xl border-stone-200 text-xs font-bold"
            >
              Cancel
            </Button>
            <Button
              type="submit"
              className="h-9 rounded-xl bg-orange-500 text-xs font-bold text-white hover:bg-orange-600"
            >
              Save Address
            </Button>
          </DialogFooter>
        </form>
      </DialogContent>
    </Dialog>
  );
}
