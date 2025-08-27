
"use client";

import { createContext, useContext, useState, ReactNode, useEffect } from 'react';
import type { User } from '@/types';
import { users } from '@/lib/data';

interface AuthContextType {
  user: User | null;
  login: (email: string, password?: string) => void;
  logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);

   useEffect(() => {
    const storedUser = localStorage.getItem('bugslayer-user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
  }, []);

  const login = (email: string, password?: string) => {
    const foundUser = users.find(u => u.email.toLowerCase() === email.toLowerCase());
    if (foundUser) {
      setUser(foundUser);
      localStorage.setItem('bugslayer-user', JSON.stringify(foundUser));
    } else {
      throw new Error("User not found.");
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('bugslayer-user');
  };

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
