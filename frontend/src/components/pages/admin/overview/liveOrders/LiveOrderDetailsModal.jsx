import { Printer, ArrowRight, Flame } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import {
  getStatusConfig,
  getOrderTypeBadge,
  getStatusActionLabel,
} from "./liveOrderConfig";
import LiveOrderPipelineStepper from "./LiveOrderPipelineStepper";
import LiveOrderCustomerInfo from "./LiveOrderCustomerInfo";
import LiveOrderKOTChecklist from "./LiveOrderKOTChecklist";

export default function LiveOrderDetailsModal({
  order = null,
  onClose = () => {},
  onAdvanceStatus = () => {},
  onToggleItemReady = () => {},
  onMarkAllItemsReady = () => {},
  onUnmarkAllItems = () => {},
  onPrintKOT = () => {},
}) {
  if (!order) return null;

  const statusConfig = getStatusConfig(order.status);
  const StatusIcon = statusConfig.icon;

  return (
    <Dialog open={Boolean(order)} onOpenChange={(open) => !open && onClose()}>
      <DialogContent className="sm:max-w-xl max-h-[90vh] flex flex-col p-0 gap-0 overflow-hidden">
        {/* Fixed Header */}
        <DialogHeader className="p-5 sm:p-6 pb-4 border-b border-stone-200/80 shrink-0 bg-white pr-12 sm:pr-14">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex items-center gap-2">
                <DialogTitle className="font-mono text-lg font-black text-slate-900">
                  #{order.id}
                </DialogTitle>
                {getOrderTypeBadge(order)}
              </div>
              <DialogDescription className="text-xs text-slate-500 mt-0.5">
                Placed at {order.placedAt} ({order.timestamp})
              </DialogDescription>
            </div>

            {/* Current Status Badge */}
            <Badge
              variant="outline"
              className={`gap-1 self-start sm:self-auto text-xs py-1 px-2.5 ${statusConfig.badgeClass}`}
            >
              <StatusIcon className="size-3.5" />
              <span>{statusConfig.label}</span>
            </Badge>
          </div>
        </DialogHeader>

        {/* Scrollable Modal Body */}
        <div
          style={{ scrollbarWidth: "none", msOverflowStyle: "none" }}
          className="flex-1 min-h-0 overflow-y-auto p-5 sm:p-6 space-y-4 scrollbar-none [-ms-overflow-style:none] [&::-webkit-scrollbar]:hidden"
        >
          {/* Section 1: Progress Pipeline Stepper */}
          <LiveOrderPipelineStepper status={order.status} />

          {/* Section 2: Customer & Delivery Context */}
          <LiveOrderCustomerInfo order={order} />

          {/* Section 3: Kitchen KOT Preparation Checklist */}
          <LiveOrderKOTChecklist
            order={order}
            onToggleItemReady={onToggleItemReady}
            onMarkAllItemsReady={onMarkAllItemsReady}
            onUnmarkAllItems={onUnmarkAllItems}
            onAdvanceStatus={onAdvanceStatus}
          />
        </div>

        {/* Fixed Footer: Print KOT, Advance Status & Close */}
        <DialogFooter className="p-4 sm:px-6 sm:py-3.5 border-t border-stone-200 bg-stone-50/80 shrink-0 m-0 flex flex-col sm:flex-row items-center justify-between gap-2 rounded-b-xl">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={() => onPrintKOT(order)}
            className="gap-1.5 rounded-xl border-stone-200 text-xs font-bold text-slate-700 hover:bg-stone-50 cursor-pointer"
          >
            <Printer className="size-3.5" />
            <span>Print KOT Ticket</span>
          </Button>

          <div className="flex items-center gap-2 sm:ml-auto">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={onClose}
              className="text-xs font-semibold text-slate-500 hover:text-slate-800"
            >
              Close
            </Button>

            {order.status !== "COMPLETED" && (
              <Button
                type="button"
                size="sm"
                onClick={() => onAdvanceStatus(order.id, order.status)}
                className="gap-1.5 rounded-xl bg-orange-500 text-xs font-bold text-white hover:bg-orange-600 cursor-pointer"
              >
                <span>{getStatusActionLabel(order.status, order.orderType, true)}</span>
                <ArrowRight className="size-3.5" />
              </Button>
            )}
          </div>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
