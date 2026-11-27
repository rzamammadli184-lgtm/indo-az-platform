import React, { createContext, useContext, useState, useEffect } from 'react';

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

  // Sync to localStorage
  useEffect(() => {
    if (user) {
      localStorage.setItem('indo_user', JSON.stringify(user));
    } else {
      localStorage.removeItem('indo_user');
      localStorage.removeItem('indo_token');
    }
  }, [user]);

  // Standard Registration
  const register = async ({ fullName, email, password }) => {
    setLoading(true);
    try {
      // Simulate API network request
      await new Promise(resolve => setTimeout(resolve, 600));

      // Validate email format
      if (!email || !email.includes('@')) {
        throw new Error('Düzgün e-poçt ünvanı daxil edin.');
      }
      if (!password || password.length < 6) {
        throw new Error('Şifrə ən azı 6 simvoldan ibarət olmalıdır.');
      }

      // Check existing accounts in simulated db
      const existingUsers = JSON.parse(localStorage.getItem('indo_registered_users') || '[]');
      if (existingUsers.some(u => u.email.toLowerCase() === email.toLowerCase())) {
        throw new Error('Bu e-poçt ünvanı ilə artıq qeydiyyatdan keçilib. Daxil olun.');
      }

      const newUser = {
        id: 'usr_' + Date.now(),
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(fullName)}`,
        token: 'jwt_mock_' + Math.random().toString(36).substring(2),
        role: 'donor',
        createdAt: new Date().toISOString(),
        donationsCount: 0,
        totalDonated: 0
      };

      existingUsers.push({ ...newUser, password });
      localStorage.setItem('indo_registered_users', JSON.stringify(existingUsers));
      localStorage.setItem('indo_token', newUser.token);

      setUser(newUser);
      return { success: true, user: newUser };
    } finally {
      setLoading(false);
    }
  };

  // Standard Login
  const login = async ({ email, password }) => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 500));

      const existingUsers = JSON.parse(localStorage.getItem('indo_registered_users') || '[]');
      const found = existingUsers.find(
        u => u.email.toLowerCase() === email.trim().toLowerCase() && u.password === password
      );

      if (!found) {
        // Allow demonstration login for demo users
        if (email && password && password.length >= 6) {
          const demoUser = {
            id: 'usr_' + Date.now(),
            fullName: email.split('@')[0],
            email: email.trim().toLowerCase(),
            avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(email)}`,
            token: 'jwt_mock_' + Math.random().toString(36).substring(2),
            role: 'donor',
            createdAt: new Date().toISOString(),
          };
          localStorage.setItem('indo_token', demoUser.token);
          setUser(demoUser);
          return { success: true, user: demoUser };
        }
        throw new Error('E-poçt və ya şifrə yanlışdır.');
      }

      const { password: _, ...userData } = found;
      localStorage.setItem('indo_token', userData.token);
      setUser(userData);
      return { success: true, user: userData };
    } finally {
      setLoading(false);
    }
  };

  // Google OAuth Sign-In
  const loginWithGoogle = async () => {
    setLoading(true);
    try {
      await new Promise(resolve => setTimeout(resolve, 800));

      // Realistic Google Account Profile payload
      const googleUser = {
        id: 'goog_' + Date.now(),
        fullName: 'Google İstifadəçisi',
        email: 'donor.google@gmail.com',
        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
        token: 'google_oauth_token_' + Math.random().toString(36).substring(2),
        role: 'donor',
        provider: 'google',
        createdAt: new Date().toISOString(),
      };

      localStorage.setItem('indo_token', googleUser.token);
      setUser(googleUser);
      return { success: true, user: googleUser };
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
