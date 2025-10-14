import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null
  );

  // --- LOGIN ---
  const login = async ({ username, password }) => {
    const res = await fetch(
      "https://close-nisse-hamidasalim-1d1b54ce.koyeb.app/api/auth/login",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      }

      /*     const res = await fetch(
     "http://localhost:8080/api/auth/login",
     {
       method: "POST",
       headers: { "Content-Type": "application/json" },
       body: JSON.stringify({ username, password }),
     } 
  */


    );

    // Safely parse JSON only if there is content
    let data = {};
    try {
      const text = await res.text();
      if (text) data = JSON.parse(text);
    } catch (err) {
      console.error("Failed to parse JSON:", err);
    }

    if (!res.ok) {
      throw new Error(data.error || "Login failed"); // backend message or fallback
    }

    // Success → save token and user
    localStorage.setItem("token", data.token);
    setUser(data.user);
  };


  // --- REGISTER ---
  const register = async ({ username, password, role }) => {
    const res = await fetch(
      "https://close-nisse-hamidasalim-1d1b54ce.koyeb.app/api/auth/register",
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password, role }),
      }
    );
    /*     const res = await fetch(
          "http://localhost:8080/api/auth/register",
          {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password, role }),
          }
        );
     */

    const data = await res.json();


    if (!res.ok) {
      throw new Error(data.error || "Registration failed");
    }

    return data;
  };

  const logout = () => {
    localStorage.clear();
    setUser(null);
  };

  // --- Fetch current user ---
  const fetchCurrentUser = async () => {
    try {
      const token = localStorage.getItem("token");
      if (!token) return;

      const res = await fetch(
        "https://close-nisse-hamidasalim-1d1b54ce.koyeb.app/api/users/me",
        {
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
        }
      );

      if (!res.ok) throw new Error("Failed to fetch current user");

      const data = await res.json();
      setUser(data);
    } catch (err) {
      console.error(err);
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{ user, login, register, logout, fetchCurrentUser }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => useContext(AuthContext);
