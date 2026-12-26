import mongoose from "mongoose";

const navItemSchema = new mongoose.Schema(
  {
    label: { type: String, required: true, trim: true },
    href: { type: String, required: true, trim: true },
    section: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const trustFeatureSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    icon: { type: String, default: "clock", trim: true },
    title: { type: String, required: true, trim: true },
    subtitle: { type: String, required: true, trim: true },
    bgClass: { type: String, default: "bg-orange-50", trim: true },
    textClass: { type: String, default: "text-orange-500", trim: true },
    hideBelowXl: { type: Boolean, default: false },
  },
  { _id: false }
);

const whyStatSchema = new mongoose.Schema(
  {
    id: { type: String, default: "", trim: true },
    value: { type: String, required: true, trim: true },
    label: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const whyFeatureSchema = new mongoose.Schema(
  {
    icon: { type: String, default: "sparkles", trim: true },
    badge: { type: String, default: "", trim: true },
    title: { type: String, required: true, trim: true },
    description: { type: String, required: true, trim: true },
  },
  { _id: false }
);

const testimonialItemSchema = new mongoose.Schema(
  {
    id: { type: Number, required: true },
    name: { type: String, required: true, trim: true },
    role: { type: String, default: "Customer", trim: true },
    review: { type: String, required: true, trim: true },
    rating: { type: Number, min: 1, max: 5, default: 5 },
    initials: { type: String, default: "", trim: true },
  },
  { _id: false }
);

const testimonialHighlightSchema = new mongoose.Schema(
  {
    id: { type: String, required: true, trim: true },
    icon: { type: String, default: "star", trim: true },
    label: { type: String, required: true, trim: true },
    fill: { type: Boolean, default: false },
  },
  { _id: false }
);

const footerLinkColumnSchema = new mongoose.Schema(
  {
    title: { type: String, required: true, trim: true },
    links: { type: [String], default: [] },
  },
  { _id: false }
);

const siteContentSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default",
      unique: true,
    },
    navbar: {
      topStrip: {
        tagline: {
          type: String,
          default: "Freshly prepared. Delivered with care.",
          trim: true,
        },
        locationText: {
          type: String,
          default: "Delivering near you",
          trim: true,
        },
        adminLabel: {
          type: String,
          default: "Restaurant Admin",
          trim: true,
        },
      },
      brand: {
        initial: { type: String, default: "C", trim: true },
        namePrefix: { type: String, default: "Crave", trim: true },
        nameAccent: { type: String, default: "Bite", trim: true },
        tagline: {
          type: String,
          default: "Fresh. Fast. Delicious.",
          trim: true,
        },
      },
      navItems: {
        type: [navItemSchema],
        default: [
          { label: "Home", href: "/", section: "#home" },
          { label: "Menu", href: "/", section: "#menu" },
          { label: "Offers", href: "/offers", section: "" },
          { label: "About", href: "/", section: "#about" },
        ],
      },
    },
    hero: {
      badgeText: {
        type: String,
        default: "Fresh food. Fast delivery.",
        trim: true,
      },
      headingPrefix: {
        type: String,
        default: "Delicious food,",
        trim: true,
      },
      headingHighlight: {
        type: String,
        default: "delivered happy.",
        trim: true,
      },
      description: {
        type: String,
        default:
          "Discover your favorite meals, freshly prepared and delivered straight to your doorstep. From everyday cravings to special treats, CraveBite has you covered.",
        trim: true,
      },
      searchPlaceholder: {
        type: String,
        default: "Search pizza, burger, dessert...",
        trim: true,
      },
      searchButtonText: { type: String, default: "Search", trim: true },
      primaryCtaText: { type: String, default: "Order Now", trim: true },
      secondaryCtaText: { type: String, default: "Explore Menu", trim: true },
      trustFeatures: {
        type: [trustFeatureSchema],
        default: [
          {
            id: "delivery",
            icon: "clock",
            title: "25–35 min",
            subtitle: "Fast delivery",
            bgClass: "bg-emerald-50",
            textClass: "text-emerald-500",
            hideBelowXl: false,
          },
          {
            id: "artisan",
            icon: "utensils",
            title: "Master Chefs",
            subtitle: "Artisan recipes",
            bgClass: "bg-amber-50",
            textClass: "text-amber-500",
            hideBelowXl: false,
          },
          {
            id: "freshness",
            icon: "shield",
            title: "100% Fresh",
            subtitle: "Quality ingredients",
            bgClass: "bg-orange-50",
            textClass: "text-orange-500",
            hideBelowXl: true,
          },
        ],
      },
      featuredItem: {
        tag: { type: String, default: "Today's favorite", trim: true },
        name: { type: String, default: "Classic Margherita", trim: true },
        description: {
          type: String,
          default: "Tomato · Mozzarella · Fresh Basil",
          trim: true,
        },
        price: { type: String, default: "₹299", trim: true },
        imageUrl: {
          type: String,
          default:
            "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=1400&q=90",
          trim: true,
        },
        imageAlt: {
          type: String,
          default: "Freshly prepared pizza",
          trim: true,
        },
        isVeg: { type: Boolean, default: true },
        statusText: {
          type: String,
          default: "Open & accepting orders",
          trim: true,
        },
      },
      floatingStats: {
        delivery: {
          label: { type: String, default: "Delivery status", trim: true },
          status: { type: String, default: "On the way", trim: true },
          substatus: { type: String, default: "Arriving soon", trim: true },
        },
        kitchenQuality: {
          label: { type: String, default: "Kitchen Quality", trim: true },
          status: {
            type: String,
            default: "100% Fresh & Artisan",
            trim: true,
          },
          substatus: { type: String, default: "Cooked to Order", trim: true },
        },
      },
    },
    menuSection: {
      badge: { type: String, default: "Explore our menu", trim: true },
      headingPrefix: { type: String, default: "Find your favorite", trim: true },
      headingHighlight: { type: String, default: "flavor.", trim: true },
      description: {
        type: String,
        default:
          "From crispy pizzas to juicy burgers and sweet treats, discover something delicious for every craving.",
        trim: true,
      },
      freshBadge: { type: String, default: "Freshly prepared", trim: true },
      emptyTitle: { type: String, default: "No dishes found", trim: true },
      emptyDescription: {
        type: String,
        default: "No dishes are currently available in this category.",
        trim: true,
      },
      emptySearchDescription: {
        type: String,
        default: "We couldn't find anything matching your search.",
        trim: true,
      },
    },
    offersSection: {
      eyebrow: { type: String, default: "Crave more, pay less", trim: true },
      headingPrefix: { type: String, default: "Delicious deals,", trim: true },
      headingHighlight: { type: String, default: "just for you.", trim: true },
      description: {
        type: String,
        default:
          "Great food tastes even better when you get it at a great price. Check out our latest offers and save on your next CraveBite order.",
        trim: true,
      },
      ctaText: { type: String, default: "View all offers", trim: true },
      emptyTitle: {
        type: String,
        default: "No featured offers live right now",
        trim: true,
      },
      emptyDescription: {
        type: String,
        default:
          "Create and pin an active offer in the Admin Portal to feature it here.",
        trim: true,
      },
    },
    whySection: {
      badge: { type: String, default: "Why CraveBite", trim: true },
      headingPrefix: { type: String, default: "Food that makes", trim: true },
      headingHighlight: {
        type: String,
        default: "every moment better.",
        trim: true,
      },
      description: {
        type: String,
        default:
          "From your first craving of the day to your late-night comfort food, CraveBite brings great taste, convenience, and quality together in one simple experience.",
        trim: true,
      },
      stats: {
        type: [whyStatSchema],
        default: [
          { id: "customers", value: "50K+", label: "Happy customers" },
          { id: "orders", value: "100K+", label: "Orders Delivered" },
          { id: "menu", value: "30+", label: "Menu favorites" },
        ],
      },
      features: {
        type: [whyFeatureSchema],
        default: [
          {
            icon: "truck",
            title: "Fast Delivery",
            description:
              "Hot and freshly prepared meals delivered to your doorstep in no time.",
            badge: "30 Mins",
          },
          {
            icon: "star",
            title: "Top Rated Food",
            description:
              "Discover delicious dishes loved and highly rated by our customers.",
            badge: "4.8★",
          },
          {
            icon: "heart",
            title: "Made With Care",
            description:
              "Every meal is prepared with quality ingredients and plenty of care.",
            badge: "100% Fresh",
          },
          {
            icon: "shield",
            title: "Safe & Fresh",
            description:
              "We maintain high standards for food quality, freshness, and hygiene.",
            badge: "Hygiene+",
          },
          {
            icon: "map-pin",
            title: "Easy Tracking",
            description:
              "Know exactly where your order is from the kitchen to your doorstep.",
            badge: "Live GPS",
          },
          {
            icon: "clock",
            title: "Always On Time",
            description:
              "Our delivery team works hard to make sure your food arrives on time.",
            badge: "24/7",
          },
        ],
      },
    },
    promoBanner: {
      badge: { type: String, default: "CraveBite Special", trim: true },
      headingPrefix: {
        type: String,
        default: "Good food deserves",
        trim: true,
      },
      headingHighlight: {
        type: String,
        default: "a great moment.",
        trim: true,
      },
      description: {
        type: String,
        default:
          "Treat yourself to something delicious today. Discover hand-picked favorites made fresh and delivered straight to your doorstep.",
        trim: true,
      },
      benefits: {
        type: [String],
        default: ["Fresh ingredients", "Fast delivery"],
      },
      ctaText: { type: String, default: "Explore Specials", trim: true },
      imageUrl: {
        type: String,
        default:
          "https://images.unsplash.com/photo-1565299507177-b0ac66763828?auto=format&fit=crop&w=1200&q=85",
        trim: true,
      },
      imageAlt: {
        type: String,
        default: "Delicious food from CraveBite",
        trim: true,
      },
      offerBadge: {
        label: { type: String, default: "Special offer", trim: true },
        value: { type: String, default: "Up to 30% OFF", trim: true },
      },
      customerCard: {
        title: { type: String, default: "Loved by foodies", trim: true },
        subtitle: {
          type: String,
          default: "Thousands of happy customers",
          trim: true,
        },
      },
    },
    testimonials: {
      badge: { type: String, default: "Customer stories", trim: true },
      headingPrefix: {
        type: String,
        default: "Loved by people who",
        trim: true,
      },
      headingHighlight: {
        type: String,
        default: "love good food.",
        trim: true,
      },
      description: {
        type: String,
        default:
          "Real experiences from people who keep coming back for their favorite CraveBite meals.",
        trim: true,
      },
      communitySummary: {
        count: { type: String, default: "50,000+", trim: true },
        badge: { type: String, default: "Verified Foodies", trim: true },
        subtitle: {
          type: String,
          default: "Real dining reviews from happy customers",
          trim: true,
        },
      },
      ratingSummary: {
        score: { type: String, default: "4.8", trim: true },
        reviewCount: {
          type: String,
          default: "Based on 10,000+ reviews",
          trim: true,
        },
        stars: { type: Number, default: 5 },
      },
      items: {
        type: [testimonialItemSchema],
        default: [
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
        ],
      },
      highlights: {
        type: [testimonialHighlightSchema],
        default: [
          { id: "meals", icon: "utensils", label: "50K+ meals served", fill: false },
          { id: "rating", icon: "star", label: "4.8 average rating", fill: true },
          {
            id: "recommend",
            icon: "thumbs-up",
            label: "95% recommend us",
            fill: false,
          },
        ],
      },
    },
    appPromo: {
      badge: { type: String, default: "Your food, one tap away", trim: true },
      headingPrefix: {
        type: String,
        default: "Cravings don't wait.",
        trim: true,
      },
      headingHighlight: {
        type: String,
        default: "Neither should you.",
        trim: true,
      },
      description: {
        type: String,
        default:
          "Discover your favorite meals, explore new flavors, and get delicious food delivered whenever the craving hits.",
        trim: true,
      },
      benefits: {
        type: [String],
        default: [
          "Faster ordering experience",
          "Track your delivery easily",
          "Exclusive food deals",
        ],
      },
      ctaText: { type: String, default: "Start Ordering", trim: true },
      mockup: {
        deliveringToLabel: { type: String, default: "Delivering to", trim: true },
        locationText: { type: String, default: "Your location", trim: true },
        imageBadge: { type: String, default: "Artisan Fresh", trim: true },
        featuredItem: {
          name: { type: String, default: "Margherita Pizza", trim: true },
          subtitle: { type: String, default: "Fresh & delicious", trim: true },
          price: { type: String, default: "₹299", trim: true },
          rating: { type: String, default: "4.9", trim: true },
          badge: { type: String, default: "Popular", trim: true },
          prepTime: { type: String, default: "20-25 min", trim: true },
          imageUrl: {
            type: String,
            default:
              "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85",
            trim: true,
          },
        },
        deliveryCard: {
          label: { type: String, default: "Delivery status", trim: true },
          status: { type: String, default: "On the way", trim: true },
          substatus: { type: String, default: "Arriving soon", trim: true },
        },
        qualityCard: {
          label: { type: String, default: "Kitchen standard", trim: true },
          title: { type: String, default: "100% Artisan Made", trim: true },
        },
      },
    },
    footer: {
      newsletter: {
        title: { type: String, default: "Stay in the loop", trim: true },
        description: {
          type: String,
          default:
            "Get updates about new dishes, special offers, and delicious deals.",
          trim: true,
        },
        placeholder: { type: String, default: "Enter your email", trim: true },
        buttonText: { type: String, default: "Subscribe", trim: true },
      },
      brand: {
        initial: { type: String, default: "C", trim: true },
        namePrefix: { type: String, default: "Crave", trim: true },
        nameAccent: { type: String, default: "Bite", trim: true },
        tagline: {
          type: String,
          default: "Fresh. Fast. Delicious.",
          trim: true,
        },
        description: {
          type: String,
          default:
            "Delicious food, fresh ingredients, and a simple ordering experience. Your next favorite meal is just a craving away.",
          trim: true,
        },
      },
      contact: {
        location: {
          type: String,
          default: "Serving delicious food near you",
          trim: true,
        },
        phone: { type: String, default: "+91 98765 43210", trim: true },
        email: { type: String, default: "hello@cravebite.com", trim: true },
      },
      linkColumns: {
        type: [footerLinkColumnSchema],
        default: [
          { title: "Explore", links: ["Home", "Menu", "Offers", "About"] },
          {
            title: "Company",
            links: ["About us", "Careers", "Contact", "Privacy"],
          },
          {
            title: "Support",
            links: ["Help center", "FAQs", "Delivery", "Terms"],
          },
        ],
      },
      copyrightText: {
        type: String,
        default: "© 2026 CraveBite. All rights reserved.",
        trim: true,
      },
      legalLinks: {
        type: [String],
        default: ["Privacy Policy", "Terms of Service"],
      },
    },
  },
  {
    timestamps: true,
  }
);

const newsletterSubscriberSchema = new mongoose.Schema(
  {
    email: {
      type: String,
      required: [true, "Email address is required"],
      unique: true,
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    source: {
      type: String,
      default: "footer",
      trim: true,
    },
  },
  {
    timestamps: true,
  }
);

export const SiteContent = mongoose.model(
  "SiteContent",
  siteContentSchema,
  "site_contents"
);

export const NewsletterSubscriber = mongoose.model(
  "NewsletterSubscriber",
  newsletterSubscriberSchema,
  "newsletter_subscribers"
);
