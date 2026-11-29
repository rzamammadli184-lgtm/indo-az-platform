import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  AlertCircle,
  Heart
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../components/Icons';
import ParticleAura from '../components/ParticleAura';
import GoogleAuthModal from '../components/GoogleAuthModal';

export default function LoginPage() {
  const navigate = useNavigate();
  const { login, loginWithGoogle, loading } = useAuth();

  const [formData, setFormData] = useState({
    email: '',
    password: ''
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Düzgün e-poçt ünvanı daxil edin.');
      return;
    }
    if (!formData.password) {
      setError('Şifrənizi daxil edin.');
      return;
    }

    try {
      await login({
        email: formData.email,
        password: formData.password
      });
      navigate('/donation');
    } catch (err) {
      setError(err.message || 'Giriş zamanı xəta baş verdi.');
    }
  };

  const handleGoogleSelectAccount = async (accountData) => {
    setError('');
    setGoogleLoading(true);
    try {
      await loginWithGoogle(accountData);
      setShowGoogleModal(false);
      navigate('/donation');
    } catch (err) {
      setError(err.message || 'Google ilə giriş xətası.');
    } finally {
      setGoogleLoading(false);
    }
  };

  return (
    <div className="pt-28 pb-20 bg-[#071E18] text-white min-h-screen flex items-center justify-center relative overflow-hidden">
      <ParticleAura />

      <div className="max-w-md w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="slide-glass-card rounded-3xl p-8 sm:p-10 border-white/15 shadow-2xl">
          
          <div className="text-center space-y-1.5 mb-8">
            <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
              <img src="/assets/logo.svg" alt="indo.az" className="w-8 h-8 object-contain filter brightness-0 invert" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Xoş gəlmisiniz
            </h2>
            <p className="text-xs sm:text-sm text-gray-300">
              Hesabınıza daxil olun
            </p>
          </div>

          {/* Error Alert */}
          {error && (
            <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {/* 1. Google One-Click Login */}
          <div className="space-y-2 mb-6">
            <button
              type="button"
              onClick={() => setShowGoogleModal(true)}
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

          {/* 2. Standard Login Form */}
          <form onSubmit={handleSubmit} className="space-y-4">
            
            {/* Email */}
            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-200">E-poçt Ünvanı</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="example@mail.com"
                  value={formData.email}
                  onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                  className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1.5">
              <div className="flex justify-between items-center">
                <label className="text-xs font-semibold text-gray-200">Şifrə</label>
              </div>
              <div className="relative">
                <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type={showPassword ? 'text' : 'password'}
                  required
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                  className="w-full pl-11 pr-11 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
                >
                  {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                </button>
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
                  <span>Daxil ol</span>
                  <ArrowRight className="w-4 h-4" />
                </>
              )}
            </button>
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

      {/* Interactive Google Sign-In Modal */}
      <GoogleAuthModal 
        isOpen={showGoogleModal}
        onClose={() => setShowGoogleModal(false)}
        onSelectAccount={handleGoogleSelectAccount}
        loading={googleLoading}
      />
    </div>
  );
}
