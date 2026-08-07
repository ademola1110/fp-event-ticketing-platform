import { createContext, useContext, useEffect, useState } from "react";
import { loginUser, registerUser } from "../services/authService";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
  const [user, setUser] = useState(
    JSON.parse(localStorage.getItem("user")) || null,
  );

  const [token, setToken] = useState(localStorage.getItem("token") || null);

  const [loading, setLoading] = useState(false);

  // Register
  const register = async (userData) => {
    setLoading(true);

    try {
      const data = await registerUser(userData);

      return data;
    } finally {
      setLoading(false);
    }
  };

  // Login
  const login = async (userData) => {
    setLoading(true);

    try {
      const data = await loginUser(userData);

      console.log("Saving token...");

      localStorage.setItem("token", data.token);
      localStorage.setItem("user", JSON.stringify(data.user));

      console.log("Immediately after save:");
      console.log(localStorage.getItem("token"));

      setToken(data.token);
      setUser(data.user);

      setTimeout(() => {
        console.log("After 5 seconds:");
        console.log(localStorage.getItem("token"));
      }, 5000);

      return data;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");

    setToken(null);
    setUser(null);
  };

  useEffect(() => {
    const savedUser = JSON.parse(localStorage.getItem("user"));

    const savedToken = localStorage.getItem("token");

    if (savedUser && savedToken) {
      setUser(savedUser);
      setToken(savedToken);
    }
  }, []);

  return (
    <AuthContext.Provider
      value={{
        user,
        token,
        loading,
        login,
        logout,
        register,
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  return useContext(AuthContext);
};
