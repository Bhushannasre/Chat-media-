import React, { createContext, useState } from "react";

export const AuthContext = createContext();

export function AuthProvider({ children }) {
  const [user, setUser] = useState({
    id: "u1",
    username: "bhushan",
    name: "Bhushan Nasre",
    bio: "Frontend dev",
    avatar: "/src/assets/user.png",
  });

  function logout() {
    setUser(null);
  }

  return <AuthContext.Provider value={{ user, setUser, logout }}>{children}</AuthContext.Provider>;
}
