import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  User, 
  Mail, 
  Lock, 
  Eye, 
  EyeOff, 
  ArrowRight, 
  CheckCircle2, 
  ShieldCheck, 
  Heart,
  Sparkles,
  AlertCircle
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../components/Icons';
import ParticleAura from '../components/ParticleAura';
import GoogleAuthModal from '../components/GoogleAuthModal';

export default function RegisterPage() {
  const navigate = useNavigate();
  const { register, loginWithGoogle, loading } = useAuth();

  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    password: '',
    acceptTerms: true
  });

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState('');
  const [googleLoading, setGoogleLoading] = useState(false);
  const [showGoogleModal, setShowGoogleModal] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');

    if (!formData.fullName.trim()) {
      setError('Zəhmət olmasa ad və soyadınızı daxil edin.');
      return;
    }
    if (!formData.email.trim() || !formData.email.includes('@')) {
      setError('Düzgün e-poçt ünvanı daxil edin.');
      return;
    }
    if (formData.password.length < 6) {
      setError('Şifrə ən azı 6 simvoldan ibarət olmalıdır.');
      return;
    }

    try {
      const res = await register({
        fullName: formData.fullName,
        email: formData.email,
        password: formData.password
      });

      // Proceed to OTP Verification page with email state
      navigate('/otp', { 
        state: { 
          email: formData.email.trim(), 
          fullName: formData.fullName.trim(),
          debugOtp: res.debugOtp 
        } 
      });
    } catch (err) {
      setError(err.message || 'Qeydiyyat zamanı xəta baş verdi.');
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

      <div className="max-w-6xl w-full mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          
          {/* Left Side: Brand Benefits (matching indo.az/register) */}
          <div className="lg:col-span-6 space-y-8 hidden lg:block">
            <div className="space-y-3">
              <span className="text-xs uppercase font-semibold text-[#5ECDAF] bg-[#5ECDAF]/10 px-3.5 py-1.5 rounded-full border border-[#5ECDAF]/20 inline-block">
                İctimai Birlik Platforması
              </span>
              <h1 className="text-4xl sm:text-5xl font-extrabold text-white leading-tight">
                Xoş gəlmisiniz. <br />
                <span className="text-[#E88560]">Yaxşılığın parçası olun.</span>
              </h1>
              <p className="text-base text-gray-300 max-w-lg leading-relaxed">
                indo.az platformasında qeydiyyatdan keçərək ianələrinizi şəxsi kabinetinizdə izləyin, rəsmi elektron qəbzlər əldə edin və ehtiyac sahiblərinə şəffaf dəstək olun.
              </p>
            </div>

            {/* 3 Pillars */}
            <div className="space-y-4">
              <div className="slide-glass-card rounded-2xl p-4.5 border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#5ECDAF]/15 border border-[#5ECDAF]/30 flex items-center justify-center text-[#5ECDAF] shrink-0">
                  <Heart className="w-6 h-6 fill-current" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Hər gün bir az daha xeyirxahlıq</h4>
                  <p className="text-xs text-gray-300 mt-0.5">Hər bir töhfəniz birbaşa ehtiyac sahiblərinə çatdırılır.</p>
                </div>
              </div>

              <div className="slide-glass-card rounded-2xl p-4.5 border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-[#E88560]/15 border border-[#E88560]/30 flex items-center justify-center text-[#E88560] shrink-0">
                  <Sparkles className="w-6 h-6" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">Hədəflərinizi seçin və dəstək olun</h4>
                  <p className="text-xs text-gray-300 mt-0.5">Təhsil təqaüdləri, ərzaq və ya qazi ailələri — seçim sizindir.</p>
                </div>
              </div>

              <div className="slide-glass-card rounded-2xl p-4.5 border-white/10 flex items-center gap-4">
                <div className="w-12 h-12 rounded-xl bg-white/10 border border-white/20 flex items-center justify-center text-white shrink-0">
                  <ShieldCheck className="w-6 h-6 text-[#5ECDAF]" />
                </div>
                <div>
                  <h4 className="text-base font-bold text-white">100% Sənədli Şəffaflıq</h4>
                  <p className="text-xs text-gray-300 mt-0.5">Dövlət qeydiyyatlı qeyri-hökumət təşkilatı standartı.</p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Side: Register Auth Card */}
          <div className="lg:col-span-6 max-w-md w-full mx-auto">
            <div className="slide-glass-card rounded-3xl p-8 sm:p-10 border-white/15 shadow-2xl relative">
              
              <div className="text-center space-y-1.5 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center mx-auto mb-3">
                  <img src="/assets/logo.svg" alt="indo.az" className="w-8 h-8 object-contain filter brightness-0 invert" />
                </div>
                <h2 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
                  Xoş gəlmisiniz
                </h2>
                <p className="text-xs sm:text-sm text-gray-300">
                  Qeydiyyatdan keçin və yaxşılıq ailəsinə qoşulun
                </p>
              </div>

              {/* Error Alert */}
              {error && (
                <div className="mb-6 p-4 rounded-xl bg-rose-500/15 border border-rose-500/30 text-rose-300 text-xs sm:text-sm flex items-start gap-2.5 animate-in fade-in">
                  <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-rose-400" />
                  <span>{error}</span>
                </div>
              )}

              {/* 1. Google One-Click Registration (For users with Google Account) */}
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
                      <span>Google ilə davam et</span>
                    </>
                  )}
                </button>
                <p className="text-[11px] text-center text-gray-400">
                  Google hesabı olanlar üçün: Tək kliklə sürətli qeydiyyat (OTP tələb olunmur)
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

              {/* 2. Standard Registration (For users without Google) */}
              <form onSubmit={handleSubmit} className="space-y-4">
                
                {/* Full Name */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-200">Ad və Soyad *</label>
                  <div className="relative">
                    <User className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      placeholder="Məs: Gülarə Məmmədova"
                      value={formData.fullName}
                      onChange={(e) => setFormData({ ...formData, fullName: e.target.value })}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
                    />
                  </div>
                </div>

                {/* Email */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-200">E-poçt Ünvanı *</label>
                  <div className="relative">
                    <Mail className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="email"
                      required
                      placeholder="adiniz@example.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
                    />
                  </div>
                </div>

                {/* Password */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-gray-200">Şifrə *</label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      placeholder="Ən azı 6 simvol"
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
                Hesabınız var?{' '}
                <Link to="/login" className="text-[#5ECDAF] hover:underline font-bold">
                  Daxil olun
                </Link>
              </div>

            </div>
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
