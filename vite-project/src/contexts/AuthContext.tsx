import React, { createContext, useContext, useState, useEffect } from 'react';
import { User } from '../types';
import api from '../services/api';

interface AuthContextData {
  user: User | null;
  signIn: (login: string, password: string) => Promise<void>;
  signOut: () => void;
  isAuthenticated: boolean;
}

const AuthContext = createContext<AuthContextData>({} as AuthContextData);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const storedUser = localStorage.getItem('@DomLoss:user');
    const storedToken = localStorage.getItem('@DomLoss:token');

    if (storedUser && storedToken) {
      setUser(JSON.parse(storedUser));
      api.defaults.headers.authorization = `Bearer ${storedToken}`;
    }
  }, []);

  const signIn = async (login: string, password: string) => {
    try {
      const response = await api.post('/auth/login', { login, password });
      const { token, user: userData } = response.data;

      localStorage.setItem('@DomLoss:token', token);
      localStorage.setItem('@DomLoss:user', JSON.stringify(userData));

      api.defaults.headers.authorization = `Bearer ${token}`;
      setUser(userData);
    } catch (error) {
      throw new Error('Erro ao fazer login');
    }
  };

  const signOut = () => {
    localStorage.removeItem('@DomLoss:token');
    localStorage.removeItem('@DomLoss:user');
    setUser(null);
    delete api.defaults.headers.authorization;
  };

  return (
    <AuthContext.Provider value={{ user, signIn, signOut, isAuthenticated: !!user }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};