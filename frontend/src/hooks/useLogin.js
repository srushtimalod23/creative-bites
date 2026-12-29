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

const GOOGLE_GSI_SRC = "https://accounts.google.com/gsi/client";

const loadGoogleScript = () => {
  return new Promise((resolve, reject) => {
    if (window.google?.accounts?.oauth2) {
      resolve(window.google);
      return;
    }

    let settled = false;
    const finishOk = () => {
      if (settled) return;
      settled = true;
      resolve(window.google);
    };
    const finishErr = (msg) => {
      if (settled) return;
      settled = true;
      reject(new Error(msg));
    };

    let script = document.querySelector(`script[src="${GOOGLE_GSI_SRC}"]`);
    if (!script) {
      script = document.createElement("script");
      script.src = GOOGLE_GSI_SRC;
      script.async = true;
      script.defer = true;
      document.head.appendChild(script);
    }

    const timeout = setTimeout(() => {
      finishErr("Google Sign-In failed to load. Please check your internet connection.");
    }, 8000);

    const poll = setInterval(() => {
      if (window.google?.accounts?.oauth2) {
        clearInterval(poll);
        clearTimeout(timeout);
        finishOk();
      }
    }, 100);

    script.addEventListener("error", () => {
      clearInterval(poll);
      clearTimeout(timeout);
      finishErr("Unable to load Google Sign-In script. Please try again.");
    });
  });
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
  const [googleLoading, setGoogleLoading] = useState(false);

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
     GOOGLE OAUTH LOGIN
  ========================================================= */

  const resolveGoogleClientId = async () => {
    const envClientId = (import.meta.env.VITE_GOOGLE_CLIENT_ID || "").trim();
    if (envClientId) {
      return envClientId;
    }
    const config = await apiRequest("/auth/config");
    return (config?.googleClientId || "").trim();
  };

  const handleGoogleLogin = async () => {
    if (loading || googleLoading) return;

    setError("");
    setMessage("");
    setGoogleLoading(true);

    try {
      const clientId = await resolveGoogleClientId();
      if (!clientId) {
        setError(
          "Google Sign-In is not configured yet. Please add GOOGLE_CLIENT_ID in backend/.env."
        );
        setGoogleLoading(false);
        return;
      }

      const google = await loadGoogleScript();

      const tokenClient = google.accounts.oauth2.initTokenClient({
        client_id: clientId,
        scope: "openid email profile",
        prompt: "select_account",
        callback: async (tokenResponse) => {
          if (tokenResponse?.error) {
            setGoogleLoading(false);
            if (tokenResponse.error !== "access_denied") {
              setError(
                tokenResponse.error_description ||
                  "Google sign-in failed. Please try again."
              );
            }
            return;
          }

          if (!tokenResponse?.access_token) {
            setGoogleLoading(false);
            setError("No Google access token received. Please try again.");
            return;
          }

          try {
            const data = await apiRequest("/auth/google", {
              method: "POST",
              body: JSON.stringify({
                accessToken: tokenResponse.access_token,
              }),
            });
            completeLogin(data.user, data.token);
          } catch (err) {
            setError(err.message || "Google sign-in failed. Please try again.");
          } finally {
            setGoogleLoading(false);
          }
        },
        error_callback: (err) => {
          setGoogleLoading(false);
          if (err?.type === "popup_closed") {
            return;
          }
          if (err?.type === "popup_failed_to_open") {
            setError(
              "Popup was blocked by your browser. Please allow popups and try again."
            );
            return;
          }
          setError("Unable to open Google sign-in. Please try again.");
        },
      });

      tokenClient.requestAccessToken();
    } catch (err) {
      setError(err.message || "Unable to start Google sign-in.");
      setGoogleLoading(false);
    }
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
    googleLoading,
    handleIdentifierChange,
    handleSubmit,
    handleGoogleLogin,
    handleChangeNumber,
  };
}
