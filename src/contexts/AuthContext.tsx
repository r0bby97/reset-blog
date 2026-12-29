import { createContext, useContext, useState, type ReactNode } from "react";
import type { User } from "../types";

interface AuthContextValue {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextValue | null>(null);

// Stellt den angemeldeten Benutzer der ganzen App zur Verfuegung
export function AuthProvider({ children }: { children: ReactNode }) {
  // Liest den Benutzer aus localStorage, damit er nach dem Neuladen
  // angemeldet bleibt
  const [user, setUser] = useState<User | null>(() => {
    const savedUser = localStorage.getItem("user");
    return savedUser ? JSON.parse(savedUser) : null;
  });

  // Meldet den Benutzer an und merkt ihn im Browser
  function login(user: User) {
    localStorage.setItem("user", JSON.stringify(user));
    setUser(user);
  }

  // Meldet den Benutzer ab
  function logout() {
    localStorage.removeItem("user");
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

// Hook fuer den Zugriff auf user, login und logout
// eslint-disable-next-line react-refresh/only-export-components
export function useAuth() {
  const context = useContext(AuthContext);

  // Meldet sofort, wenn der AuthProvider fehlt
  if (!context) {
    throw new Error("useAuth funktioniert nur innerhalb von AuthProvider.");
  }

  return context;
}
