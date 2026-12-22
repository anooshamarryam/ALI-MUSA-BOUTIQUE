import { createContext, useContext, useState, useEffect } from "react";

import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check existing login when website opens
  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem("token");

      if (!token) {
        setUser(null);
        setLoading(false);
        return;
      }

      try {
        const response = await api.get("/users/profile");

        setUser(response.data.user || response.data);
      } catch (error) {
        console.error(
          "User authentication error:",
          error.response?.data || error.message,
        );

        localStorage.removeItem("token");
        setUser(null);
      } finally {
        setLoading(false);
      }
    };

    checkUser();
  }, []);

  // Login function
  const login = async (email, password) => {
    try {
      const response = await api.post("/auth/login", {
        email,
        password,
      });

      // Check login response
      console.log("LOGIN RESPONSE:", response.data);

      const token = response.data.token;

      if (!token) {
        throw new Error("Login response does not contain a token.");
      }

      // Save token
      localStorage.setItem("token", token);

      // Save user
      setUser(response.data.user || null);

      return response.data;
    } catch (error) {
      console.error("Login error:", error.response?.data || error.message);

      throw error;
    }
  };

  // Update profile
  const updateProfile = async (profileData) => {
    try {
      const response = await api.put("/users/profile", profileData);

      const updatedUser = response.data.user || response.data;

      setUser(updatedUser);

      return updatedUser;
    } catch (error) {
      console.error(
        "Profile update error:",
        error.response?.data || error.message,
      );

      throw error;
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        loading,
        login,
        logout,
        updateProfile,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

// Custom Auth Hook
export const useAuth = () => {
  return useContext(AuthContext);
};
