import express from "express";
import { protect, authorize } from "../auth/auth.middleware.js";
import {
  getRestaurant,
  updateRestaurantProfile,
  updateRestaurantSettings,
  toggleAcceptingOrders,
  getWhySection,
  updateWhySection,
} from "./restaurant.controller.js";

const router = express.Router();

// Public routes
router.get("/", getRestaurant);
router.get("/why-section", getWhySection);

// Admin routes
router.put("/profile", protect, authorize("admin"), updateRestaurantProfile);
router.put("/settings", protect, authorize("admin"), updateRestaurantSettings);
router.put("/why-section", protect, authorize("admin"), updateWhySection);
router.patch("/toggle-orders", protect, authorize("admin"), toggleAcceptingOrders);

export default router;
