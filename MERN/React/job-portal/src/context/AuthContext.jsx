import { createContext, useContext, useState } from "react";

const AuthContext = createContext();

export function AuthProvider({ children }) {
  // Check if a user was previously stored in localStorage
  const [user, setUser] = useState(() => {
    const storedUser = localStorage.getItem("jobPortalUser");

    return storedUser ? JSON.parse(storedUser) : null;
  });

  // Login function
  const login = (email, password) => {
    // Frontend demo authentication
    if (!email || !password) {
      throw new Error("Email and password are required.");
    }

    const loggedInUser = {
      id: 1,
      name: email.split("@")[0],
      email: email,
      role: "candidate"
    };

    setUser(loggedInUser);

    // Persist login
    localStorage.setItem(
      "jobPortalUser",
      JSON.stringify(loggedInUser)
    );
  };

  // Logout function
  const logout = () => {
    setUser(null);
    localStorage.removeItem("jobPortalUser");
  };

  const value = {
    user,
    login,
    logout,
    isAuthenticated: Boolean(user)
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
}

// Custom hook for accessing authentication
export function useAuth() {
  return useContext(AuthContext);
}