import express from "express";
import { protect, authorize } from "../auth/auth.middleware.js";
import {
  registerAdmin,
  loginAdmin,
  getAdminMe,
  getAdminLoginHistory,
  getAdminAuditLogs,
  createAdminAuditLog,
  getAdminDashboard,
  getAdminNotifications,
  markAdminNotificationRead,
  markAllAdminNotificationsRead,
  streamAdminEvents,
} from "./admin.controller.js";
import { validateAdminRegister, validateAdminLogin } from "./admin.validation.js";

const router = express.Router();

// Admin authentication routes
router.post("/auth/register", validateAdminRegister, registerAdmin);
router.post("/auth/login", validateAdminLogin, loginAdmin);
router.get("/auth/me", protect, authorize("admin"), getAdminMe);
router.get("/auth/logins", protect, authorize("admin"), getAdminLoginHistory);

// Admin notifications & real-time SSE stream
router.get("/events", protect, authorize("admin"), streamAdminEvents);
router.get("/notifications", protect, authorize("admin"), getAdminNotifications);
router.patch(
  "/notifications/read-all",
  protect,
  authorize("admin"),
  markAllAdminNotificationsRead
);
router.patch(
  "/notifications/:id/read",
  protect,
  authorize("admin"),
  markAdminNotificationRead
);

// Admin audit logs & dashboard overview
router.get("/logs", protect, authorize("admin"), getAdminAuditLogs);
router.post("/logs", protect, authorize("admin"), createAdminAuditLog);
router.get("/dashboard", protect, authorize("admin"), getAdminDashboard);

export default router;
