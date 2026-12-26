import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

export default function LogoutModal({ open, onOpenChange, onConfirmLogout }) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-sm rounded-2xl bg-white p-6 shadow-2xl">
        <DialogHeader>
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-red-50 text-red-500">
            <LogOut size={22} />
          </div>
          <DialogTitle className="mt-3 text-center text-lg font-black text-slate-900">
            Log Out of CraveBite?
          </DialogTitle>
          <DialogDescription className="text-center text-xs text-slate-500">
            Are you sure you want to sign out? You will need to log back in to
            place new orders.
          </DialogDescription>
        </DialogHeader>

        <DialogFooter className="mt-4 flex gap-2 sm:justify-center">
          <Button
            type="button"
            variant="outline"
            onClick={() => onOpenChange(false)}
            className="flex-1 h-9 rounded-xl border-stone-200 text-xs font-bold text-slate-700"
          >
            Cancel
          </Button>
          <Button
            type="button"
            onClick={onConfirmLogout}
            className="flex-1 h-9 rounded-xl bg-red-600 text-xs font-bold text-white hover:bg-red-700"
          >
            Yes, Log Out
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
