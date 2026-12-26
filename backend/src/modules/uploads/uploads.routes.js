import express from "express";
import { protect } from "../auth/auth.middleware.js";
import {
  saveImageInput,
  extractRelativeUploadPath,
} from "../../utils/imageStorage.js";

const router = express.Router();

const ADMIN_ONLY_FOLDERS = new Set(["menu", "restaurant"]);

/* =========================================================
   @desc    Upload a base64 image to backend/src/uploads
   @route   POST /api/uploads
   @access  Private (Admin required for menu/restaurant folders)
========================================================= */
router.post("/", protect, async (req, res, next) => {
  try {
    const { image, folder = "general", prefix = "img" } = req.body || {};

    if (!image || typeof image !== "string" || !image.trim()) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide a valid base64 image string",
      });
    }

    if (!image.trim().toLowerCase().startsWith("data:")) {
      return res.status(400).json({
        status: "fail",
        message: "Expected a base64 data URL (data:image/...;base64,...)",
      });
    }

    const normalizedFolder = String(folder).trim().toLowerCase();
    if (ADMIN_ONLY_FOLDERS.has(normalizedFolder) && req.user?.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "Admin privileges required to upload to this folder",
      });
    }

    const url = await saveImageInput(image, {
      req,
      folder: normalizedFolder,
      prefix,
    });
    const relativePath = extractRelativeUploadPath(url);

    return res.status(201).json({
      status: "success",
      message: "Image saved successfully",
      url,
      path: relativePath ? `/api/uploads/${relativePath}` : url,
    });
  } catch (error) {
    next(error);
  }
});

export default router;
