import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  ArrowRight, 
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../components/Icons';
import ParticleAura from '../components/ParticleAura';

export default function LoginPage() {
  const navigate = useNavigate();
  const { register, loginWithGoogle, loading } = useAuth();

  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);

  // 1. Direct Google Sign-In
  const handleGoogleDirect = () => {
    setGoogleLoading(true);
    setError('');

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
              navigate('/donation');
            } catch (err) {
              setError(err.message || 'Google ilə giriş xətası.');
            } finally {
              setGoogleLoading(false);
            }
          }
        }
      });
      client.requestAccessToken({ prompt: 'select_account' });
      return;
    }

    const clientId = import.meta.env.VITE_GOOGLE_CLIENT_ID || '1048598402123-indoaz.apps.googleusercontent.com';
    const redirectUri = window.location.origin + '/donation';
    const googleAuthUrl = `https://accounts.google.com/o/oauth2/v2/auth?client_id=${clientId}&redirect_uri=${encodeURIComponent(redirectUri)}&response_type=token&scope=email%20profile%20openid&prompt=select_account`;
    
    window.location.href = googleAuthUrl;
  };

  // 2. Standard Email OTP Login
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!email.trim() || !email.includes('@')) {
      setError('Düzgün Gmail / e-poçt ünvanı daxil edin.');
      return;
    }

    try {
      const res = await register({
        email: email.trim(),
        fullName: email.split('@')[0]
      });

      navigate('/otp', { 
        state: { 
          email: email.trim(),
          debugOtp: res.debugOtp 
        } 
      });
    } catch (err) {
      setError(err.message || 'Giriş zamanı xəta baş verdi.');
    }
  };

  return (
    <div className="pt-28 pb-20 bg-[#071E18] text-white min-h-screen flex items-center justify-center relative overflow-hidden">
      <ParticleAura />

      <div className="max-w-md w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="slide-glass-card rounded-3xl p-8 sm:p-10 border-white/15 shadow-2xl">
          
          {/* Header */}
          <div className="text-center space-y-1.5 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
              <img src="/assets/logo.svg" alt="indo.az" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Daxil Olun
            </h2>
            <p className="text-xs sm:text-sm text-gray-300">
              Platformaya sürətli və təhlükəsiz giriş
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. Google Direct Sign-In */}
          <div className="space-y-2 mb-6">
            <button
              type="button"
              onClick={handleGoogleDirect}
              disabled={googleLoading}
              className="w-full py-3.5 px-4 rounded-xl bg-white hover:bg-gray-100 text-gray-900 font-bold text-xs sm:text-sm flex items-center justify-center gap-3 transition-all shadow-lg shadow-black/20 cursor-pointer"
            >
              {googleLoading ? (
                <div className="w-4 h-4 border-2 border-gray-900 border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <GoogleIcon className="w-5 h-5" />
                  <span>Google ilə daxil ol</span>
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-gray-400">
              Google hesabı olanlar üçün: Tək kliklə dərhal giriş
            </p>
          </div>

          {/* Divider */}
          <div className="relative my-6 text-center">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-white/10"></div>
            </div>
            <span className="relative px-3 bg-[#0c2b23] text-xs text-gray-400 uppercase tracking-wider">
              və ya e-poçt ilə
            </span>
          </div>

          {/* 2. Simplified Email + OTP Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-200">Gmail / E-poçt Ünvanı</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="adiniz@gmail.com"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
                />
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={loading}
              className="w-full mt-2 py-4 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-sm transition-all shadow-lg shadow-[#E88560]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
              ) : (
                <>
                  <span>Təsdiqləmə Kodu Al (OTP)</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
            <p className="text-[11px] text-center text-gray-400">
              Təsdiqləmə kodu <span className="text-[#5ECDAF]">security.indo.az@gmail.com</span> tərəfindən göndəriləcək
            </p>
          </form>

          {/* Footer switch */}
          <div className="mt-8 text-center text-xs text-gray-400">
            Hesabınız yoxdur?{' '}
            <Link to="/register" className="text-[#5ECDAF] hover:underline font-bold">
              Qeydiyyatdan keçin
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
