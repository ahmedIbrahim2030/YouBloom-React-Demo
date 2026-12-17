import { createContext, useContext, useEffect, useState } from "react";

const AUTH_STORAGE_KEY = "youbloom_auth_phone";

const AuthContext = createContext(null);

function getInitialPhone() {
  try {
    return window.localStorage.getItem(AUTH_STORAGE_KEY) || "";
  } catch {
    return "";
  }
}

export function AuthProvider({ children }) {
  const [phone, setPhone] = useState(getInitialPhone);

  useEffect(() => {
    try {
      if (phone) {
        window.localStorage.setItem(AUTH_STORAGE_KEY, phone);
      } else {
        window.localStorage.removeItem(AUTH_STORAGE_KEY);
      }
    } catch {
      // تجاهل أخطاء التخزين إذا كان localStorage غير متاح في بيئة معينة
    }
  }, [phone]);

  const login = (phoneNumber) => {
    setPhone(phoneNumber.trim());
  };

  const logout = () => {
    setPhone("");
  };

  const value = {
    phone,
    isAuthenticated: Boolean(phone),
    login,
    logout,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used inside an AuthProvider");
  }
  return context;
}
