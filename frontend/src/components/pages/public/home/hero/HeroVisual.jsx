import { motion } from "framer-motion";
import HeroFeaturedCard from "./HeroFeaturedCard";
import HeroFloatingCards from "./HeroFloatingCards";

export default function HeroVisual({ featuredItem, floatingStats }) {
  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.96, x: 20 }}
      animate={{ opacity: 1, scale: 1, x: 0 }}
      transition={{
        duration: 0.65,
        delay: 0.1,
      }}
      className="relative mx-auto w-full max-w-2xl min-w-0"
    >
      <HeroFeaturedCard featuredItem={featuredItem} />
      <HeroFloatingCards floatingStats={floatingStats} />
    </motion.div>
  );
}
