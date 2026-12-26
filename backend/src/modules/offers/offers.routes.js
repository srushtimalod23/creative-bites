import express from "express";
import { protect, optionalProtect, authorize } from "../auth/auth.middleware.js";
import {
  getOffers,
  validateCouponCode,
  createOffer,
  updateOffer,
  toggleOfferStatus,
  toggleOfferFeatured,
  deleteOffer,
} from "./offers.controller.js";
import { validateOffer, validateApplyCoupon } from "./offers.validation.js";

const router = express.Router();

// Public routes (optionalProtect allows enforcing per-user limits when logged in)
router.get("/", getOffers);
router.post("/validate", optionalProtect, validateApplyCoupon, validateCouponCode);

// Admin routes
router.post("/", protect, authorize("admin"), validateOffer, createOffer);
router.put("/:id", protect, authorize("admin"), validateOffer, updateOffer);
router.patch("/:id/status", protect, authorize("admin"), toggleOfferStatus);
router.patch("/:id/featured", protect, authorize("admin"), toggleOfferFeatured);
router.delete("/:id", protect, authorize("admin"), deleteOffer);

export default router;
