import jwt from "jsonwebtoken";
import User from "./auth.model.js";

// In-memory OTP store for phone OTP login
const otpStore = new Map();

// Helper: Generate JWT Token
export const generateToken = (userId) => {
  return jwt.sign(
    { id: userId },
    process.env.JWT_SECRET || "loyanox_super_secret_jwt_key_2026",
    {
      expiresIn: process.env.JWT_EXPIRES_IN || "7d",
    }
  );
};

// Helper: Format user response object
export const sanitizeUser = (user) => {
  return {
    id: user._id,
    firstName: user.firstName,
    lastName: user.lastName,
    email: user.email,
    phone: user.phone,
    role: user.role,
    adminRole: user.adminRole || null,
    restaurantName: user.restaurantName || "",
    isActive: user.isActive !== false,
    bio: user.bio,
    profileImage: user.profileImage || "",
    avatar: user.avatar,
    theme: user.theme,
    foodieTitle: user.foodieTitle,
    vipCardNo: user.vipCardNo,
    dailyScratch: user.dailyScratch,
    tasteDna: user.tasteDna,
    preferences: user.preferences,
    addresses: user.addresses,
    favorites: user.favorites,
    cart: user.cart || [],
    loyalty: user.loyalty || {
      xp: 0,
      levelTitle: "Level 1 Foodie",
      tierTitle: "BRONZE TASTER",
      totalOrders: 0,
      totalSpent: 0,
      totalSavings: 0,
      unlockedBadges: [],
    },
    lastLoginAt: user.lastLoginAt,
    lastLoginMethod: user.lastLoginMethod,
    lastLoginIp: user.lastLoginIp || "",
    loginCount: user.loginCount || 0,
    recentLogins: user.recentLogins || [],
    createdAt: user.createdAt,
  };
};

const applyLoginTracking = (user, req, method, identifier) => {
  const ipAddress = req.ip || req.socket?.remoteAddress || "";
  const now = new Date();
  user.lastLoginAt = now;
  user.lastLoginMethod = method;
  user.lastLoginIp = ipAddress;
  user.loginCount = (user.loginCount || 0) + 1;
  user.recentLogins = [
    { method, identifier, ipAddress, loggedInAt: now },
    ...(Array.isArray(user.recentLogins) ? user.recentLogins : []),
  ].slice(0, 10);
};

/* =========================================================
   @desc    Register a new user
   @route   POST /api/auth/register
   @access  Public
========================================================= */
export const register = async (req, res, next) => {
  try {
    const { firstName, lastName, email, phone, password, role } = req.body;

    const normalizedEmail = email.trim().toLowerCase();
    const cleanedPhone = phone.replace(/\D/g, "").slice(-10);

    // Check if email or phone already exists for customer accounts
    const existingEmail = await User.findOne({ email: normalizedEmail, role: "user" });
    if (existingEmail) {
      return res.status(409).json({
        status: "fail",
        message: "An account with this email already exists. Please log in.",
      });
    }

    // Check if phone already exists for customer accounts
    const existingPhone = await User.findOne({ phone: cleanedPhone, role: "user" });
    if (existingPhone) {
      return res.status(409).json({
        status: "fail",
        message: "An account with this phone number already exists. Please log in.",
      });
    }

    // Create user
    const user = await User.create({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: normalizedEmail,
      phone: cleanedPhone,
      password,
      role: role && ["user", "admin"].includes(role) ? role : "user",
    });

    const token = generateToken(user._id);

    return res.status(201).json({
      status: "success",
      message: "Account registered successfully",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Login user with email or phone
   @route   POST /api/auth/login
   @access  Public
========================================================= */
export const login = async (req, res, next) => {
  try {
    const { identifier, password } = req.body;
    const trimmedIdentifier = identifier.trim();

    // Determine query type (email or phone)
    const isEmail = trimmedIdentifier.includes("@");
    const loginType = isEmail ? "email" : "phone";
    const normalizedIdentifier = isEmail
      ? trimmedIdentifier.toLowerCase()
      : trimmedIdentifier.replace(/\D/g, "").slice(-10);

    const query = isEmail
      ? { email: normalizedIdentifier, role: "user" }
      : { phone: normalizedIdentifier, role: "user" };

    // Find user including password field
    const user = await User.findOne(query).select("+password");

    if (!user) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid credentials. User not found.",
      });
    }

    // Validate password
    const isMatch = await user.matchPassword(password);
    if (!isMatch) {
      return res.status(401).json({
        status: "fail",
        message: "Invalid credentials. Incorrect password.",
      });
    }

    applyLoginTracking(user, req, loginType, normalizedIdentifier);
    await user.save();

    const token = generateToken(user._id);

    return res.status(200).json({
      status: "success",
      message: "Logged in successfully",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Send login OTP to registered phone number
   @route   POST /api/auth/send-otp
   @access  Public
========================================================= */
export const sendOtp = async (req, res, next) => {
  try {
    const { phone } = req.body;
    const cleanedPhone = phone.replace(/\D/g, "").slice(-10);

    const user = await User.findOne({ phone: cleanedPhone, role: "user" });
    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "No account found with this phone number. Please create an account first.",
      });
    }

    const otp = String(Math.floor(100000 + Math.random() * 900000));
    otpStore.set(cleanedPhone, {
      otp,
      expiresAt: Date.now() + 5 * 60 * 1000, // 5 minutes
    });

    if (process.env.NODE_ENV !== "production") {
      console.log(`[Auth OTP] Phone ${cleanedPhone}: ${otp}`);
    }

    return res.status(200).json({
      status: "success",
      message: "OTP sent to your registered phone number.",
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Verify phone OTP & login user
   @route   POST /api/auth/verify-otp
   @access  Public
========================================================= */
export const verifyOtp = async (req, res, next) => {
  try {
    const { phone, otp } = req.body;
    const cleanedPhone = phone.replace(/\D/g, "").slice(-10);

    const record = otpStore.get(cleanedPhone);
    if (!record) {
      return res.status(400).json({
        status: "fail",
        message: "Please request an OTP first.",
      });
    }

    if (Date.now() > record.expiresAt) {
      otpStore.delete(cleanedPhone);
      return res.status(400).json({
        status: "fail",
        message: "OTP has expired. Please request a new one.",
      });
    }

    const user = await User.findOne({ phone: cleanedPhone, role: "user" });
    if (!user) {
      return res.status(404).json({
        status: "fail",
        message: "No account found with this phone number.",
      });
    }

    if (String(otp).trim() !== record.otp) {
      return res.status(401).json({
        status: "fail",
        message: "Incorrect OTP. Please try again.",
      });
    }

    otpStore.delete(cleanedPhone);

    applyLoginTracking(user, req, "phone", cleanedPhone);
    await user.save();

    const token = generateToken(user._id);

    return res.status(200).json({
      status: "success",
      message: "Logged in successfully",
      token,
      user: sanitizeUser(user),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Get current authenticated user profile
   @route   GET /api/auth/me
   @access  Private (Requires JWT)
========================================================= */
export const getMe = async (req, res, next) => {
  try {
    return res.status(200).json({
      status: "success",
      user: sanitizeUser(req.user),
    });
  } catch (error) {
    next(error);
  }
};

/* =========================================================
   @desc    Logout user
   @route   POST /api/auth/logout
   @access  Public
========================================================= */
export const logout = (req, res) => {
  return res.status(200).json({
    status: "success",
    message: "Logged out successfully",
  });
};
