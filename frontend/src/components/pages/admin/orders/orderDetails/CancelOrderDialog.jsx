import { useState } from "react";
import { AlertTriangle } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

export default function CancelOrderDialog({
  isOpen,
  onOpenChange,
  orderId,
  onConfirmCancel,
}) {
  const [cancelReason, setCancelReason] = useState("");

  const handleConfirm = () => {
    onConfirmCancel(orderId, cancelReason || "Cancelled by Manager");
    onOpenChange(false);
    setCancelReason("");
  };

  return (
    <Dialog open={isOpen} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle className="text-base font-bold text-slate-900 flex items-center gap-2">
            <AlertTriangle className="size-5 text-rose-600" />
            <span>Cancel Order #{orderId}?</span>
          </DialogTitle>
          <DialogDescription className="text-xs text-slate-500">
            This action will mark the order as Cancelled and remove it from the
            active kitchen prep queue.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-2 py-2 text-xs">
          <Label className="font-bold text-slate-700">
            Reason for Cancellation (optional)
          </Label>
          <Input
            type="text"
            placeholder="e.g. Customer changed mind, Out of ingredients"
            value={cancelReason}
            onChange={(e) => setCancelReason(e.target.value)}
            className="text-xs bg-stone-50/50"
          />
        </div>

        <DialogFooter className="mt-4 flex gap-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onOpenChange(false)}
            className="text-xs"
          >
            Back
          </Button>
          <Button
            type="button"
            variant="destructive"
            size="sm"
            onClick={handleConfirm}
            className="text-xs font-bold"
          >
            Confirm Cancellation
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
