import express from "express";
import { protect, authorize } from "../auth/auth.middleware.js";
import {
  placeOrder,
  getMyOrders,
  getOrderById,
  getAllOrders,
  createManualOrder,
  updateOrderStatus,
  toggleOrderItemReady,
  cancelOrder,
  getOrderStats,
} from "./orders.controller.js";
import {
  validateCreateOrder,
  validateManualOrder,
  validateOrderStatus,
} from "./orders.validation.js";

const router = express.Router();

// All order routes require authentication
router.use(protect);

// User routes (specific paths before :id)
router.get("/my", getMyOrders);
router.post("/", validateCreateOrder, placeOrder);

// Admin routes (specific paths before :id)
router.get("/stats/overview", authorize("admin"), getOrderStats);
router.post("/manual", authorize("admin"), validateManualOrder, createManualOrder);
router.get("/", authorize("admin"), getAllOrders);

// Parameterized routes
router.get("/:id", getOrderById);
router.patch("/:id/cancel", cancelOrder);
router.patch("/:id/status", authorize("admin"), validateOrderStatus, updateOrderStatus);
router.patch("/:id/items/:itemIndex/ready", authorize("admin"), toggleOrderItemReady);

export default router;
