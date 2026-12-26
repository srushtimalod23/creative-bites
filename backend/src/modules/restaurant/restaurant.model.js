import mongoose from "mongoose";

const restaurantSchema = new mongoose.Schema(
  {
    key: {
      type: String,
      default: "default",
      unique: true,
    },
    profile: {
      name: { type: String, default: "The Rustic Spice Bistro" },
      tagline: {
        type: String,
        default: "Authentic Woodfire Gourmet & Artisanal Continental Kitchen",
      },
      cuisineTypes: {
        type: [String],
        default: [
          "Woodfired Pizza",
          "Continental",
          "Pasta",
          "Burgers",
          "Artisanal Beverages",
        ],
      },
      rating: { type: Number, default: 4.8 },
      totalReviews: { type: Number, default: 1248 },
      establishedYear: { type: String, default: "2019" },
      bannerImage: {
        type: String,
        default:
          "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=1600&q=80",
      },
      logoImage: {
        type: String,
        default:
          "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?auto=format&fit=crop&w=400&q=80",
      },
      managerName: { type: String, default: "Chef Marco Valenti" },
      managerRole: { type: String, default: "Head Chef & General Manager" },
      managerEmail: { type: String, default: "marco.valenti@rusticbistro.com" },
      contactPhone: { type: String, default: "+91 98765 43210" },
      kitchenHotline: { type: String, default: "+91 98765 43219" },
      businessEmail: { type: String, default: "hello@rusticspicebistro.com" },
      address: {
        type: String,
        default: "742 Evergreen Avenue, Ground Floor, Indiranagar",
      },
      city: { type: String, default: "Bengaluru" },
      state: { type: String, default: "Karnataka" },
      postalCode: { type: String, default: "560038" },
      googleMapsUrl: {
        type: String,
        default: "https://maps.google.com/?q=Rustic+Spice+Bistro+Indiranagar",
      },
      fssaiNumber: { type: String, default: "11223344556677" },
      gstinNumber: { type: String, default: "29AABCU9603R1ZM" },
      hygieneRating: { type: String, default: "5-Star Food Hygiene Certified" },
      socialLinks: {
        instagram: { type: String, default: "@rusticspicebistro" },
        website: { type: String, default: "https://rusticspicebistro.com" },
        whatsapp: { type: String, default: "+91 98765 43210" },
      },
    },
    settings: {
      acceptingOrders: { type: Boolean, default: true },
      autoAcceptOrders: { type: Boolean, default: true },
      soundAlerts: { type: Boolean, default: true },
      rushHourMode: { type: Boolean, default: false },
      dineInReservations: { type: Boolean, default: true },
      avgPrepTimeMinutes: { type: Number, default: 18 },
      kitchenClosingTime: { type: String, default: "23:00" },
      kitchenOpeningTime: { type: String, default: "11:00" },
      deliveryRadiusKm: { type: Number, default: 8.5 },
      minOrderAmount: { type: Number, default: 199 },
      packagingCharge: { type: Number, default: 25 },
      gstPercentage: { type: Number, default: 5 },
      autoPrintKOT: { type: Boolean, default: true },
      smsUpdatesToCustomer: { type: Boolean, default: true },
    },
    whySection: {
      badge: { type: String, default: "WHY CRAVEBITE", trim: true },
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
        type: [
          {
            value: { type: String, required: true, trim: true },
            label: { type: String, required: true, trim: true },
          },
        ],
        default: [
          { value: "50K+", label: "Happy customers" },
          { value: "100K+", label: "Orders Delivered" },
          { value: "30+", label: "Menu favorites" },
        ],
      },
      features: {
        type: [
          {
            icon: { type: String, default: "sparkles", trim: true },
            badge: { type: String, default: "", trim: true },
            title: { type: String, required: true, trim: true },
            description: { type: String, required: true, trim: true },
          },
        ],
        default: [
          {
            icon: "truck",
            badge: "30 Mins",
            title: "Fast Delivery",
            description:
              "Hot and freshly prepared meals delivered to your doorstep in no time.",
          },
          {
            icon: "star",
            badge: "4.8★",
            title: "Top Rated Food",
            description:
              "Discover delicious dishes loved and highly rated by our customers.",
          },
          {
            icon: "heart",
            badge: "100% Fresh",
            title: "Made With Care",
            description:
              "Every meal is prepared with quality ingredients and plenty of care.",
          },
          {
            icon: "shield",
            badge: "Hygiene+",
            title: "Safe & Fresh",
            description:
              "We maintain high standards for food quality, freshness, and hygiene.",
          },
          {
            icon: "map-pin",
            badge: "Live GPS",
            title: "Easy Tracking",
            description:
              "Know exactly where your order is from the kitchen to your doorstep.",
          },
          {
            icon: "clock",
            badge: "24/7",
            title: "Always On Time",
            description:
              "Our delivery team works hard to make sure your food arrives on time.",
          },
        ],
      },
    },
  },
  {
    timestamps: true,
  }
);

const Restaurant = mongoose.model("Restaurant", restaurantSchema);

export default Restaurant;
