import React from "react";
import { FiTrash2 } from "react-icons/fi";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";

export default function DeleteConfirmDialog({
  deleteConfirm,
  onOpenChange,
  onCancel,
  onConfirm,
}) {
  return (
    <Dialog
      open={deleteConfirm.open}
      onOpenChange={onOpenChange}
    >
      <DialogContent className="max-w-sm rounded-2xl bg-white p-6 shadow-2xl z-[70]">
        <DialogHeader className="flex flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-red-100 text-red-600 mb-2">
            <FiTrash2 className="h-6 w-6 text-red-600 stroke-[2.2]" />
          </div>
          <DialogTitle className="text-center text-base font-bold text-slate-900">
            {deleteConfirm.type === "category"
              ? "Delete Category?"
              : "Delete Menu Dish?"}
          </DialogTitle>
          <DialogDescription className="text-center text-xs text-slate-500 mt-1 max-w-[280px]">
            {deleteConfirm.type === "category" ? (
              <>
                Are you sure you want to delete{" "}
                <strong className="text-slate-800">
                  "{deleteConfirm.name}"
                </strong>
                ? Dishes in this category will remain in your menu.
              </>
            ) : (
              <>
                Are you sure you want to delete{" "}
                <strong className="text-slate-800">
                  "{deleteConfirm.name}"
                </strong>{" "}
                from your menu? This action cannot be undone.
              </>
            )}
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4 flex items-center gap-2 sm:justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={onCancel}
            className="flex-1 h-9 rounded-xl border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-100 cursor-pointer"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirm}
            className="flex-1 h-9 rounded-xl bg-red-600 text-xs font-bold text-white hover:bg-red-700 shadow-xs cursor-pointer"
          >
            Yes, Delete
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
