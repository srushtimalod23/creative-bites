import dotenv from "dotenv";

// Load environment variables first
dotenv.config();

import mongoose from "mongoose";
import app from "./app.js";
import connectDB, { getDBStatus } from "./config/db.js";

const PORT = process.env.PORT || 5000;
const CLIENT_URL = process.env.CLIENT_URL || "http://localhost:5173";

/* =========================================================
   START SERVER & GRACEFUL SHUTDOWN
========================================================= */

let server;

const startServer = async () => {
  await connectDB();

  server = app.listen(PORT, () => {
    console.log(`===============================================`);
    console.log(`  🚀 LoyaNox Backend Server Started           `);
    console.log(`  📡 Running at: http://localhost:${PORT}      `);
    console.log(`  🗄️  MongoDB (restaurants): ${getDBStatus()}  `);
    console.log(`  🌐 Client Origin: ${CLIENT_URL}             `);
    console.log(`  ⚙️  Environment: ${process.env.NODE_ENV || "development"}`);
    console.log(`===============================================`);
  });
};

startServer();

// Graceful shutdown handling
const gracefulShutdown = (signal) => {
  console.log(`\nReceived ${signal}. Gracefully shutting down...`);
  if (!server) {
    process.exit(0);
  }
  server.close(async () => {
    console.log("HTTP server closed.");
    try {
      await mongoose.connection.close(false);
      console.log("MongoDB connection closed.");
    } catch (err) {
      console.error("Error closing MongoDB connection:", err.message);
    }
    process.exit(0);
  });
};

process.on("SIGINT", () => gracefulShutdown("SIGINT"));
process.on("SIGTERM", () => gracefulShutdown("SIGTERM"));
