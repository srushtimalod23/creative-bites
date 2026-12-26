import React from "react";
import { FiAlertCircle } from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function DeleteOfferDialog({
  isOpen,
  onOpenChange,
  onCancel,
  onConfirm,
}) {
  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-md rounded-2xl border-stone-200 bg-white p-6 shadow-xl">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2 text-lg font-black text-rose-600">
            <FiAlertCircle size={20} />
            Delete Promotional Deal?
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            Are you sure you want to delete this offer? It will be immediately removed from the customer storefront and cannot be redeemed.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="cursor-pointer rounded-xl text-xs font-bold"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className="cursor-pointer rounded-xl bg-rose-600 text-xs font-bold text-white hover:bg-rose-700"
          >
            Yes, Delete Offer
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
