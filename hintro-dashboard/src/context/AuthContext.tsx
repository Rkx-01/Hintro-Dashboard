import React, { createContext, useContext, useState } from 'react';

type UserRole = 'u1' | 'u2' | null;

interface AuthContextType {
  userId: UserRole;
  login: (role: 'u1' | 'u2') => void;
  logout: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [userId, setUserId] = useState<UserRole>(() => {
    return (localStorage.getItem('hintro_user_id') as UserRole) || null;
  });

  const login = (role: 'u1' | 'u2') => {
    setUserId(role);
    localStorage.setItem('hintro_user_id', role);
  };

  const logout = () => {
    setUserId(null);
    localStorage.removeItem('hintro_user_id');
  };

  const isAuthenticated = userId !== null;

  return (
    <AuthContext.Provider value={{ userId, login, logout, isAuthenticated }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (context === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};
