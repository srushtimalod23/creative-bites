import dotenv from "dotenv";
dotenv.config();

import mongoose from "mongoose";
import connectDB from "../config/db.js";
import { Category } from "../modules/menu/menu.model.js";
import { getOrCreateRestaurant } from "../modules/restaurant/restaurant.controller.js";
import { getOrCreateSiteContent } from "../modules/siteContent/siteContent.controller.js";

async function runSeed() {
  await connectDB();
  console.log("[Seed] Connected to restaurants MongoDB database");

  // 1. Restaurant singleton in restaurants (includes profile, settings, whySection)
  await getOrCreateRestaurant();

  // 2. Site content singleton in site_contents (Navbar, Hero, Menu headers, Offers headers, Why, Promo, Testimonials, AppPromo, Footer)
  await getOrCreateSiteContent();

  // 2. Ensure only master "all" category exists by default
  await Category.findOneAndUpdate(
    { slug: "all" },
    { $setOnInsert: { slug: "all", name: "All", icon: "🍽️", sortOrder: 0 } },
    { upsert: true }
  );

  console.log("[Seed] Database initialization complete (no mock menu/offers inserted).");
  await mongoose.connection.close();
}

runSeed().catch((err) => {
  console.error("[Seed Error]", err);
  process.exit(1);
});
