import { motion } from "framer-motion";
import {
  FiClock,
  FiHeart,
  FiMapPin,
  FiShield,
  FiStar,
  FiTruck,
} from "react-icons/fi";
import { Badge } from "@/components/ui/badge";
import { Card } from "@/components/ui/card";

const FEATURE_ICON_MAP = {
  truck: FiTruck,
  zap: FiTruck,
  star: FiStar,
  heart: FiHeart,
  shield: FiShield,
  "map-pin": FiMapPin,
  clock: FiClock,
};

export default function WhyCraveBiteCard({ feature, index }) {
  const Icon =
    typeof feature.icon === "string"
      ? FEATURE_ICON_MAP[feature.icon] || FiStar
      : feature.icon || FiStar;

  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.07 }}
      className="h-full"
    >
      <Card className="group relative flex h-full min-w-0 flex-col justify-between overflow-hidden rounded-[1.25rem] border border-slate-200/80 bg-white p-4 py-4 ring-0 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-orange-200 hover:shadow-xl hover:shadow-orange-500/10 sm:rounded-[1.5rem] sm:p-5 sm:py-5 md:rounded-3xl md:p-6 md:py-6">
        <div>
          {/* Icon + Badge */}
          <div className="flex items-start justify-between gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-orange-50 text-orange-500 shadow-inner transition-all duration-300 group-hover:scale-110 group-hover:bg-orange-500 group-hover:text-white sm:h-12 sm:w-12 sm:rounded-2xl">
              <Icon size={18} className="sm:h-5.5 sm:w-5.5" />
            </div>

            <Badge
              variant="secondary"
              className="h-auto max-w-[45%] truncate rounded-full border-0 bg-slate-100 px-2 py-1 text-[7px] font-bold text-slate-600 transition-colors group-hover:bg-orange-100 group-hover:text-orange-700 sm:max-w-[50%] sm:px-2.5 sm:py-1 sm:text-[10px]"
            >
              {feature.badge}
            </Badge>
          </div>

          {/* Title */}
          <h3 className="mt-3 text-[15px] font-black text-slate-900 sm:mt-5 sm:text-lg">
            {feature.title}
          </h3>

          {/* Description */}
          <p className="mt-1.5 text-[11px] leading-5 text-slate-500 sm:mt-2 sm:text-sm sm:leading-6">
            {feature.description}
          </p>
        </div>

        {/* Hover Line */}
        <div className="mt-3 h-0.5 w-0 rounded-full bg-linear-to-r from-orange-500 to-amber-500 transition-all duration-300 group-hover:w-full sm:mt-4" />
      </Card>
    </motion.div>
  );
}
