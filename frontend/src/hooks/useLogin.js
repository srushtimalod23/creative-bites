import { useState } from "react";
import { apiRequest } from "@/lib/api";

/* =========================================================
   DETECT EMAIL OR PHONE
========================================================= */

const detectLoginType = (value) => {
  const trimmedValue = value?.trim() || "";

  if (!trimmedValue) {
    return "unknown";
  }

  if (trimmedValue.includes("@")) {
    return "email";
  }

  const numbersOnly = trimmedValue.replace(/\D/g, "");

  if (numbersOnly.length > 0) {
    return "phone";
  }

  return "unknown";
};

/* =========================================================
   RESTORE SAVED LOGIN INITIAL STATE
========================================================= */

const getInitialLoginState = () => {
  try {
    const savedLoginStr = localStorage.getItem("cravebite_saved_login");

    if (savedLoginStr) {
      const saved = JSON.parse(savedLoginStr);
      if (saved?.identifier) {
        return {
          identifier: saved.identifier,
          rememberMe: true,
          loginType: detectLoginType(saved.identifier),
        };
      }
    }
  } catch {
    // ignore
  }

  return {
    identifier: "",
    rememberMe: false,
    loginType: "unknown",
  };
};

export function useLogin({ onBack, onSuccess }) {
  const [initialSaved] = useState(getInitialLoginState);

  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(initialSaved.rememberMe);

  const [identifier, setIdentifier] = useState(initialSaved.identifier);
  const [password, setPassword] = useState("");

  const [otp, setOtp] = useState("");
  const [otpSent, setOtpSent] = useState(false);

  const [loginType, setLoginType] = useState(initialSaved.loginType);

  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  /* =========================================================
     HANDLE IDENTIFIER CHANGE
  ========================================================= */

  const handleIdentifierChange = (event) => {
    const value = event.target.value;

    setIdentifier(value);
    setError("");
    setMessage("");
    setOtp("");
    setOtpSent(false);
    setLoginType(detectLoginType(value));
  };

  /* =========================================================
     COMPLETE LOGIN
  ========================================================= */

  const completeLogin = (account, token) => {
    if (token) {
      localStorage.setItem("cravebite_token", token);
    }

    localStorage.setItem(
      "cravebite_user",
      JSON.stringify({
        id: account.id,
        firstName: account.firstName,
        lastName: account.lastName,
        email: account.email,
        phone: account.phone || "",
        role: account.role || "user",
        bio: account.bio || "",
        profileImage: account.profileImage || "",
        avatar: account.avatar || "pizza-maestro",
        theme: account.theme || "sunset",
        foodieTitle: account.foodieTitle || "Food Explorer",
        vipCardNo: account.vipCardNo || "",
        tasteDna: account.tasteDna,
        preferences: account.preferences,
        loyalty: account.loyalty,
        dailyScratch: account.dailyScratch,
      })
    );

    if (rememberMe) {
      localStorage.setItem("cravebite_remember", "true");
      localStorage.setItem(
        "cravebite_saved_login",
        JSON.stringify({
          identifier:
            identifier.trim() || account.email || account.phone || "",
          firstName: account.firstName,
          lastName: account.lastName,
          email: account.email,
          phone: account.phone,
        })
      );
    } else {
      localStorage.removeItem("cravebite_remember");
      localStorage.removeItem("cravebite_saved_login");
    }

    window.dispatchEvent(new Event("cravebite_user_updated"));

    if (onSuccess) {
      onSuccess();
    } else if (onBack) {
      onBack();
    }
  };

  /* =========================================================
     EMAIL LOGIN
  ========================================================= */

  const handleEmailLogin = async () => {
    if (!password) {
      setError("Please enter your password.");
      return;
    }

    setLoading(true);
    try {
      const data = await apiRequest("/auth/login", {
        method: "POST",
        body: JSON.stringify({
          identifier: identifier.trim().toLowerCase(),
          password,
          rememberMe,
        }),
      });
      completeLogin(data.user, data.token);
    } catch (err) {
      setError(err.message || "Invalid email or password.");
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     SEND OTP
  ========================================================= */

  const handleSendOtp = async () => {
    setError("");
    setMessage("");

    const cleanedPhone = identifier.replace(/\D/g, "").slice(-10);

    if (cleanedPhone.length !== 10) {
      setError("Please enter a valid 10-digit phone number.");
      return;
    }

    setLoading(true);
    try {
      const data = await apiRequest("/auth/send-otp", {
        method: "POST",
        body: JSON.stringify({ phone: cleanedPhone }),
      });

      setOtp("");
      setOtpSent(true);
      setMessage(data.message || "OTP sent to your registered phone number.");
    } catch (err) {
      setError(err.message || "Unable to send OTP.");
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     VERIFY OTP
  ========================================================= */

  const handleVerifyOtp = async () => {
    setError("");
    setMessage("");

    if (!otpSent) {
      setError("Please request an OTP first.");
      return;
    }

    if (!otp.trim()) {
      setError("Please enter the OTP.");
      return;
    }

    const cleanedPhone = identifier.replace(/\D/g, "").slice(-10);

    setLoading(true);
    try {
      const data = await apiRequest("/auth/verify-otp", {
        method: "POST",
        body: JSON.stringify({
          phone: cleanedPhone,
          otp: otp.trim(),
          rememberMe,
        }),
      });
      completeLogin(data.user, data.token);
    } catch (err) {
      setError(err.message || "Incorrect OTP. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  /* =========================================================
     FORM SUBMIT
  ========================================================= */

  const handleSubmit = (event) => {
    event.preventDefault();
    if (loading) return;

    setError("");
    setMessage("");

    const detectedType = detectLoginType(identifier);

    if (detectedType === "unknown") {
      setError("Please enter your email address or phone number.");
      return;
    }

    if (detectedType === "email") {
      handleEmailLogin();
      return;
    }

    if (!otpSent) {
      handleSendOtp();
      return;
    }

    handleVerifyOtp();
  };

  /* =========================================================
     CHANGE PHONE NUMBER
  ========================================================= */

  const handleChangeNumber = () => {
    setOtp("");
    setOtpSent(false);
    setError("");
    setMessage("");
  };

  return {
    showPassword,
    setShowPassword,
    rememberMe,
    setRememberMe,
    identifier,
    password,
    setPassword,
    otp,
    setOtp,
    otpSent,
    loginType,
    error,
    message,
    loading,
    handleIdentifierChange,
    handleSubmit,
    handleChangeNumber,
  };
}
