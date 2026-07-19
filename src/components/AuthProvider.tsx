"use client";

import React, { createContext, useContext, useState, useEffect, useCallback } from "react";
import { User } from "@/lib/types";
import { api } from "@/lib/api-client";

interface AuthContextType {
  user: User | null;
  token: string | null;
  loading: boolean;
  login: (email: string, password: string) => Promise<string | null>;
  register: (name: string, email: string, password: string, role?: string) => Promise<string | null>;
  logout: () => void;
  isAdmin: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);
  const [loading, setLoading] = useState(true);

  const isAdmin = user?.role === "admin";

  useEffect(() => {
    const stored = localStorage.getItem("token");
    if (stored) {
      setToken(stored);
      api.me().then((res) => {
        if (res.success && res.data) {
          const d = res.data as { user: User };
          setUser(d.user);
        } else {
          localStorage.removeItem("token");
          setToken(null);
        }
        setLoading(false);
      });
    } else {
      setLoading(false);
    }
  }, []);

  const login = useCallback(async (email: string, password: string): Promise<string | null> => {
    const res = await api.login({ email, password });
    if (res.success && res.data) {
      const d = res.data as { user: User; token: string };
      setUser(d.user);
      setToken(d.token);
      localStorage.setItem("token", d.token);
      return null;
    }
    return res.error || "Login failed";
  }, []);

  const register = useCallback(async (
    name: string,
    email: string,
    password: string,
    role?: string
  ): Promise<string | null> => {
    const res = await api.register({ name, email, password, role });
    if (res.success && res.data) {
      const d = res.data as { user: User; token: string };
      setUser(d.user);
      setToken(d.token);
      localStorage.setItem("token", d.token);
      return null;
    }
    return res.error || "Registration failed";
  }, []);

  const logout = useCallback(() => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
  }, []);

  return (
    <AuthContext.Provider value={{ user, token, loading, login, register, logout, isAdmin }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const ctx = useContext(AuthContext);
  if (!ctx) throw new Error("useAuth must be used within AuthProvider");
  return ctx;
}
