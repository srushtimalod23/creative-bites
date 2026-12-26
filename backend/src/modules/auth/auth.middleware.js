import jwt from "jsonwebtoken";
import User from "./auth.model.js";

/* =========================================================
   PROTECT ROUTE (VERIFY JWT TOKEN FOR USER OR ADMIN IN USERS COLLECTION)
========================================================= */

export const protect = async (req, res, next) => {
  let token;

  if (
    req.headers.authorization &&
    req.headers.authorization.startsWith("Bearer")
  ) {
    token = req.headers.authorization.split(" ")[1];
  } else if (req.query?.token) {
    token = String(req.query.token);
  }

  if (!token) {
    return res.status(401).json({
      status: "fail",
      message: "Not authorized. Please log in to access this resource.",
    });
  }

  try {
    const decoded = jwt.verify(
      token,
      process.env.JWT_SECRET || "loyanox_super_secret_jwt_key_2026"
    );

    const account = await User.findById(decoded.id).select("-password");

    if (!account || account.isActive === false) {
      return res.status(401).json({
        status: "fail",
        message: "The account belonging to this token is no longer active.",
      });
    }

    if (decoded.scope === "admin" && account.role !== "admin") {
      return res.status(403).json({
        status: "fail",
        message: "You do not have admin permissions.",
      });
    }

    if (account.role === "admin") {
      req.admin = account;
    }

    req.user = account;
    next();
  } catch {
    return res.status(401).json({
      status: "fail",
      message: "Invalid or expired authentication token. Please log in again.",
    });
  }
};

export const optionalProtect = async (req, res, next) => {
  try {
    let token;
    if (
      req.headers.authorization &&
      req.headers.authorization.startsWith("Bearer")
    ) {
      token = req.headers.authorization.split(" ")[1];
    }
    if (token) {
      const decoded = jwt.verify(
        token,
        process.env.JWT_SECRET || "loyanox_super_secret_jwt_key_2026"
      );
      if (decoded?.id && decoded.scope !== "admin") {
        const currentUser = await User.findById(decoded.id).select("-password");
        if (currentUser && currentUser.isActive !== false) {
          req.user = currentUser;
        }
      }
    }
  } catch {
    // Ignore invalid optional token for public routes
  }
  next();
};

/* =========================================================
   ROLE-BASED AUTHORIZATION
========================================================= */

export const authorize = (...roles) => {
  return (req, res, next) => {
    if (!req.user || !roles.includes(req.user.role)) {
      return res.status(403).json({
        status: "fail",
        message: "You do not have permission to perform this action.",
      });
    }
    next();
  };
};
