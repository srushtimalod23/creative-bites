import {
  MapPin,
  Home as HomeIcon,
  Briefcase,
  Plus,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";

export default function AddressesSection({
  addresses,
  onOpenAddAddress,
  onOpenEditAddress,
  onDeleteAddress,
  onSetDefaultAddress,
}) {
  return (
    <div className="space-y-3.5">
      <div className="flex flex-col gap-2.5 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h2 className="text-xl font-black text-slate-900 sm:text-2xl">
            Saved Addresses
          </h2>
          <p className="text-xs text-slate-500 sm:text-sm">
            Manage your delivery locations for faster, one-click ordering.
          </p>
        </div>

        <Button
          type="button"
          onClick={onOpenAddAddress}
          className="flex h-9 w-fit cursor-pointer items-center gap-1.5 rounded-xl bg-orange-500 px-4 text-xs font-bold text-white shadow-md shadow-orange-500/20 transition hover:bg-orange-600"
        >
          <Plus size={14} />
          <span>Add New Address</span>
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:grid-cols-3">
        {addresses.map((addr) => {
          const isHome = addr.type?.toLowerCase() === "home";
          const isWork = addr.type?.toLowerCase() === "work";

          return (
            <Card
              key={addr.id}
              className={`relative flex flex-col justify-between rounded-2xl border p-4 sm:p-4.5 transition hover:shadow-md ${
                addr.isDefault
                  ? "border-orange-300 bg-orange-50/20"
                  : "border-stone-200 bg-white"
              }`}
            >
              <div>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-orange-100 text-orange-600">
                      {isHome ? (
                        <HomeIcon size={16} />
                      ) : isWork ? (
                        <Briefcase size={16} />
                      ) : (
                        <MapPin size={16} />
                      )}
                    </div>
                    <span className="text-sm font-extrabold text-slate-900">
                      {addr.type}
                    </span>
                  </div>

                  {addr.isDefault && (
                    <Badge className="border-none bg-orange-500 text-[10px] font-black text-white hover:bg-orange-500">
                      Default
                    </Badge>
                  )}
                </div>

                <div className="mt-3.5 space-y-1">
                  <p className="text-xs font-bold text-slate-800">
                    {addr.name}
                  </p>
                  <p className="text-xs leading-relaxed text-slate-600">
                    {addr.address}
                  </p>
                  <p className="text-xs text-slate-500">
                    {addr.city}, {addr.state} - {addr.pincode}
                  </p>
                  <p className="pt-1 text-[11px] font-semibold text-slate-400">
                    Phone: {addr.phone}
                  </p>
                </div>
              </div>

              <div className="mt-5 flex items-center justify-between border-t border-stone-100 pt-3">
                <div className="flex items-center gap-2">
                  <Button
                    type="button"
                    variant="ghost"
                    onClick={() => onOpenEditAddress(addr)}
                    className="h-7 cursor-pointer p-0 text-xs font-bold text-orange-500 hover:bg-transparent hover:text-orange-600"
                  >
                    Edit
                  </Button>

                  {addresses.length > 1 && (
                    <Button
                      type="button"
                      variant="ghost"
                      onClick={() => onDeleteAddress(addr.id)}
                      className="h-7 cursor-pointer p-0 text-xs font-bold text-slate-400 hover:bg-transparent hover:text-red-500"
                    >
                      Delete
                    </Button>
                  )}
                </div>

                {!addr.isDefault && (
                  <Button
                    type="button"
                    variant="outline"
                    onClick={() => onSetDefaultAddress(addr.id)}
                    className="h-7 rounded-lg border-stone-200 px-2.5 text-[10px] font-bold text-slate-600 hover:border-orange-200 hover:bg-orange-50 hover:text-orange-600"
                  >
                    Set as Default
                  </Button>
                )}
              </div>
            </Card>
          );
        })}
      </div>
    </div>
  );
}
