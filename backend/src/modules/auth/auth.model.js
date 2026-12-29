import mongoose from "mongoose";
import bcrypt from "bcrypt";

const cartItemSchema = new mongoose.Schema(
  {
    menuItem: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "MenuItem",
      default: null,
    },
    id: { type: String, trim: true, default: "" },
    name: { type: String, required: true, trim: true },
    price: { type: Number, required: true, min: 0 },
    quantity: { type: Number, required: true, min: 1, default: 1 },
    image: { type: String, default: "" },
    category: { type: String, trim: true, default: "" },
    type: { type: String, trim: true, default: "veg" },
  },
  { _id: false }
);

const recentLoginSchema = new mongoose.Schema(
  {
    method: { type: String, enum: ["email", "phone", "google"], required: true },
    identifier: { type: String, trim: true, default: "" },
    status: { type: String, enum: ["success", "failed"], default: "success" },
    failureReason: { type: String, trim: true, default: "" },
    ipAddress: { type: String, default: "" },
    userAgent: { type: String, default: "" },
    loggedInAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const auditLogEntrySchema = new mongoose.Schema(
  {
    action: { type: String, required: true, trim: true },
    resource: { type: String, trim: true, default: "system" },
    details: { type: mongoose.Schema.Types.Mixed, default: {} },
    createdAt: { type: Date, default: Date.now },
  },
  { _id: false }
);

const addressSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      enum: ["Home", "Work", "Other"],
      default: "Home",
    },
    name: {
      type: String,
      required: [true, "Recipient name is required"],
      trim: true,
    },
    phone: {
      type: String,
      required: [true, "Contact phone is required"],
      trim: true,
    },
    address: {
      type: String,
      required: [true, "Street address is required"],
      trim: true,
    },
    city: {
      type: String,
      required: [true, "City is required"],
      trim: true,
    },
    state: {
      type: String,
      required: [true, "State is required"],
      trim: true,
    },
    pincode: {
      type: String,
      required: [true, "Pincode is required"],
      trim: true,
    },
    isDefault: {
      type: Boolean,
      default: false,
    },
  },
  { _id: true }
);

const userSchema = new mongoose.Schema(
  {
    firstName: {
      type: String,
      required: [true, "First name is required"],
      trim: true,
      maxlength: [50, "First name cannot exceed 50 characters"],
    },
    lastName: {
      type: String,
      trim: true,
      maxlength: [50, "Last name cannot exceed 50 characters"],
      default: "",
    },
    email: {
      type: String,
      required: [true, "Email is required"],
      lowercase: true,
      trim: true,
      match: [
        /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
        "Please provide a valid email address",
      ],
    },
    phone: {
      type: String,
      trim: true,
      default: "",
      required: function () {
        return this.authProvider !== "google";
      },
    },
    password: {
      type: String,
      minlength: [6, "Password must be at least 6 characters long"],
      select: false, // Exclude password from query results by default
      required: function () {
        return this.authProvider !== "google";
      },
    },
    authProvider: {
      type: String,
      enum: ["local", "google"],
      default: "local",
    },
    googleId: {
      type: String,
      trim: true,
      default: undefined,
      sparse: true,
      unique: true,
    },
    role: {
      type: String,
      enum: ["user", "admin"],
      default: "user",
    },
    adminRole: {
      type: String,
      enum: ["superadmin", "manager", "chef", null],
      default: null,
    },
    restaurantName: {
      type: String,
      trim: true,
      default: "",
    },
    isActive: {
      type: Boolean,
      default: true,
    },
    bio: {
      type: String,
      trim: true,
      maxlength: [300, "Bio cannot exceed 300 characters"],
      default: "",
    },
    profileImage: {
      type: String,
      default: "",
    },
    avatar: {
      type: String,
      default: "pizza-maestro",
    },
    theme: {
      type: String,
      default: "sunset",
    },
    foodieTitle: {
      type: String,
      default: "Food Explorer",
    },
    vipCardNo: {
      type: String,
      default: () =>
        `CRV • ${Math.floor(1000 + Math.random() * 9000)} • 2026 • GOLD`,
    },
    dailyScratch: {
      claimedDate: { type: String, default: "" },
      code: { type: String, default: "" },
      discount: { type: String, default: "" },
      minimum: { type: String, default: "" },
      offerId: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Offer",
        default: null,
      },
      claimedAt: { type: Date, default: null },
    },
    tasteDna: {
      spice: { type: Number, min: 0, max: 100, default: 70 },
      cheese: { type: Number, min: 0, max: 100, default: 85 },
      crunch: { type: Number, min: 0, max: 100, default: 60 },
      midnight: { type: Number, min: 0, max: 100, default: 80 },
      health: { type: Number, min: 0, max: 100, default: 35 },
    },
    preferences: {
      vegOnly: { type: Boolean, default: false },
      halalOnly: { type: Boolean, default: false },
      spicyFood: { type: Boolean, default: true },
      orderNotifications: { type: Boolean, default: true },
      whatsappAlerts: { type: Boolean, default: true },
      promotionalEmails: { type: Boolean, default: false },
    },
    addresses: [addressSchema],
    favorites: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "MenuItem",
      },
    ],
    cart: [cartItemSchema],
    loyalty: {
      xp: { type: Number, default: 0 },
      levelTitle: { type: String, default: "Level 1 Foodie" },
      tierTitle: { type: String, default: "BRONZE TASTER" },
      totalOrders: { type: Number, default: 0 },
      totalSpent: { type: Number, default: 0 },
      totalSavings: { type: Number, default: 0 },
      unlockedBadges: { type: [String], default: [] },
    },
    lastLoginAt: {
      type: Date,
      default: null,
    },
    lastLoginMethod: {
      type: String,
      enum: ["email", "phone", "google", null],
      default: null,
    },
    lastLoginIp: {
      type: String,
      default: "",
    },
    loginCount: {
      type: Number,
      default: 0,
    },
    recentLogins: [recentLoginSchema],
    auditLogs: [auditLogEntrySchema],
  },
  {
    timestamps: true,
  }
);

userSchema.index({ email: 1, role: 1 }, { unique: true });
userSchema.index(
  { phone: 1, role: 1 },
  {
    unique: true,
    partialFilterExpression: { phone: { $type: "string", $gt: "" } },
  }
);

// Hash password before saving if it has been modified (Mongoose 8/9 async hook)
userSchema.pre("save", async function () {
  if (!this.isModified("password") || !this.password) {
    return;
  }

  const salt = await bcrypt.genSalt(10);
  this.password = await bcrypt.hash(this.password, salt);
});

// Compare candidate password with hashed password
userSchema.methods.matchPassword = async function (enteredPassword) {
  if (!this.password) {
    return false;
  }
  return await bcrypt.compare(enteredPassword, this.password);
};

const User = mongoose.model("User", userSchema);

export default User;
