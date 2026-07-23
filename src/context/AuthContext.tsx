import { createContext, useContext, useState, useEffect, ReactNode } from "react";
import { useWallet } from "./WalletContext";
import { authFetch } from "../lib/api";

interface User {
  id: string;
  name: string;
  hasCompletedOnboarding: boolean;
  username?: string;
  email?: string;
  walletAddress?: string;
  contributorType?: string;
  skills?: string[];
  interests?: string[];
}

interface AuthContextType {
  user: User | null;
  isLoading: boolean;
  login: (userData: User, token?: string) => void;
  logout: () => Promise<void>;
  updateUser: (data: Partial<User>) => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const { address } = useWallet();

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const res = await authFetch("/api/auth/me");
        if (res.ok) {
          const data = await res.json();
          setUser({ id: data.user._id, ...data.user });
        }
      } catch (error) {
        console.error("Failed to fetch user session", error);
      } finally {
        setIsLoading(false);
      }
    };
    fetchUser();
  }, []);

  // Listen for wallet connection/disconnection
  useEffect(() => {
    const handleWalletAuth = async () => {
      if (address && !user) {
        // We connected a wallet but don't have a user session yet. Let's try to wallet-login.
        try {
          const res = await authFetch("/api/auth/wallet-login", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ address })
          });
          if (res.ok) {
            const data = await res.json();
            if (data.token) localStorage.setItem("token", data.token);
            setUser({ id: data.user.id || data.user._id, ...data.user });
          }
        } catch (e) {
          console.error("Wallet login failed", e);
        }
      }
    };
    handleWalletAuth();
  }, [address, user]);

  const login = (userData: User, token?: string) => {
    if (token) {
      localStorage.setItem("token", token);
    }
    setUser(userData);
  };

  const logout = async () => {
    try {
      await authFetch("/api/auth/logout", { method: "POST" });
      localStorage.removeItem("token");
      setUser(null);
    } catch (error) {
      console.error("Logout failed", error);
    }
  };

  const updateUser = (data: Partial<User>) => {
    setUser(prev => prev ? { ...prev, ...data } : null);
  };

  return (
    <AuthContext.Provider value={{ user, isLoading, login, logout, updateUser }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within AuthProvider");
  }
  return context;
}
