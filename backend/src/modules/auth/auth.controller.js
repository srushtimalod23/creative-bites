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
    authProvider: user.authProvider || "local",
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

    // If account was created with Google and has no local password set
    if (!user.password && user.authProvider === "google") {
      return res.status(401).json({
        status: "fail",
        message: "This account uses Google Sign-In. Please click Continue with Google.",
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
   @desc    Get public auth configuration (Google OAuth Client ID)
   @route   GET /api/auth/config
   @access  Public
========================================================= */
export const getAuthConfig = (req, res) => {
  const googleClientId = (process.env.GOOGLE_CLIENT_ID || "").trim();
  return res.status(200).json({
    status: "success",
    googleEnabled: Boolean(googleClientId),
    googleClientId,
  });
};

// Helper: Verify a Google ID token or OAuth access token against Google's official endpoints
const verifyGoogleCredentials = async ({ idToken, accessToken, clientId }) => {
  const validIssuers = new Set([
    "https://accounts.google.com",
    "accounts.google.com",
  ]);

  if (idToken) {
    const response = await fetch(
      `https://oauth2.googleapis.com/tokeninfo?id_token=${encodeURIComponent(idToken)}`
    );
    if (!response.ok) {
      throw new Error("Invalid or expired Google ID token.");
    }
    const payload = await response.json();

    if (payload.aud !== clientId) {
      throw new Error("Google token audience mismatch.");
    }
    if (!validIssuers.has(payload.iss)) {
      throw new Error("Invalid Google token issuer.");
    }
    if (String(payload.email_verified) !== "true") {
      throw new Error("Your Google account email is not verified.");
    }
    if (payload.exp && Number(payload.exp) * 1000 < Date.now()) {
      throw new Error("Google token has expired.");
    }

    return {
      sub: payload.sub,
      email: payload.email,
      given_name: payload.given_name,
      family_name: payload.family_name,
      name: payload.name,
      picture: payload.picture,
    };
  }

  // Verify access token audience & expiry first
  const tokenInfoRes = await fetch(
    `https://oauth2.googleapis.com/tokeninfo?access_token=${encodeURIComponent(accessToken)}`
  );
  if (!tokenInfoRes.ok) {
    throw new Error("Invalid or expired Google access token.");
  }
  const tokenInfo = await tokenInfoRes.json();
  const tokenAudience = tokenInfo.aud || tokenInfo.azp;

  if (tokenAudience !== clientId) {
    throw new Error("Google token audience mismatch.");
  }
  if (!tokenInfo.expires_in || Number(tokenInfo.expires_in) <= 0) {
    throw new Error("Google access token has expired.");
  }

  // Fetch verified profile from Google UserInfo endpoint
  const userInfoRes = await fetch(
    "https://www.googleapis.com/oauth2/v3/userinfo",
    {
      headers: { Authorization: `Bearer ${accessToken}` },
    }
  );
  if (!userInfoRes.ok) {
    throw new Error("Unable to fetch Google account profile.");
  }
  const profile = await userInfoRes.json();

  if (!profile.email || profile.email_verified !== true) {
    throw new Error("Your Google account email is not verified.");
  }

  return profile;
};

/* =========================================================
   @desc    Sign in or register customer with Google OAuth
   @route   POST /api/auth/google
   @access  Public
========================================================= */
export const googleAuth = async (req, res, next) => {
  try {
    const clientId = (process.env.GOOGLE_CLIENT_ID || "").trim();
    if (!clientId) {
      return res.status(503).json({
        status: "fail",
        message:
          "Google Sign-In is not configured on the server yet. Please set GOOGLE_CLIENT_ID in backend/.env.",
      });
    }

    const { idToken, accessToken } = req.body;

    let profile;
    try {
      profile = await verifyGoogleCredentials({
        idToken: idToken?.trim(),
        accessToken: accessToken?.trim(),
        clientId,
      });
    } catch (verifyErr) {
      return res.status(401).json({
        status: "fail",
        message: verifyErr.message || "Google authentication failed.",
      });
    }

    const normalizedEmail = String(profile.email).trim().toLowerCase();
    const googleId = String(profile.sub || "").trim();

    if (!googleId || !normalizedEmail) {
      return res.status(401).json({
        status: "fail",
        message: "Incomplete Google profile received.",
      });
    }

    // Find existing customer account by googleId or email (never elevates to admin)
    let user = await User.findOne({
      role: "user",
      $or: [{ googleId }, { email: normalizedEmail }],
    });

    if (user && user.isActive === false) {
      return res.status(403).json({
        status: "fail",
        message: "Your account has been deactivated. Please contact support.",
      });
    }

    let isNewUser = false;

    if (!user) {
      isNewUser = true;
      const fallbackParts = String(profile.name || "").trim().split(/\s+/);
      const firstName =
        (profile.given_name || fallbackParts[0] || "Foodie").trim().slice(0, 50);
      const lastName =
        (profile.family_name || fallbackParts.slice(1).join(" ") || "")
          .trim()
          .slice(0, 50);

      user = new User({
        firstName,
        lastName,
        email: normalizedEmail,
        phone: "",
        role: "user",
        authProvider: "google",
        googleId,
        profileImage: profile.picture || "",
      });
    } else {
      if (!user.googleId) {
        user.googleId = googleId;
      }
      if (!user.profileImage && profile.picture) {
        user.profileImage = profile.picture;
      }
    }

    applyLoginTracking(user, req, "google", normalizedEmail);
    await user.save();

    const token = generateToken(user._id);

    return res.status(isNewUser ? 201 : 200).json({
      status: "success",
      message: isNewUser
        ? "Account created and logged in with Google"
        : "Logged in with Google successfully",
      token,
      user: sanitizeUser(user),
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
