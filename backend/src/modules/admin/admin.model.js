import mongoose from "mongoose";
import User from "../auth/auth.model.js";

const adminNotificationSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["NEW_ORDER", "ORDER_STATUS", "ORDER_CANCELLED", "SYSTEM"],
      default: "NEW_ORDER",
    },
    title: {
      type: String,
      required: true,
      trim: true,
    },
    message: {
      type: String,
      required: true,
      trim: true,
    },
    orderId: {
      type: mongoose.Schema.Types.ObjectId,
      default: null,
    },
    orderNumber: {
      type: String,
      default: "",
      trim: true,
    },
    read: {
      type: Boolean,
      default: false,
    },
  },
  {
    timestamps: true,
    collection: "admin_notifications",
  }
);

adminNotificationSchema.index({ read: 1, createdAt: -1 });

export const AdminNotification = mongoose.model(
  "AdminNotification",
  adminNotificationSchema
);

// Store admin audit log entries directly inside the admin's document in the users collection
export const recordAdminAudit = async (reqOrAdminId, action, resource = "system", details = {}) => {
  try {
    const adminId =
      typeof reqOrAdminId === "object" && reqOrAdminId !== null && "user" in reqOrAdminId
        ? reqOrAdminId.admin?._id || reqOrAdminId.user?._id
        : reqOrAdminId;

    if (!adminId || !mongoose.Types.ObjectId.isValid(adminId)) return null;

    const entry = {
      action: String(action).trim(),
      resource: String(resource).trim(),
      details,
      createdAt: new Date(),
    };

    await User.findByIdAndUpdate(adminId, {
      $push: {
        auditLogs: {
          $each: [entry],
          $position: 0,
          $slice: 50,
        },
      },
    });

    return entry;
  } catch {
    return null;
  }
};
