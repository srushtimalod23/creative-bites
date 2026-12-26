import express from "express";
import {
  register,
  login,
  sendOtp,
  verifyOtp,
  getMe,
  logout,
} from "./auth.controller.js";
import {
  validateRegister,
  validateLogin,
  validateSendOtp,
  validateVerifyOtp,
} from "./auth.validation.js";
import { protect } from "./auth.middleware.js";

const router = express.Router();

/* =========================================================
   AUTH ROUTES
========================================================= */

// Public routes
router.post("/register", validateRegister, register);
router.post("/login", validateLogin, login);
router.post("/send-otp", validateSendOtp, sendOtp);
router.post("/verify-otp", validateVerifyOtp, verifyOtp);
router.post("/logout", logout);

// Protected routes
router.get("/me", protect, getMe);

export default router;
