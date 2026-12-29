/* =========================================================
   AUTH VALIDATION MIDDLEWARES
========================================================= */

export const validateRegister = (req, res, next) => {
  const { firstName, lastName, email, phone, password } = req.body;

  if (!firstName || !firstName.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "First name is required",
    });
  }

  if (!lastName || !lastName.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Last name is required",
    });
  }

  if (!email || !email.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Email address is required",
    });
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email.trim())) {
    return res.status(400).json({
      status: "fail",
      message: "Please provide a valid email address",
    });
  }

  if (!phone || !phone.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Phone number is required",
    });
  }

  const cleanedPhone = phone.replace(/\D/g, "").slice(-10);
  if (cleanedPhone.length !== 10) {
    return res.status(400).json({
      status: "fail",
      message: "Please enter a valid 10-digit phone number",
    });
  }

  if (!password || password.length < 6) {
    return res.status(400).json({
      status: "fail",
      message: "Password must be at least 6 characters long",
    });
  }

  next();
};

export const validateLogin = (req, res, next) => {
  const { identifier, password } = req.body;

  if (!identifier || !identifier.trim()) {
    return res.status(400).json({
      status: "fail",
      message: "Please provide an email or phone number",
    });
  }

  if (!password) {
    return res.status(400).json({
      status: "fail",
      message: "Password is required",
    });
  }

  next();
};

export const validateSendOtp = (req, res, next) => {
  const { phone } = req.body;
  const cleanedPhone = (phone || "").replace(/\D/g, "").slice(-10);

  if (cleanedPhone.length !== 10) {
    return res.status(400).json({
      status: "fail",
      message: "Please enter a valid 10-digit phone number",
    });
  }

  next();
};

export const validateVerifyOtp = (req, res, next) => {
  const { phone, otp } = req.body;
  const cleanedPhone = (phone || "").replace(/\D/g, "").slice(-10);

  if (cleanedPhone.length !== 10) {
    return res.status(400).json({
      status: "fail",
      message: "Please enter a valid 10-digit phone number",
    });
  }

  if (!otp || !String(otp).trim()) {
    return res.status(400).json({
      status: "fail",
      message: "OTP is required",
    });
  }

  next();
};

export const validateGoogleAuth = (req, res, next) => {
  const { idToken, accessToken } = req.body || {};

  if (
    (!idToken || typeof idToken !== "string" || !idToken.trim()) &&
    (!accessToken || typeof accessToken !== "string" || !accessToken.trim())
  ) {
    return res.status(400).json({
      status: "fail",
      message: "Google credential or access token is required",
    });
  }

  next();
};
