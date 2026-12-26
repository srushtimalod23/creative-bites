import { motion } from "framer-motion";
import {
  ArrowRight,
  Clock,
  Lock,
  ShoppingBag,
  Percent,
} from "lucide-react";

import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
} from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import ScratchCoupon from "@/components/ui/ScratchCoupon";

export default function OfferCard({
  offer,
  index = 0,
  isLocked = false,
  copied = false,
  onCopyCode,
  onClaimOffer,
}) {
  const Icon = offer?.icon || Percent;

  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.1 }}
      transition={{ duration: 0.35, delay: index * 0.035 }}
      whileHover={isLocked ? {} : { y: -4 }}
      className="h-full"
    >
      <Card
        className={`group relative flex h-full flex-col overflow-hidden rounded-3xl border border-stone-200 bg-white p-0 shadow-sm transition-all duration-300 ${
          isLocked
            ? "cursor-not-allowed select-none"
            : "hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/10"
        }`}
      >
        {/* Inner Card Content (Blurred if locked) */}
        <div
          className={`relative flex h-full flex-col ${
            isLocked
              ? "pointer-events-none select-none opacity-65 filter blur-xs"
              : ""
          }`}
        >
          {/* Ambient Glow */}
          <div className="pointer-events-none absolute -right-16 -top-16 h-44 w-44 rounded-full bg-orange-100/80 blur-3xl transition-transform duration-500 group-hover:scale-125" />

          {/* Top Ticket Section: icon, tag, discount, title, description */}
          <CardHeader className="relative flex min-h-62.5 flex-col px-6 pb-8 pt-7 sm:px-7 space-y-0">
            <div className="flex items-center gap-3">
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-orange-500 text-white shadow-md shadow-orange-500/30">
                <Icon className="size-5" />
              </span>
              <Badge
                variant="secondary"
                className="h-auto rounded-full border-transparent bg-orange-50 px-3 py-1.5 text-[10px] font-bold tracking-[0.08em] text-orange-600 shadow-none hover:bg-orange-50"
              >
                {offer.tag}
              </Badge>
            </div>

            <p className="mt-8 text-3xl font-extrabold leading-none tracking-tight text-orange-500 sm:text-[2rem]">
              {offer.discount}
            </p>

            <CardTitle className="mt-4 text-lg font-bold tracking-tight text-slate-950">
              {offer.title}
            </CardTitle>

            <CardDescription className="mt-2 min-h-12 text-sm leading-6 text-slate-500">
              {offer.description}
            </CardDescription>
          </CardHeader>

          {/* Ticket Perforation Notch */}
          <div className="relative h-0">
            <span className="absolute -left-3 -top-3 h-6 w-6 rounded-full border border-stone-200 bg-white" />
            <span className="absolute -right-3 -top-3 h-6 w-6 rounded-full border border-stone-200 bg-white" />
            <div className="mx-6 border-t-2 border-dashed border-stone-200" />
          </div>

          {/* Bottom Section: criteria badges, scratch coupon, and claim button */}
          <CardContent className="relative flex flex-1 flex-col px-6 pb-6 pt-7 sm:px-7 sm:pb-7">
            <div className="flex flex-wrap gap-2">
              <Badge
                variant="secondary"
                className="inline-flex h-auto items-center gap-1.5 rounded-full border-transparent bg-stone-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-none hover:bg-stone-100"
              >
                <ShoppingBag className="size-3 text-orange-500" />
                <span>{offer.minimum}</span>
              </Badge>
              <Badge
                variant="secondary"
                className="inline-flex h-auto items-center gap-1.5 rounded-full border-transparent bg-stone-100 px-3 py-1.5 text-[11px] font-semibold text-slate-700 shadow-none hover:bg-stone-100"
              >
                <Clock className="size-3 text-orange-500" />
                <span>{offer.timing}</span>
              </Badge>
            </div>

            {/* Interactive Scratch coupon */}
            <ScratchCoupon
              code={offer.code}
              onCopy={onCopyCode}
              copied={copied}
            />

            {/* CTA action button */}
            <Button
              type="button"
              onClick={onClaimOffer}
              className="group/btn mt-5 inline-flex h-auto w-full cursor-pointer items-center justify-center gap-2 rounded-2xl bg-orange-500 px-5 py-3 text-sm font-semibold text-white shadow-md shadow-orange-500/25 transition-all duration-200 hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/30 active:scale-[0.99]"
            >
              <span>Order with this offer</span>
              <ArrowRight className="size-4 transition-transform duration-200 group-hover/btn:translate-x-1" />
            </Button>
          </CardContent>
        </div>

        {/* Locked Overlay Card with Frosted Glass Blur */}
        {isLocked && (
          <div className="absolute inset-0 z-30 flex flex-col items-center justify-center bg-stone-900/10 p-6 text-center select-none backdrop-blur-[2px]">
            <Card className="flex flex-col items-center justify-center rounded-2xl border border-white/90 bg-white/95 px-6 py-5 shadow-2xl backdrop-blur-md">
              <span className="mb-2.5 flex h-11 w-11 items-center justify-center rounded-xl bg-slate-900 text-white shadow-md shadow-slate-950/20">
                <Lock className="size-5 text-orange-400" />
              </span>
              <Badge
                variant="secondary"
                className="inline-flex h-auto items-center gap-1.5 rounded-full border-transparent bg-orange-50 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-orange-600 shadow-none hover:bg-orange-50"
              >
                Locked Offer
              </Badge>
              <CardTitle className="mt-2 text-sm font-bold text-slate-950">
                Reward Locked
              </CardTitle>
              <CardDescription className="mt-1 max-w-48 text-xs leading-4 text-slate-500">
                Place more CraveBite orders to unlock this exclusive offer
              </CardDescription>
            </Card>
          </div>
        )}
      </Card>
    </motion.div>
  );
}

