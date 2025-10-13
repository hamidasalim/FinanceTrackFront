import { createContext, useContext, useState } from "react";
import api from "../api/axios"; // optional: use axios with token if you have it

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(JSON.parse(localStorage.getItem("user")) || null);

  const login = async ({ username, password }) => {
    try {
      const res = await fetch("https://close-nisse-hamidasalim-1d1b54ce.koyeb.app/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ username, password }),
      });

      if (!res.ok) throw new Error("Login failed");

      const data = await res.json();

      // Save JWT token in localStorage
      localStorage.setItem("token", data.token);

      // Keep existing behavior
      setUser(data.user);
    } catch (err) {
      console.error(err);
      throw err; // propagate error to Login.jsx
    }
  };

  const register = async (userData) => {
    await fetch("https://close-nisse-hamidasalim-1d1b54ce.koyeb.app/api/auth/register", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(userData),
    });
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  // --- NEW: Fetch current user from backend ---
  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch("https://close-nisse-hamidasalim-1d1b54ce.koyeb.app/api/users/me", {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${token}`,
        },
      });

      if (!res.ok) throw new Error("Failed to fetch current user");

      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error(err);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider value={{ user, login, register, logout, fetchCurrentUser }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
