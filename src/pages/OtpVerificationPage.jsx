import React, { useState, useRef, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import { 
  ShieldCheck, 
  ArrowRight, 
  RotateCw, 
  Mail, 
  CheckCircle2, 
  AlertCircle,
  KeyRound
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import ParticleAura from '../components/ParticleAura';

export default function OtpVerificationPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { verify, resend, loading } = useAuth();

  const email = location.state?.email || '';

  const [otpValues, setOtpValues] = useState(['', '', '', '', '', '']);
  const [error, setError] = useState('');
  const [successMsg, setSuccessMsg] = useState('');
  const [resendCooldown, setResendCooldown] = useState(60);
  const [resending, setResending] = useState(false);
  const [verifying, setVerifying] = useState(false);

  const inputRefs = useRef([]);

  // Auto redirect if user opened /otp without an email in state
  useEffect(() => {
    if (!email) {
      navigate('/register');
    }
  }, [email, navigate]);

  // Focus first input on mount
  useEffect(() => {
    if (inputRefs.current[0]) {
      inputRefs.current[0].focus();
    }
  }, []);

  // Cooldown countdown timer
  useEffect(() => {
    if (resendCooldown <= 0) return;
    const interval = setInterval(() => {
      setResendCooldown((prev) => prev - 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [resendCooldown]);

  // Handle single digit input
  const handleDigitChange = (index, value) => {
    const char = value.slice(-1);
    if (char && !/^\d+$/.test(char)) return;

    const newValues = [...otpValues];
    newValues[index] = char;
    setOtpValues(newValues);
    setError('');

    if (char && index < 5) {
      inputRefs.current[index + 1]?.focus();
    }

    if (char && index === 5 && newValues.every(v => v !== '')) {
      handleCompleteVerify(newValues.join(''));
    }
  };

  // Handle backspace navigation
  const handleKeyDown = (index, e) => {
    if (e.key === 'Backspace' && !otpValues[index] && index > 0) {
      inputRefs.current[index - 1]?.focus();
    }
  };

  // Handle paste full code
  const handlePaste = (e) => {
    e.preventDefault();
    const pastedData = e.clipboardData.getData('text').trim();
    if (/^\d{6}$/.test(pastedData)) {
      const digits = pastedData.split('');
      setOtpValues(digits);
      inputRefs.current[5]?.focus();
      handleCompleteVerify(pastedData);
    }
  };

  const handleCompleteVerify = async (codeToVerify) => {
    if (verifying || loading) return;
    const code = codeToVerify || otpValues.join('');
    if (code.length !== 6) {
      setError('Zəhmət olmasa 6 rəqəmli təsdiqləmə kodunu tam daxil edin.');
      return;
    }

    setVerifying(true);
    setError('');
    try {
      await verify({ email, otp: code });
      setSuccessMsg('Hesabınız uğurla təsdiqləndi! Yönləndirilirsiniz...');
      setTimeout(() => {
        navigate('/donation');
      }, 1000);
    } catch (err) {
      setError(err.message || 'Təsdiqləmə kodu yalnışdır.');
      setVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (resendCooldown > 0 || resending) return;
    setResending(true);
    setError('');
    try {
      await resend(email);
      setSuccessMsg('Yeni təsdiqləmə kodu göndərildi!');
      setResendCooldown(60);
      setOtpValues(['', '', '', '', '', '']);
      inputRefs.current[0]?.focus();
      setTimeout(() => setSuccessMsg(''), 4000);
    } catch (err) {
      setError(err.message || 'Kodu yenidən göndərmək mümkün olmadı.');
    } finally {
      setResending(false);
    }
  };

  const maskedEmail = email.replace(/(.{2})(.*)(@.*)/, (_, a, b, c) => `${a}${'*'.repeat(Math.max(3, b.length))}${c}`);

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen flex items-center justify-center relative overflow-hidden transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-md w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="slide-glass-card rounded-3xl p-8 sm:p-10 shadow-2xl space-y-6">
          
          {/* Header Icon & Title */}
          <div className="text-center space-y-3">
            <div className="w-16 h-16 rounded-2xl bg-[#007052]/10 dark:bg-[#5ECDAF]/15 border border-[#007052]/20 dark:border-[#5ECDAF]/30 flex items-center justify-center text-[#007052] dark:text-[#5ECDAF] mx-auto shadow-lg">
              <KeyRound className="w-8 h-8 stroke-[2.2]" />
            </div>

            <h2 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B24] dark:text-white tracking-tight">
              Kodu Daxil Edin
            </h2>

            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
              Qeydiyyatı tamamlamaq üçün <br />
              <strong className="text-[#0D2B24] dark:text-white font-mono bg-emerald-950/5 dark:bg-white/10 px-2.5 py-1 rounded-md inline-block my-1.5 border border-emerald-950/10 dark:border-white/10">
                {maskedEmail}
              </strong> <br />
              ünvanına göndərilən 6 rəqəmli təsdiqləmə kodunu daxil edin.
            </p>

            <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-[11px] text-slate-600 dark:text-gray-400">
              <Mail className="w-3 h-3 text-[#007052] dark:text-[#5ECDAF]" />
              <span>Göndərən: <span className="text-[#007052] dark:text-[#5ECDAF] font-mono font-semibold">security.indo.az@gmail.com</span></span>
            </div>
          </div>

          {/* Alerts */}
          {error && (
            <div className="p-3.5 rounded-xl bg-rose-500/10 dark:bg-rose-500/15 border border-rose-500/30 text-rose-700 dark:text-rose-300 text-xs sm:text-sm flex items-center gap-2 animate-in fade-in">
              <AlertCircle className="w-4 h-4 shrink-0 text-rose-500 dark:text-rose-400" />
              <span>{error}</span>
            </div>
          )}

          {successMsg && (
            <div className="p-3.5 rounded-xl bg-[#007052]/10 dark:bg-[#5ECDAF]/15 border border-[#007052]/25 dark:border-[#5ECDAF]/30 text-[#007052] dark:text-[#5ECDAF] text-xs sm:text-sm flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-4 h-4 shrink-0" />
              <span>{successMsg}</span>
            </div>
          )}

          {/* 6 Digit Split Input Cells */}
          <div className="pt-2">
            <div className="flex justify-between gap-2 sm:gap-3" onPaste={handlePaste}>
              {otpValues.map((digit, idx) => (
                <input
                  key={idx}
                  ref={(el) => (inputRefs.current[idx] = el)}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(e) => handleDigitChange(idx, e.target.value)}
                  onKeyDown={(e) => handleKeyDown(idx, e)}
                  className={`w-12 h-14 sm:w-14 sm:h-16 text-center text-2xl sm:text-3xl font-black font-mono rounded-2xl border transition-all duration-200 focus:outline-none ${
                    digit 
                      ? 'border-[#007052] dark:border-[#5ECDAF] text-[#007052] dark:text-[#5ECDAF] bg-[#007052]/10 dark:bg-[#5ECDAF]/10 shadow-md shadow-[#007052]/10 dark:shadow-[#5ECDAF]/20' 
                      : 'bg-white dark:bg-white/5 border-emerald-950/20 dark:border-white/20 text-[#0D2B24] dark:text-white focus:border-[#007052] dark:focus:border-[#5ECDAF] focus:bg-emerald-50/30 dark:focus:bg-white/10'
                  }`}
                />
              ))}
            </div>
          </div>

          {/* Submit Action */}
          <button
            type="button"
            onClick={() => handleCompleteVerify()}
            disabled={loading || verifying || otpValues.some(v => v === '')}
            className="w-full py-4 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-sm transition-all shadow-lg shadow-[#E88560]/25 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading || verifying ? (
              <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
            ) : (
              <>
                <span>Təsdiqlə və Daxil Ol</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>

          {/* Resend Timer & Action */}
          <div className="pt-2 text-center space-y-2">
            <div className="text-xs text-slate-500 dark:text-gray-400">
              Kod gəlmədi?{' '}
              {resendCooldown > 0 ? (
                <span className="text-[#007052] dark:text-[#5ECDAF] font-mono font-semibold">
                  00:{resendCooldown < 10 ? `0${resendCooldown}` : resendCooldown} sonra yenidən göndərə bilərsiniz
                </span>
              ) : (
                <button
                  type="button"
                  onClick={handleResendOtp}
                  disabled={resending}
                  className="text-[#007052] dark:text-[#5ECDAF] hover:underline font-bold inline-flex items-center gap-1"
                >
                  <RotateCw className={`w-3 h-3 ${resending ? 'animate-spin' : ''}`} />
                  <span>Kodu yenidən göndər</span>
                </button>
              )}
            </div>

            <div className="pt-2">
              <Link to="/register" className="text-xs text-slate-500 dark:text-gray-400 hover:text-[#0D2B24] dark:hover:text-white transition-colors">
                ← E-poçt ünvanını dəyişdir
              </Link>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
