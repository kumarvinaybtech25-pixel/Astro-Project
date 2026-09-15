import React, { createContext, useContext, useState, useEffect } from 'react';
import { api } from '../services/api';

export interface UserProfile {
  id: string;
  email: string | null;
  phone: string | null;
  fullName?: string;
  avatarUrl?: string;
  roles: string[];
}

interface AuthContextType {
  user: UserProfile | null;
  isAuthenticated: boolean;
  isLoading: boolean;
  login: (identifier: string, password: string) => Promise<any>;
  sendOtp: (identifier: string) => Promise<any>;
  verifyOtp: (identifier: string, otp: string, role?: string, fullName?: string) => Promise<any>;
  register: (data: { email?: string; phone?: string; password: string; fullName?: string; role?: string }) => Promise<any>;
  logout: () => Promise<void>;
  refreshProfile: () => Promise<void>;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export const AuthProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<UserProfile | null>(() => {
    const saved = localStorage.getItem('astroseva_user');
    return saved ? JSON.parse(saved) : null;
  });
  const [isLoading, setIsLoading] = useState<boolean>(true);

  useEffect(() => {
    refreshProfile().finally(() => setIsLoading(false));
  }, []);

  const refreshProfile = async () => {
    const token = localStorage.getItem('astroseva_access_token');
    if (!token) {
      setUser(null);
      return;
    }
    try {
      const res: any = await api.get('/users/me');
      if (res?.data) {
        setUser(res.data);
        localStorage.setItem('astroseva_user', JSON.stringify(res.data));
      }
    } catch (e) {
      localStorage.removeItem('astroseva_access_token');
      localStorage.removeItem('astroseva_user');
      setUser(null);
    }
  };

  const login = async (identifier: string, password: string) => {
    const res: any = await api.post('/auth/login', { identifier, password });
    if (res?.data?.accessToken) {
      localStorage.setItem('astroseva_access_token', res.data.accessToken);
      setUser(res.data.user);
      localStorage.setItem('astroseva_user', JSON.stringify(res.data.user));
    }
    return res;
  };

  const sendOtp = async (identifier: string) => {
    return api.post('/auth/send-otp', { identifier });
  };

  const verifyOtp = async (identifier: string, otp: string, role?: string, fullName?: string) => {
    const res: any = await api.post('/auth/verify-otp', { identifier, otp, role, fullName });
    if (res?.data?.accessToken) {
      localStorage.setItem('astroseva_access_token', res.data.accessToken);
      setUser(res.data.user);
      localStorage.setItem('astroseva_user', JSON.stringify(res.data.user));
    }
    return res;
  };

  const register = async (data: any) => {
    const res: any = await api.post('/auth/register', data);
    if (res?.data?.accessToken) {
      localStorage.setItem('astroseva_access_token', res.data.accessToken);
      setUser(res.data.user);
      localStorage.setItem('astroseva_user', JSON.stringify(res.data.user));
    }
    return res;
  };

  const logout = async () => {
    try {
      await api.post('/auth/logout', {});
    } catch (e) {
      // Ignore network errors during logout
    } finally {
      localStorage.removeItem('astroseva_access_token');
      localStorage.removeItem('astroseva_user');
      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        isLoading,
        login,
        sendOtp,
        verifyOtp,
        register,
        logout,
        refreshProfile,
      }}
    >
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
