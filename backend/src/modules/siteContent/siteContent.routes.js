import express from "express";
import { protect, authorize } from "../auth/auth.middleware.js";
import {
  getSiteContent,
  updateSiteContent,
  subscribeNewsletter,
  getNewsletterSubscribers,
} from "./siteContent.controller.js";

const router = express.Router();

// Public routes
router.get("/", getSiteContent);
router.post("/newsletter", subscribeNewsletter);

// Admin routes
router.put("/", protect, authorize("admin"), updateSiteContent);
router.get("/newsletter", protect, authorize("admin"), getNewsletterSubscribers);

export default router;
