import { useEffect, useState } from "react";

const readCurrentUser = () => {
  const savedUser = localStorage.getItem("cravebite_user");
  if (!savedUser) return null;
  try {
    return JSON.parse(savedUser);
  } catch {
    localStorage.removeItem("cravebite_user");
    localStorage.removeItem("cravebite_token");
    return null;
  }
};

export function useNavbarUser() {
  const [currentUser, setCurrentUser] = useState(readCurrentUser);

  useEffect(() => {
    const handleStorageChange = () => {
      setCurrentUser(readCurrentUser());
    };

    window.addEventListener("storage", handleStorageChange);
    window.addEventListener("cravebite_user_updated", handleStorageChange);
    return () => {
      window.removeEventListener("storage", handleStorageChange);
      window.removeEventListener("cravebite_user_updated", handleStorageChange);
    };
  }, []);

  const logout = (navigate) => {
    const hasSavedLogin = Boolean(
      localStorage.getItem("cravebite_remember") === "true" ||
        localStorage.getItem("cravebite_saved_login")
    );

    localStorage.removeItem("cravebite_user");
    localStorage.removeItem("cravebite_token");
    if (!hasSavedLogin) {
      localStorage.removeItem("cravebite_remember");
      localStorage.removeItem("cravebite_saved_login");
    }
    window.dispatchEvent(new Event("cravebite_user_updated"));
    setCurrentUser(null);

    if (hasSavedLogin) {
      navigate?.("/login");
    } else {
      navigate?.("/");
    }
  };

  const getUserName = () => {
    if (!currentUser) return "Account";
    const fullName = `${currentUser.firstName || ""} ${
      currentUser.lastName || ""
    }`.trim();
    return fullName || "Account";
  };

  const getUserInitial = () => {
    if (!currentUser?.firstName) return "U";
    return currentUser.firstName.charAt(0).toUpperCase();
  };

  return {
    currentUser,
    setCurrentUser,
    logout,
    getUserName,
    getUserInitial,
  };
}
