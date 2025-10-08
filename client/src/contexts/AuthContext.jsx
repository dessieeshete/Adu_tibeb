import React, { useState, useEffect } from "react";
import axios from "axios";
import { AuthContext as _AuthContext } from "./ContextObjects";

// Re-export the context so other components can import it from this file
export const AuthContext = _AuthContext;

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(localStorage.getItem("token"));
  const [loading, setLoading] = useState(true);

  // Function to set authentication headers for Axios
  const setAuthToken = (newToken) => {
    if (newToken) {
      axios.defaults.headers.common["Authorization"] = `Bearer ${newToken}`;
      localStorage.setItem("token", newToken);
    } else {
      delete axios.defaults.headers.common["Authorization"];
      localStorage.removeItem("token");
    }
    setToken(newToken);
  };

  useEffect(() => {
    if (token) {
      // For now assume token => user; in production verify server-side
      setUser({ id: "123", email: "user@example.com", role: "user" });
      setAuthToken(token);
    }
    setLoading(false);
  }, [token]);

  const login = async (email, password) => {
    try {
      const res = await axios.post("/api/auth/login", { email, password });
      setAuthToken(res.data.token);
      setUser({ id: "123", email, role: "user" });
      return true;
    } catch (err) {
      console.error("Login failed:", err);
      setAuthToken(null);
      setUser(null);
      const msg = err.response?.data?.message || err.message || "Login failed";
      alert(msg);
      return false;
    }
  };

  const register = async (username, email, password) => {
    try {
      const res = await axios.post("/api/auth/register", {
        username,
        email,
        password,
      });
      setAuthToken(res.data.token);
      setUser({ id: "123", email, role: "user" });
      return true;
    } catch (err) {
      console.error("Registration failed:", err);
      setAuthToken(null);
      setUser(null);
      const msg =
        err.response?.data?.message || err.message || "Registration failed";
      alert(msg);
      return false;
    }
  };

  const logout = () => {
    setAuthToken(null);
    setUser(null);
    localStorage.removeItem("userRole");
  };

  const isAdmin = user && user.role === "admin";

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        register,
        logout,
        setAuthToken,
        isAdmin,
      }}
    >
      {!loading && children}
    </AuthContext.Provider>
  );
};
