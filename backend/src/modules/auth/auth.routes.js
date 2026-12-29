import express from "express";
import {
  register,
  login,
  sendOtp,
  verifyOtp,
  googleAuth,
  getAuthConfig,
  getMe,
  logout,
} from "./auth.controller.js";
import {
  validateRegister,
  validateLogin,
  validateSendOtp,
  validateVerifyOtp,
  validateGoogleAuth,
} from "./auth.validation.js";
import { protect } from "./auth.middleware.js";

const router = express.Router();

/* =========================================================
   AUTH ROUTES
========================================================= */

// Public routes
router.get("/config", getAuthConfig);
router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.post("/google", validateGoogleAuth, googleAuth);
router.post("/send-otp", validateSendOtp, sendOtp);
router.post("/verify-otp", validateVerifyOtp, verifyOtp);
router.post("/logout", logout);

// Protected routes
router.get("/me", protect, getMe);

export default router;
