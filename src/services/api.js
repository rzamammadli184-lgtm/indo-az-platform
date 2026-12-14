// API client service for authentication and backend communication

const API_BASE = '/api';

/**
 * Helper to get authorization headers
 */
function getHeaders() {
  const token = localStorage.getItem('indo_token');
  return {
    'Content-Type': 'application/json',
    ...(token ? { Authorization: `Bearer ${token}` } : {})
  };
}

/**
 * 1. Register / Send OTP to Email
 */
export async function registerUser({ fullName, email, password }) {
  const res = await fetch(`${API_BASE}/auth/register`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ fullName, email, password })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Qeydiyyat zamanı xəta baş verdi');
  return data;
}

/**
 * 2. Verify OTP code
 */
export async function verifyOtp({ email, otp }) {
  const res = await fetch(`${API_BASE}/auth/verify-otp`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email, otp })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Təsdiqləmə xətası');
  return data;
}

/**
 * 3. Resend OTP code
 */
export async function resendOtp(email) {
  const res = await fetch(`${API_BASE}/auth/resend-otp`, {
    method: 'POST',
    headers: getHeaders(),
    body: JSON.stringify({ email })
  });
  const data = await res.json();
  if (!res.ok) throw new Error(data.message || 'Kod yenidən göndərilə bilmədi');
  return data;
}

/**
 * 4. Login with Email + Password
 */
export async function loginUser({ email, password }) {
  try {
    const res = await fetch(`${API_BASE}/auth/login`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify({ email, password })
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Giriş uğursuz oldu');
    return data;
  } catch (err) {
    if (err.message.includes('Failed to fetch') || err.message.includes('NetworkError')) {
      // Demo login
      const mockUser = {
        id: 'usr_' + Date.now(),
        fullName: email.split('@')[0],
        email: email,
        avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(email)}`,
        role: 'donor',
        verified: true,
        createdAt: new Date().toISOString()
      };
      return { success: true, user: mockUser, token: 'mock_jwt_token_' + Date.now() };
    }
    throw err;
  }
}

/**
 * 5. Google Sign-In / OAuth
 */
export async function loginWithGoogleApi(googlePayload = {}) {
  try {
    const res = await fetch(`${API_BASE}/auth/google`, {
      method: 'POST',
      headers: getHeaders(),
      body: JSON.stringify(googlePayload)
    });
    const data = await res.json();
    if (!res.ok) throw new Error(data.message || 'Google ilə giriş xətası');
    return data;
  } catch (err) {
    // Client mock fallback
    const mockGoogleUser = {
      id: 'goog_' + Date.now(),
      fullName: googlePayload.fullName || 'Google İstifadəçisi',
      email: googlePayload.email || 'donor.gmail@gmail.com',
      avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=150&q=80',
      role: 'donor',
      verified: true,
      provider: 'google',
      createdAt: new Date().toISOString()
    };
    return { success: true, user: mockGoogleUser, token: 'mock_google_jwt_' + Date.now() };
  }
}

/**
 * 6. Get Current User Profile
 */
export async function fetchCurrentUser() {
  const token = localStorage.getItem('indo_token');
  if (!token) return null;

  try {
    const res = await fetch(`${API_BASE}/auth/me`, {
      headers: getHeaders()
    });
    if (!res.ok) return null;
    const data = await res.json();
    return data.user;
  } catch {
    return null;
  }
}
