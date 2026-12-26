import { Star, ThumbsUp, Utensils } from "lucide-react";

export const testimonialsData = [
  {
    id: 1,
    name: "Aarav Sharma",
    role: "Regular customer",
    review:
      "The food arrived hot, fresh, and tasted amazing. The whole ordering experience feels really smooth.",
    rating: 5,
    initials: "AS",
  },
  {
    id: 2,
    name: "Ananya Patil",
    role: "Food lover",
    review:
      "I absolutely loved the pizza! The presentation, taste, and delivery were all excellent.",
    rating: 5,
    initials: "AP",
  },
  {
    id: 3,
    name: "Rohan Deshmukh",
    role: "Happy customer",
    review:
      "CraveBite has quickly become my go-to place whenever I want something delicious without the hassle.",
    rating: 5,
    initials: "RD",
  },
];

export const testimonialRatingSummary = {
  score: "4.8",
  reviewCount: "Based on 10,000+ reviews",
  stars: 5,
};

export const testimonialHighlights = [
  {
    id: "meals",
    icon: Utensils,
    label: "50K+ meals served",
  },
  {
    id: "rating",
    icon: Star,
    label: "4.8 average rating",
    fill: true,
  },
  {
    id: "recommend",
    icon: ThumbsUp,
    label: "95% recommend us",
  },
];
