import { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [auth, setAuth] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("auth"));
    } catch {
      return null;
    }
  });

  const signIn = (data) => {
    localStorage.setItem("auth", JSON.stringify(data));
    setAuth(data);
  };

  const signOut = () => {
    localStorage.removeItem("auth");
    setAuth(null);
  };

  const value = {
    token: auth ? auth.token : null,
    user: auth ? auth.user : null,
    isAdmin: auth && auth.user ? auth.user.role === "admin" : false,
    signIn,
    signOut,
  };

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export const useAuth = () => useContext(AuthContext);