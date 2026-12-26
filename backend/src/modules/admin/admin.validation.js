/* =========================================================
   ADMIN VALIDATION MIDDLEWARES
========================================================= */

export const validateAdminRegister = (req, res, next) => {
  const { firstName, email, phone, password, role } = req.body;

  if (!firstName || !String(firstName).trim()) {
    return res.status(400).json({ status: "fail", message: "First name is required" });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(String(email).trim())) {
    return res.status(400).json({ status: "fail", message: "Please provide a valid email address" });
  }

  const cleanedPhone = String(phone || "").replace(/\D/g, "").slice(-10);
  if (cleanedPhone.length !== 10) {
    return res.status(400).json({ status: "fail", message: "Please enter a valid 10-digit phone number" });
  }

  if (!password || String(password).length < 6) {
    return res.status(400).json({ status: "fail", message: "Password must be at least 6 characters long" });
  }

  if (role !== undefined && !["superadmin", "manager", "chef"].includes(role)) {
    return res.status(400).json({
      status: "fail",
      message: "Invalid admin role. Allowed: superadmin, manager, chef",
    });
  }

  next();
};

export const validateAdminLogin = (req, res, next) => {
  const { identifier, password } = req.body;

  if (!identifier || !String(identifier).trim()) {
    return res.status(400).json({ status: "fail", message: "Email or phone number is required" });
  }

  if (!password) {
    return res.status(400).json({ status: "fail", message: "Password is required" });
  }

  next();
};
