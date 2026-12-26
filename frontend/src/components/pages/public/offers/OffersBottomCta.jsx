import { motion } from "framer-motion";
import { ArrowRight, ShoppingBag } from "lucide-react";
import {
  Card,
  CardContent,
  CardTitle,
  CardDescription,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export default function OffersBottomCta({ onClaimOffer }) {
  return (
    <section className="bg-stone-50 px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.45 }}
        className="mx-auto max-w-5xl"
      >
        <Card className="relative overflow-hidden rounded-2xl border-none bg-slate-950 px-5 py-6 text-center shadow-xl sm:px-8 sm:py-8 lg:px-12">
          {/* Ambient Lighting Layers */}
          <div className="pointer-events-none absolute -right-20 -top-20 h-40 w-40 rounded-full bg-orange-500/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-20 -left-20 h-40 w-40 rounded-full bg-orange-400/10 blur-3xl" />

          <CardContent className="relative p-0">
            <div className="mx-auto mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-orange-500 text-white">
              <ShoppingBag className="size-5" />
            </div>

            <CardTitle className="text-xl font-bold tracking-tight text-white sm:text-2xl">
              Ready to order something delicious?
            </CardTitle>

            <CardDescription className="mx-auto mt-2 max-w-xl text-xs leading-5 text-slate-400 sm:text-sm">
              Pick your favorite deal and discover something delicious on the
              CraveBite menu.
            </CardDescription>

            <Button
              type="button"
              onClick={onClaimOffer}
              className="mt-5 inline-flex h-auto cursor-pointer items-center gap-2 rounded-xl bg-orange-500 px-5 py-2.5 text-xs font-semibold text-white shadow-none transition-all hover:bg-orange-600 hover:shadow-lg hover:shadow-orange-500/20 sm:text-sm"
            >
              <span>Explore Menu</span>
              <ArrowRight className="size-4" />
            </Button>
          </CardContent>
        </Card>
      </motion.div>
    </section>
  );
}
