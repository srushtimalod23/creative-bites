import jwt from "jsonwebtoken";
import User from "../auth/auth.model.js";
import { AdminNotification, recordAdminAudit } from "./admin.model.js";
import { subscribeAdminEvents } from "./admin.events.js";
import Order from "../orders/orders.model.js";
import { MenuItem } from "../menu/menu.model.js";
import Offer from "../offers/offers.model.js";
import { getOrCreateRestaurant } from "../restaurant/restaurant.controller.js";

const generateAdminToken = (adminId) => {
  return jwt.sign(
    { id: adminId, scope: "admin" },
    process.env.JWT_SECRET || "loyanox_super_secret_jwt_key_2026",
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

const sanitizeAdmin = (admin) => ({
  id: admin._id,
  firstName: admin.firstName,
  lastName: admin.lastName,
  email: admin.email,
  phone: admin.phone,
  role: admin.adminRole || "manager",
  accountRole: admin.role,
  restaurantName: admin.restaurantName || "The Rustic Spice Bistro",
  isActive: admin.isActive !== false,
  lastLoginAt: admin.lastLoginAt,
  loginCount: admin.loginCount || 0,
  createdAt: admin.createdAt,
});

/* =========================================================
   @desc    Register a new admin account in users collection
   @route   POST /api/admin/auth/register
   @access  Public (initial setup / admin portal)
========================================================= */
export const registerAdmin = async (req, res, next) => {
  try {
    const { firstName, lastName = "", email, phone, password, role, restaurantName } = req.body;
    const normalizedEmail = email.trim().toLowerCase();
    const cleanedPhone = phone.replace(/\D/g, "").slice(-10);

    const existing = await User.findOne({
      role: "admin",
      $or: [{ email: normalizedEmail }, { phone: cleanedPhone }],
    });

    if (existing) {
      return res.status(409).json({
        status: "fail",
        message: "An admin account with this email or phone already exists.",
      });
    }

    const admin = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      phone: cleanedPhone,
      password,
      role: "admin",
      adminRole: role || "manager",
      restaurantName: restaurantName?.trim() || "The Rustic Spice Bistro",
      isActive: true,
    });

    await recordAdminAudit(admin._id, "ADMIN_REGISTERED", "users", {
      adminRole: admin.adminRole,
    });

    const token = generateAdminToken(admin._id);

    return res.status(201).json({
      status: "success",
      message: "Admin account created in users collection",
      token,
      admin: sanitizeAdmin(admin),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Login admin account & store login info on User document
   @route   POST /api/admin/auth/login
   @access  Public
========================================================= */
export const loginAdmin = async (req, res, next) => {
  try {
    const { identifier, password } = req.body;
    const trimmed = identifier.trim();
    const isEmail = trimmed.includes("@");
    const loginMethod = isEmail ? "email" : "phone";
    const normalized = isEmail
      ? trimmed.toLowerCase()
      : trimmed.replace(/\D/g, "").slice(-10);

    const query = isEmail
      ? { email: normalized, role: "admin" }
      : { phone: normalized, role: "admin" };
    const admin = await User.findOne(query).select("+password");

    if (!admin || admin.isActive === false) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid admin credentials.",
      });
    }

    const isMatch = await admin.matchPassword(password);
    if (!isMatch) {
      const ipAddress = req.ip || req.socket?.remoteAddress || "";
      admin.recentLogins = [
        {
          method: loginMethod,
          identifier: normalized,
          status: "failed",
          failureReason: "Incorrect password",
          ipAddress,
          userAgent: req.get("user-agent") || "",
          loggedInAt: new Date(),
        },
        ...(Array.isArray(admin.recentLogins) ? admin.recentLogins : []),
      ].slice(0, 20);
      await admin.save();

      return res.status(401).json({
        status: "fail",
        message: "Invalid admin credentials.",
      });
    }

    const now = new Date();
    const ipAddress = req.ip || req.socket?.remoteAddress || "";
    admin.lastLoginAt = now;
    admin.lastLoginMethod = loginMethod;
    admin.lastLoginIp = ipAddress;
    admin.loginCount = (admin.loginCount || 0) + 1;
    admin.recentLogins = [
      {
        method: loginMethod,
        identifier: normalized,
        status: "success",
        failureReason: "",
        ipAddress,
        userAgent: req.get("user-agent") || "",
        loggedInAt: now,
      },
      ...(Array.isArray(admin.recentLogins) ? admin.recentLogins : []),
    ].slice(0, 20);
    await admin.save();

    const token = generateAdminToken(admin._id);

    return res.status(200).json({
      status: "success",
      message: "Admin logged in successfully",
      token,
      admin: sanitizeAdmin(admin),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get current authenticated admin profile
   @route   GET /api/admin/auth/me
   @access  Admin
========================================================= */
export const getAdminMe = async (req, res, next) => {
  try {
    const admin = req.admin || req.user;
    return res.status(200).json({
      status: "success",
      admin: admin ? sanitizeAdmin(admin) : admin,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get admin login history from users collection
   @route   GET /api/admin/auth/logins
   @access  Admin
========================================================= */
export const getAdminLoginHistory = async (req, res, next) => {
  try {
    const admins = await User.find({ role: "admin" }).select(
      "firstName lastName email recentLogins"
    );

    const logins = admins
      .flatMap((a) =>
        (a.recentLogins || []).map((entry) => ({
          ...(entry.toObject ? entry.toObject() : entry),
          admin: a._id,
          adminEmail: a.email,
        }))
      )
      .sort((a, b) => new Date(b.loggedInAt) - new Date(a.loggedInAt))
      .slice(0, 50);

    return res.status(200).json({
      status: "success",
      count: logins.length,
      logins,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get admin audit logs from users collection
   @route   GET /api/admin/logs
   @access  Admin
========================================================= */
export const getAdminAuditLogs = async (req, res, next) => {
  try {
    const admins = await User.find({ role: "admin" }).select("email auditLogs");
    const logs = admins
      .flatMap((a) =>
        (a.auditLogs || []).map((entry) => ({
          ...(entry.toObject ? entry.toObject() : entry),
          admin: a._id,
          adminEmail: a.email,
        }))
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 100);

    return res.status(200).json({
      status: "success",
      count: logs.length,
      logs,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Record an admin audit log entry inside User document
   @route   POST /api/admin/logs
   @access  Admin
========================================================= */
export const createAdminAuditLog = async (req, res, next) => {
  try {
    const { action, resource = "system", details = {} } = req.body;
    if (!action || !String(action).trim()) {
      return res.status(400).json({ status: "fail", message: "Audit action is required" });
    }

    const log = await recordAdminAudit(req, action, resource, details);

    return res.status(201).json({
      status: "success",
      log,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get aggregated Admin Dashboard overview
   @route   GET /api/admin/dashboard
   @access  Admin
========================================================= */
export const getAdminDashboard = async (req, res, next) => {
  try {
    const [
      restaurant,
      admins,
      orders,
      menuCount,
      activeOffersCount,
    ] = await Promise.all([
      getOrCreateRestaurant(),
      User.find({ role: "admin" }).select("email recentLogins auditLogs"),
      Order.find().sort({ createdAt: -1 }).limit(20),
      MenuItem.countDocuments(),
      Offer.countDocuments({ status: "active" }),
    ]);

    const recentAdminLogins = admins
      .flatMap((a) =>
        (a.recentLogins || []).map((entry) => ({
          ...(entry.toObject ? entry.toObject() : entry),
          admin: a._id,
          adminEmail: a.email,
        }))
      )
      .sort((a, b) => new Date(b.loggedInAt) - new Date(a.loggedInAt))
      .slice(0, 5);

    const recentAuditLogs = admins
      .flatMap((a) =>
        (a.auditLogs || []).map((entry) => ({
          ...(entry.toObject ? entry.toObject() : entry),
          admin: a._id,
          adminEmail: a.email,
        }))
      )
      .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
      .slice(0, 10);

    const activeOrders = orders.filter((o) => o.status !== "CANCELLED");
    const totalRevenue = activeOrders.reduce((sum, o) => sum + (o.totalAmount || 0), 0);

    return res.status(200).json({
      status: "success",
      dashboard: {
        restaurantProfile: restaurant.profile,
        restaurantSettings: restaurant.settings,
        counts: {
          admins: admins.length,
          menuItems: menuCount,
          activeOffers: activeOffersCount,
          recentOrders: orders.length,
          totalRevenue,
        },
        recentAdminLogins,
        recentAuditLogs,
        recentOrders: orders.slice(0, 10),
      },
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get admin notifications (recent + unread count)
   @route   GET /api/admin/notifications
   @access  Admin
========================================================= */
export const getAdminNotifications = async (req, res, next) => {
  try {
    const [notifications, unreadCount] = await Promise.all([
      AdminNotification.find().sort({ createdAt: -1 }).limit(25),
      AdminNotification.countDocuments({ read: false }),
    ]);

    return res.status(200).json({
      status: "success",
      unreadCount,
      notifications,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Mark a single admin notification as read
   @route   PATCH /api/admin/notifications/:id/read
   @access  Admin
========================================================= */
export const markAdminNotificationRead = async (req, res, next) => {
  try {
    const notification = await AdminNotification.findByIdAndUpdate(
      req.params.id,
      { read: true },
      { returnDocument: "after" }
    );

    if (!notification) {
      return res.status(404).json({
        status: "fail",
        message: "Notification not found",
      });
    }

    const unreadCount = await AdminNotification.countDocuments({ read: false });

    return res.status(200).json({
      status: "success",
      unreadCount,
      notification,
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Mark all admin notifications as read
   @route   PATCH /api/admin/notifications/read-all
   @access  Admin
========================================================= */
export const markAllAdminNotificationsRead = async (req, res, next) => {
  try {
    await AdminNotification.updateMany({ read: false }, { read: true });

    return res.status(200).json({
      status: "success",
      unreadCount: 0,
      message: "All notifications marked as read",
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Real-time Server-Sent Events (SSE) stream for Admin
   @route   GET /api/admin/events
   @access  Admin
========================================================= */
export const streamAdminEvents = (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");
  res.flushHeaders?.();

  if (
    process.env.VERCEL ||
    process.env.AWS_LAMBDA_FUNCTION_NAME ||
    process.env.SERVERLESS
  ) {
    res.write("retry: 30000\n");
    res.write(
      `data: ${JSON.stringify({
        type: "CONNECTED",
        mode: "polling",
        timestamp: new Date().toISOString(),
      })}\n\n`
    );
    res.end();
    return;
  }

  res.write(
    `data: ${JSON.stringify({
      type: "CONNECTED",
      timestamp: new Date().toISOString(),
    })}\n\n`
  );

  const heartbeat = setInterval(() => {
    res.write(": ping\n\n");
  }, 25000);

  const unsubscribe = subscribeAdminEvents((event) => {
    res.write(`data: ${JSON.stringify(event)}\n\n`);
  });

  req.on("close", () => {
    clearInterval(heartbeat);
    unsubscribe();
  });
};
