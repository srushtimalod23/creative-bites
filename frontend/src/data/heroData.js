import { Clock3, UtensilsCrossed, ShieldCheck } from "lucide-react";

export const heroTrustFeatures = [
  {
    id: "delivery",
    icon: Clock3,
    title: "25–35 min",
    subtitle: "Fast delivery",
    bgClass: "bg-emerald-50",
    textClass: "text-emerald-500",
  },
  {
    id: "artisan",
    icon: UtensilsCrossed,
    title: "Master Chefs",
    subtitle: "Artisan recipes",
    bgClass: "bg-amber-50",
    textClass: "text-amber-500",
  },
  {
    id: "freshness",
    icon: ShieldCheck,
    title: "100% Fresh",
    subtitle: "Quality ingredients",
    bgClass: "bg-orange-50",
    textClass: "text-orange-500",
    hideBelowXl: true,
  },
];

export const heroFeaturedItem = {
  tag: "Today's favorite",
  name: "Classic Margherita",
  description: "Tomato · Mozzarella · Fresh Basil",
  price: "₹299",
  imageUrl:
    "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=90",
  imageAlt: "Freshly prepared pizza",
  isVeg: true,
  statusText: "Open & accepting orders",
};

export const heroFloatingStats = {
  delivery: {
    label: "Delivery status",
    status: "On the way",
    substatus: "Arriving soon",
  },
};
