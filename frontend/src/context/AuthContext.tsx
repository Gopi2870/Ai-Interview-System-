import React, { createContext, useState, useEffect, useContext } from "react";

interface UserInfo {
  username: string;
  email: string;
  is_admin: boolean;
}

interface AuthContextType {
  user: UserInfo | null;
  token: string | null;
  loading: boolean;
  login: (token: string, username: string, email: string, is_admin: boolean) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [token, setToken] = useState<string | null>(() => localStorage.getItem("token"));
  const [user, setUser] = useState<UserInfo | null>(() => {
    const savedUsername = localStorage.getItem("username");
    const savedEmail = localStorage.getItem("email");
    const savedIsAdmin = localStorage.getItem("is_admin") === "true";
    if (savedUsername && savedEmail) {
      return { username: savedUsername, email: savedEmail, is_admin: savedIsAdmin };
    }
    return null;
  });
  const [loading, setLoading] = useState<boolean>(false);

  const login = (jwtToken: string, username: string, email: string, is_admin: boolean) => {
    localStorage.setItem("token", jwtToken);
    localStorage.setItem("username", username);
    localStorage.setItem("email", email);
    localStorage.setItem("is_admin", String(is_admin));
    
    setToken(jwtToken);
    setUser({ username, email, is_admin });
  };

  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("username");
    localStorage.removeItem("email");
    localStorage.removeItem("is_admin");
    
    setToken(null);
    setUser(null);
  };

  return (
    <AuthContext.Provider value={{ user, token, loading, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

// eslint-disable-next-line react-refresh/only-export-components
export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error("useAuth must be used within an AuthProvider");
  }
  return context;
};
