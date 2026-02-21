import React, { createContext, useContext, useState, useCallback } from "react";
import { Department } from "../data/mockData";

export type UserRole = "admin" | "system_admin" | "user";

export interface User {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  department?: Department;
}

interface AuthContextType {
  user: User | null;
  isAuthenticated: boolean;
  login: (email: string, password: string) => Promise<void>;
  register: (name: string, email: string, password: string, role: UserRole, department?: Department) => Promise<void>;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

const ROLE_ROUTES: Record<UserRole, string> = {
  admin: "/admin",
  system_admin: "/system-admin",
  user: "/dashboard",
};

const MOCK_USERS: User[] = [
  { id: "1", name: "Admin User", email: "admin@workspace.com", role: "admin" },
  { id: "2", name: "System Admin", email: "sysadmin@workspace.com", role: "system_admin", department: "rooms" },
  { id: "3", name: "Regular User", email: "user@workspace.com", role: "user" },
];

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(() => {
    const stored = localStorage.getItem("workspace_user");
    return stored ? JSON.parse(stored) : null;
  });

  const login = useCallback(async (email: string, _password: string) => {
    const found = MOCK_USERS.find((u) => u.email === email);
    const loggedIn = found || {
      id: crypto.randomUUID(),
      name: email.split("@")[0],
      email,
      role: "user" as UserRole,
    };
    localStorage.setItem("workspace_user", JSON.stringify(loggedIn));
    setUser(loggedIn);
  }, []);

  const register = useCallback(async (name: string, email: string, _password: string, role: UserRole, department?: Department) => {
    const newUser: User = {
      id: crypto.randomUUID(),
      name,
      email,
      role,
      department,
    };
    localStorage.setItem("workspace_user", JSON.stringify(newUser));
    setUser(newUser);
  }, []);

  const logout = useCallback(() => {
    localStorage.removeItem("workspace_user");
    setUser(null);
  }, []);

  return (
    <AuthContext.Provider value={{ user, isAuthenticated: !!user, login, register, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be inside AuthProvider");
  return ctx;
};

export { ROLE_ROUTES };
