import React, { createContext, useContext, useState, useEffect } from 'react';
import { 
  registerUser, 
  verifyOtp, 
  resendOtp, 
  loginUser, 
  loginWithGoogleApi, 
  fetchCurrentUser 
} from '../services/api';

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [user, setUser] = useState(() => {
    try {
      const savedUser = localStorage.getItem('indo_user');
      return savedUser ? JSON.parse(savedUser) : null;
    } catch {
      return null;
    }
  });

  const [loading, setLoading] = useState(false);

  // Sync token & user profile
  useEffect(() => {
    if (user) {
      localStorage.setItem('indo_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('indo_user');
    }
  }, [user]);

  // Initial load check with backend /me
  useEffect(() => {
    const token = localStorage.getItem('indo_token');
    if (token && !user) {
      fetchCurrentUser().then(profile => {
        if (profile) setUser(profile);
      }).catch(() => {});
    }
  }, []);

  // Step 1: Register (Sends OTP to Email)
  const register = async ({ fullName, email, password }) => {
    setLoading(true);
    try {
      const res = await registerUser({ fullName, email, password });
      return res;
    } finally {
      setLoading(false);
    }
  };

  // Step 2: Verify OTP (Completes Registration & logs in)
  const verify = async ({ email, otp }) => {
    setLoading(true);
    try {
      const res = await verifyOtp({ email, otp });
      if (res.user && res.token) {
        localStorage.setItem('indo_token', res.token);
        setUser(res.user);
      }
      return res;
    } finally {
      setLoading(false);
    }
  };

  // Resend OTP
  const resend = async (email) => {
    return await resendOtp(email);
  };

  // Login with Email + Password
  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      const res = await loginUser({ email, password });
      if (res.user && res.token) {
        localStorage.setItem('indo_token', res.token);
        setUser(res.user);
      }
      return res;
    } finally {
      setLoading(false);
    }
  };

  // Google OAuth Sign-In
  const loginWithGoogle = async (googleData = {}) => {
    setLoading(true);
    try {
      const res = await loginWithGoogleApi(googleData);
      if (res.user && res.token) {
        localStorage.setItem('indo_token', res.token);
        setUser(res.user);
      }
      return res;
    } finally {
      setLoading(false);
    }
  };

  // Logout
  const logout = () => {
    setUser(null);
    localStorage.removeItem('indo_user');
    localStorage.removeItem('indo_token');
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        isAuthenticated: !!user,
        loading,
        register,
        verify,
        resend,
        login,
        loginWithGoogle,
        logout
      }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
}
