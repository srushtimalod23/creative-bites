import React from "react";
import {
  FiEdit2,
  FiTrash2,
  FiCopy,
  FiCheck,
  FiStar,
} from "react-icons/fi";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
  CardFooter,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";

export default function OfferCard({
  offer,
  copiedCode,
  onCopy,
  onToggleStatus,
  onToggleFeatured,
  onEdit,
  onDelete,
}) {
  const isPaused = offer.status === "paused";
  const percentUsed = Math.min(
    100,
    Math.round(((offer.usedCount || 0) / (offer.usageLimit || 1)) * 100)
  );

  const limitPills = [
    { label: "Min Order:", value: offer.minOrder ? `₹${offer.minOrder}` : "None" },
    { label: "Max Cap:", value: offer.maxDiscountCap ? `₹${offer.maxDiscountCap}` : "Full" },
    { label: "Per User:", value: offer.userLimit || "1 per user" },
    { label: "Timing:", value: offer.timing || "Anytime" },
  ];

  return (
    <Card
      className={`group relative flex flex-col overflow-hidden rounded-2xl border transition-all duration-200 ${
        isPaused
          ? "border-stone-200 bg-stone-50/70 opacity-80"
          : "border-stone-200 bg-white hover:border-orange-200 hover:shadow-lg hover:shadow-orange-500/5"
      }`}
    >
      {/* Top Colored Accent Stripe */}
      <div
        className={`h-1.5 w-full ${isPaused ? "bg-stone-300" : "bg-orange-500"}`}
      />

      <CardContent className="flex flex-1 flex-col p-5">
        {/* Card Head: Tag + Status Switch */}
        <div className="flex items-center justify-between gap-2">
          <Badge
            variant="secondary"
            className="rounded-full bg-orange-50 px-2.5 py-0.5 text-[10px] font-extrabold uppercase text-orange-600 shadow-none border-none"
          >
            {offer.tag}
          </Badge>

          <div className="flex items-center gap-1.5">
            {offer.featured && (
              <Badge className="h-auto rounded-full bg-amber-50 px-2 py-0.5 text-[9px] font-bold text-amber-700 shadow-none border border-amber-200">
                <FiStar className="mr-1 size-2.5 fill-amber-400 text-amber-400" />
                Featured
              </Badge>
            )}

            <Button
              type="button"
              variant="ghost"
              size="sm"
              onClick={() => onToggleStatus(offer.id)}
              className={`h-auto cursor-pointer rounded-full px-2 py-0.5 text-[10px] font-bold transition-colors ${
                isPaused
                  ? "bg-stone-200 text-stone-600 hover:bg-stone-300"
                  : "bg-emerald-100 text-emerald-800 hover:bg-emerald-200"
              }`}
              title={isPaused ? "Click to Activate" : "Click to Pause"}
            >
              {isPaused ? "Paused" : "● Active"}
            </Button>
          </div>
        </div>

        {/* Discount & Monospace Code Box */}
        <div className="mt-4 flex items-center justify-between gap-2">
          <p className="text-2xl font-black tracking-tight text-slate-900">
            {offer.discount}
          </p>

          <div className="flex items-center gap-1.5 rounded-lg border border-stone-200 bg-stone-50 px-2.5 py-1">
            <span className="font-mono text-xs font-black tracking-widest text-orange-600">
              {offer.code}
            </span>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              onClick={() => onCopy(offer.code)}
              className="h-auto w-auto p-0 cursor-pointer text-stone-400 hover:text-slate-800 hover:bg-transparent"
              title="Copy code"
            >
              {copiedCode === offer.code ? (
                <FiCheck className="size-3 text-emerald-600" />
              ) : (
                <FiCopy className="size-3" />
              )}
            </Button>
          </div>
        </div>

        {/* Title & Description */}
        <CardTitle className="mt-2 text-sm font-bold text-slate-900">
          {offer.title}
        </CardTitle>
        <CardDescription className="mt-1 line-clamp-2 text-xs leading-relaxed text-slate-500">
          {offer.description || "Enjoy delicious chef-crafted food at an exclusive discount."}
        </CardDescription>

        {/* LIMITS SECTION (PROMINENT HIGHLIGHT) */}
        <Card className="mt-4 rounded-xl border border-stone-100 bg-stone-50 p-3 shadow-none ring-0 gap-0">
          <p className="text-[10px] font-black uppercase tracking-wider text-slate-400">
            Limits & Conditions
          </p>

          {/* Usage Limit with Progress Bar */}
          <div className="mt-2">
            <div className="flex items-center justify-between text-[11px] font-bold text-slate-600">
              <span>Redemptions Limit</span>
              <span>
                {offer.usedCount || 0} / {offer.usageLimit || 100} ({percentUsed}%)
              </span>
            </div>
            <div className="mt-1 h-1.5 w-full overflow-hidden rounded-full bg-stone-200">
              <div
                className="h-full rounded-full bg-orange-500 transition-all duration-300"
                style={{ width: `${percentUsed}%` }}
              />
            </div>
          </div>

          {/* Limit Pills */}
          <div className="mt-2.5 grid grid-cols-2 gap-1.5 text-[10px] font-semibold text-slate-600">
            {limitPills.map((pill, idx) => (
              <Card key={idx} className="rounded-lg bg-white p-1.5 border border-stone-100 shadow-none ring-0 gap-0">
                <span className="text-slate-400">{pill.label}</span>{" "}
                <strong className="text-slate-800 truncate block sm:inline">
                  {pill.value}
                </strong>
              </Card>
            ))}
          </div>
        </Card>

        <Separator className="mt-5 bg-stone-100" />

        {/* CARD ACTIONS */}
        <CardFooter className="pt-3 p-0 border-0 bg-transparent flex items-center justify-between rounded-none">
          <Button
            type="button"
            variant="ghost"
            size="sm"
            onClick={() => onToggleFeatured(offer.id)}
            className={`h-auto p-0 inline-flex cursor-pointer items-center gap-1 text-xs font-bold transition-colors hover:bg-transparent ${
              offer.featured
                ? "text-amber-600 hover:text-amber-700"
                : "text-slate-400 hover:text-slate-700"
            }`}
            title={offer.featured ? "Unpin from home" : "Feature on homepage"}
          >
            <FiStar className={`size-3.5 ${offer.featured ? "fill-amber-400 text-amber-500" : ""}`} />
            <span>{offer.featured ? "Featured" : "Feature"}</span>
          </Button>

          <div className="flex items-center gap-1.5">
            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onEdit(offer)}
              className="h-8 cursor-pointer rounded-lg px-2 text-xs font-bold text-slate-600 hover:bg-orange-50 hover:text-orange-600"
            >
              <FiEdit2 className="mr-1 size-3" />
              Edit
            </Button>

            <Button
              type="button"
              size="sm"
              variant="ghost"
              onClick={() => onDelete(offer.id)}
              className="h-8 cursor-pointer rounded-lg px-2 text-xs font-bold text-slate-400 hover:bg-rose-50 hover:text-rose-600"
            >
              <FiTrash2 className="size-3" />
            </Button>
          </div>
        </CardFooter>
      </CardContent>
    </Card>
  );
}
