import express from "express";
import { protect, authorize } from "../auth/auth.middleware.js";
import {
  getCategories,
  createCategory,
  updateCategory,
  deleteCategory,
  getMenuItems,
  getMenuItemById,
  createMenuItem,
  updateMenuItem,
  toggleMenuItemStock,
  deleteMenuItem,
} from "./menu.controller.js";
import { validateCategory, validateMenuItem } from "./menu.validation.js";

const router = express.Router();

// Public routes
router.get("/categories", getCategories);
router.get("/items", getMenuItems);
router.get("/items/:id", getMenuItemById);

// Admin routes
router.post("/categories", protect, authorize("admin"), validateCategory, createCategory);
router.put("/categories/:id", protect, authorize("admin"), validateCategory, updateCategory);
router.delete("/categories/:id", protect, authorize("admin"), deleteCategory);

router.post("/items", protect, authorize("admin"), validateMenuItem, createMenuItem);
router.put("/items/:id", protect, authorize("admin"), validateMenuItem, updateMenuItem);
router.patch("/items/:id/stock", protect, authorize("admin"), toggleMenuItemStock);
router.delete("/items/:id", protect, authorize("admin"), deleteMenuItem);

export default router;
