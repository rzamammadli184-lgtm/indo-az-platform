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

  // Handle Google OAuth redirect callback (#access_token=...) if present
  useEffect(() => {
    const hash = window.location.hash;
    if (hash && hash.includes('access_token=')) {
      const params = new URLSearchParams(hash.replace(/^#/, ''));
      const accessToken = params.get('access_token');
      if (accessToken) {
        window.history.replaceState(null, '', window.location.pathname + window.location.search);
        setLoading(true);
        fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
          headers: { Authorization: `Bearer ${accessToken}` }
        })
          .then(r => r.json())
          .then(u => {
            if (u.email) {
              return loginWithGoogle({
                email: u.email,
                fullName: u.name || u.email.split('@')[0],
                avatar: u.picture,
                googleId: u.sub
              });
            }
          })
          .catch(() => {})
          .finally(() => setLoading(false));
      }
    }
  }, []);

  // Shared Google OAuth launcher
  const startGoogleOAuth = ({ onSuccess, onError } = {}) => {
    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '1048598402123-indoaz.apps.googleusercontent.com';
    const redirectUri = window.location.origin + '/donation';

    if (window.google?.accounts?.oauth2 && import.meta.env.VITE_GOOGLE_CLIENT_ID) {
      const client = window.google.accounts.oauth2.initTokenClient({
        client_id: import.meta.env.VITE_GOOGLE_CLIENT_ID,
        scope: 'email profile openid',
        callback: async (res) => {
          if (res.access_token) {
            try {
              const u = await fetch('https://www.googleapis.com/oauth2/v3/userinfo', {
                headers: { Authorization: `Bearer ${res.access_token}` }
              }).then(r => r.json());
              await loginWithGoogle({
                email: u.email,
                fullName: u.name,
                avatar: u.picture,
                googleId: u.sub
              });
              onSuccess?.();
            } catch (err) {
              onError?.(err.message || 'Google ilə giriş xətası.');
            }
          }
        }
      });
      client.requestAccessToken({ prompt: 'select_account' });
      return;
    }

    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=email%20profile%20openid&prompt=select_account`;
    window.location.href = googleAuthUrl;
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
        startGoogleOAuth,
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
