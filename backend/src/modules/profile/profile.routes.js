import express from "express";
import { protect } from "../auth/auth.middleware.js";
import {
  getProfile,
  updateProfile,
  updatePreferences,
  changePassword,
  getAddresses,
  addAddress,
  updateAddress,
  deleteAddress,
  setDefaultAddress,
  getFavorites,
  toggleFavorite,
  getCart,
  syncCart,
  getLoyaltyData,
  claimDailyScratch,
} from "./profile.controller.js";
import {
  validateUpdateProfile,
  validateChangePassword,
  validateAddress,
} from "./profile.validation.js";

const router = express.Router();

// All profile routes require authentication
router.use(protect);

router.get("/", getProfile);
router.put("/", validateUpdateProfile, updateProfile);
router.put("/preferences", updatePreferences);
router.put("/password", validateChangePassword, changePassword);

// Saved addresses
router.get("/addresses", getAddresses);
router.post("/addresses", validateAddress, addAddress);
router.put("/addresses/:addressId", validateAddress, updateAddress);
router.delete("/addresses/:addressId", deleteAddress);
router.patch("/addresses/:addressId/default", setDefaultAddress);

// Favorites
router.get("/favorites", getFavorites);
router.post("/favorites/:menuItemId", toggleFavorite);

// Saved Cart (stored directly in User document)
router.get("/cart", getCart);
router.put("/cart", syncCart);

// Loyalty, Food Story, Quests & Daily Scratch Card
router.get("/loyalty", getLoyaltyData);
router.post("/scratch/claim", claimDailyScratch);

export default router;
