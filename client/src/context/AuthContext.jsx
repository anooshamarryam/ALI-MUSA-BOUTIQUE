import { createContext, useContext, useState, useEffect } from "react";

import api from "../services/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check if user is already logged in
  useEffect(() => {
    const checkUser = async () => {
      const token = localStorage.getItem("token");

      if (token) {
        try {
          const response = await api.get("/users/profile");

          setUser(response.data.user || response.data);
        } catch (error) {
          localStorage.removeItem("token");
          setUser(null);
        }
      }

      setLoading(false);
    };

    checkUser();
  }, []);

  // Login function
  const login = async (email, password) => {
    const response = await api.post("/auth/login", {
      email,
      password,
    });

    localStorage.setItem("token", response.data.token);
    setUser(response.data.user);

    return response.data;
  };

  // Update Profile function
  const updateProfile = async (profileData) => {
    const response = await api.put("/users/profile", profileData);

    const updatedUser = response.data.user || response.data;

    setUser(updatedUser);

    return updatedUser;
  };

  // Logout function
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

export const useAuth = () => useContext(AuthContext);
