import mongoose from "mongoose";

const offerSchema = new mongoose.Schema(
  {
    tag: {
      type: String,
      trim: true,
      default: "LIMITED TIME",
    },
    title: {
      type: String,
      required: [true, "Offer title is required"],
      trim: true,
    },
    description: {
      type: String,
      trim: true,
      default: "",
    },
    code: {
      type: String,
      required: [true, "Coupon code is required"],
      unique: true,
      uppercase: true,
      trim: true,
    },
    discount: {
      type: String,
      trim: true,
    },
    discountType: {
      type: String,
      enum: ["percent", "flat", "delivery", "bogo"],
      default: "percent",
    },
    discountValue: {
      type: Number,
      default: 0,
      min: 0,
    },
    maxDiscountCap: {
      type: Number,
      default: 0,
      min: 0,
    },
    minOrder: {
      type: Number,
      default: 0,
      min: 0,
    },
    minimum: {
      type: String,
      trim: true,
      default: "No minimum",
    },
    timing: {
      type: String,
      trim: true,
      default: "Limited time",
    },
    usageLimit: {
      type: Number,
      default: 100,
      min: 0,
    },
    usedCount: {
      type: Number,
      default: 0,
      min: 0,
    },
    userLimit: {
      type: String,
      trim: true,
      default: "1 per user",
    },
    status: {
      type: String,
      enum: ["active", "paused"],
      default: "active",
    },
    featured: {
      type: Boolean,
      default: false,
    },
    iconName: {
      type: String,
      trim: true,
      default: "percent",
    },
  },
  {
    timestamps: true,
  }
);

offerSchema.index({ status: 1, featured: 1 });

const Offer = mongoose.model("Offer", offerSchema);

export default Offer;
