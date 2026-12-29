import express from "express";
import cors from "cors";
import connectDB, { getDBStatus } from "./config/db.js";
import {
  UPLOADS_ROOT,
  ensureUploadDirectories,
} from "./utils/imageStorage.js";

import authRoutes from "./modules/auth/auth.routes.js";
import adminRoutes from "./modules/admin/admin.routes.js";
import profileRoutes from "./modules/profile/profile.routes.js";
import menuRoutes from "./modules/menu/menu.routes.js";
import offersRoutes from "./modules/offers/offers.routes.js";
import ordersRoutes from "./modules/orders/orders.routes.js";
import restaurantRoutes from "./modules/restaurant/restaurant.routes.js";
import siteContentRoutes from "./modules/siteContent/siteContent.routes.js";
import uploadRoutes from "./modules/uploads/uploads.routes.js";

// Initialize Express application
const app = express();
app.set("trust proxy", 1);

// Ensure backend/src/uploads directories exist locally
ensureUploadDirectories();

const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

/* =========================================================
   MIDDLEWARE CONFIGURATION
========================================================= */

// Enable CORS with support for frontend client
const allowedOrigins = [CLIENT_URL, "http://localhost:5173", "http://127.0.0.1:5173"];
app.use(
  cors({
    origin: (origin, callback) => {
      // Allow requests with no origin (like mobile apps, curl, or Postman)
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      return callback(null, true); // Fallback: allow all in dev, can restrict in strict prod
    },
    credentials: true,
  })
);

// Body parser middlewares (10mb limit supports base64 dish image uploads)
app.use(express.json({ limit: "10mb" }));
app.use(express.urlencoded({ extended: true, limit: "10mb" }));

// Simple request logger in development
if (process.env.NODE_ENV !== "production") {
  app.use((req, res, next) => {
    console.log(`[${new Date().toLocaleTimeString()}] ${req.method} ${req.originalUrl}`);
    next();
  });
}

/* =========================================================
   ROUTES
========================================================= */

// Root endpoint
app.get("/", (req, res) => {
  res.status(200).json({
    status: "success",
    message: "LoyaNox Backend API is active and running",
    timestamp: new Date().toISOString(),
  });
});

// Health check endpoint
app.get("/api/health", (req, res) => {
  const dbStatus = getDBStatus();

  res.status(200).json({
    status: dbStatus === "connected" ? "healthy" : "degraded",
    uptime: `${Math.floor(process.uptime())}s`,
    database: dbStatus,
    timestamp: new Date().toISOString(),
    environment: process.env.NODE_ENV || "development",
  });
});

// Static image serving from backend/src/uploads
app.use("/uploads", express.static(UPLOADS_ROOT));
app.use("/api/uploads", express.static(UPLOADS_ROOT));

// Ensure MongoDB is connected in serverless invocations before hitting DB routes
app.use("/api", async (req, res, next) => {
  if (req.path === "/health" || req.path === "/auth/config") {
    return next();
  }
  if (getDBStatus() !== "connected") {
    await connectDB();
  }
  if (getDBStatus() !== "connected") {
    return res.status(503).json({
      status: "error",
      message:
        "Database is unavailable. Please ensure MONGO_URI is configured on the server.",
    });
  }
  next();
});

// Domain API routes
app.use("/api/auth", authRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/profile", profileRoutes);
app.use("/api/menu", menuRoutes);
app.use("/api/offers", offersRoutes);
app.use("/api/orders", ordersRoutes);
app.use("/api/restaurant", restaurantRoutes);
app.use("/api/site-content", siteContentRoutes);
app.use("/api/uploads", uploadRoutes);

/* =========================================================
   ERROR HANDLING & 404
========================================================= */

// 404 Not Found Middleware
app.use((req, res, next) => {
  res.status(404).json({
    status: "error",
    message: `Route not found: ${req.method} ${req.originalUrl}`,
  });
});

// Global Error Handler Middleware
app.use((err, req, res, next) => {
  console.error("[Server Error]", err.stack || err.message);

  // Handle Mongoose validation errors
  if (err.name === "ValidationError") {
    const messages = Object.values(err.errors).map((e) => e.message);
    return res.status(400).json({
      status: "fail",
      message: messages.join(". "),
    });
  }

  // Handle Mongoose duplicate key error
  if (err.code === 11000) {
    const field = Object.keys(err.keyPattern || {})[0] || "field";
    return res.status(409).json({
      status: "fail",
      message: `Duplicate value for ${field}. Please use another value.`,
    });
  }

  // Handle Mongoose invalid ObjectId CastError
  if (err.name === "CastError") {
    return res.status(400).json({
      status: "fail",
      message: `Invalid ${err.path}: ${err.value}`,
    });
  }

  const statusCode = err.statusCode || (res.statusCode === 200 ? 500 : res.statusCode);
  res.status(statusCode).json({
    status: "error",
    message: err.message || "Internal Server Error",
    ...(process.env.NODE_ENV !== "production" && { stack: err.stack }),
  });
});

export default app;
