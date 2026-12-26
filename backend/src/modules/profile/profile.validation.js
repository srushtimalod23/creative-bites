/* =========================================================
   PROFILE VALIDATION MIDDLEWARES
========================================================= */

export const validateUpdateProfile = (req, res, next) => {
  const { firstName, email, phone } = req.body;

  if (firstName !== undefined && !String(firstName).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "First name cannot be empty",
    });
  }

  if (email !== undefined) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(String(email).trim())) {
      return res.status(400).json({
        status: "fail",
        message: "Please provide a valid email address",
      });
    }
  }

  if (phone !== undefined && String(phone).trim()) {
    const cleanedPhone = String(phone).replace(/\D/g, "").slice(-10);
    if (cleanedPhone.length !== 10) {
      return res.status(400).json({
        status: "fail",
        message: "Please enter a valid 10-digit phone number",
      });
    }
  }

  next();
};

export const validateChangePassword = (req, res, next) => {
  const { currentPassword, newPassword, confirmPassword } = req.body;

  if (!currentPassword) {
    return res.status(400).json({
      status: "fail",
      message: "Please enter your current password",
    });
  }

  if (!newPassword || newPassword.length < 6) {
    return res.status(400).json({
      status: "fail",
      message: "New password must be at least 6 characters long",
    });
  }

  if (confirmPassword !== undefined && newPassword !== confirmPassword) {
    return res.status(400).json({
      status: "fail",
      message: "New passwords do not match",
    });
  }

  next();
};

export const validateAddress = (req, res, next) => {
  const { name, phone, address, city, state, pincode } = req.body;

  if (!name || !String(name).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Recipient name is required",
    });
  }

  if (!phone || !String(phone).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Contact phone number is required",
    });
  }

  if (!address || !String(address).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Street address is required",
    });
  }

  if (!city || !String(city).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "City is required",
    });
  }

  if (!state || !String(state).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "State is required",
    });
  }

  if (!pincode || !String(pincode).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Pincode is required",
    });
  }

  next();
};
