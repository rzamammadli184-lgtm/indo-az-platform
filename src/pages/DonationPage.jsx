import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { 
  Heart, 
  ShieldCheck, 
  CreditCard, 
  Building2, 
  ArrowRight,
  GraduationCap,
  Gift,
  Crown,
  Lock
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { GoogleIcon } from '../components/Icons';
import ParticleAura from '../components/ParticleAura';

export default function DonationPage() {
  const navigate = useNavigate();
  const { user, isAuthenticated, startGoogleOAuth } = useAuth();

  const [category, setCategory] = useState('Təhsil haqqı');
  const [frequency, setFrequency] = useState('monthly'); // 'monthly' | 'once'
  const [amount, setAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [paymentMethod, setPaymentMethod] = useState('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [googleLoading, setGoogleLoading] = useState(false);

  const categories = [
    { id: 'Təhsil haqqı', label: 'Təhsil və Təqaüd', icon: GraduationCap },
    { id: 'Ərzaq yardımı', label: 'Ailələrə Ərzaq', icon: Gift },
    { id: 'Qazi və Şəhid ailələri', label: 'Zəfər Əmanəti', icon: Crown },
    { id: 'Ümumi fond', label: 'Təcili və Ümumi Fond', icon: Heart },
  ];

  const presets = [20, 50, 100, 150, 200, 300];

  const activeAmount = customAmount ? Number(customAmount) : amount;

  const handleProcessDonation = async (e) => {
    e.preventDefault();
    if (!isAuthenticated) return;

    setIsProcessing(true);
    await new Promise(resolve => setTimeout(resolve, 1200));
    setIsProcessing(false);

    navigate('/payment/success', {
      state: {
        category,
        frequency,
        amount: activeAmount,
        donorName: user.fullName,
        donorEmail: user.email,
        transactionId: 'TXN_' + Math.floor(10000000 + Math.random() * 90000000)
      }
    });
  };

  const handleGoogleSignIn = () => {
    setGoogleLoading(true);
    startGoogleOAuth({
      onSuccess: () => setGoogleLoading(false),
      onError: () => setGoogleLoading(false),
    });
  };

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen relative overflow-hidden transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto mb-10 space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
            <span>Rəsmi Şəffaf İanə Sistemi</span>
          </div>

          <h1 className="text-3xl sm:text-5xl font-extrabold text-[#0D2B24] dark:text-white tracking-tight">
            Bir Toxunuşla <span className="text-[#E88560]">Həyat Dəyişin</span>
          </h1>

          <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
            Bütün ianələr rəsmi təşkilat hesabına toplanır və 100% sənədli şəkildə ehtiyac sahiblərinə yönləndirilir.
          </p>
        </div>

        {/* If user is NOT authenticated: Require Registration Banner */}
        {!isAuthenticated ? (
          <div className="slide-glass-card rounded-3xl p-8 sm:p-12 border-[#E88560]/30 shadow-2xl text-center space-y-6 animate-in fade-in">
            <div className="w-16 h-16 rounded-2xl bg-[#E88560]/15 border border-[#E88560]/30 flex items-center justify-center text-[#E88560] mx-auto shadow-lg">
              <Lock className="w-8 h-8" />
            </div>

            <div className="space-y-2 max-w-md mx-auto">
              <h3 className="text-2xl font-bold text-[#0D2B24] dark:text-white">
                İanə üçün qeydiyyat tələb olunur
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                Şəffaflıq və rəsmi hesabatlılıq standartımız gereyincə hər bir ianə rəsmi donor adına qeydə alınır və elektron qəbz tərtib edilir.
              </p>
            </div>

            <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-4 max-w-md mx-auto">
              <Link
                to="/register"
                className="w-full sm:w-auto flex-1 py-4 px-6 rounded-2xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-sm shadow-lg shadow-[#E88560]/25 transition-all text-center"
              >
                Qeydiyyatdan Keç
              </Link>

              <button
                type="button"
                onClick={handleGoogleSignIn}
                disabled={googleLoading}
                className="w-full sm:w-auto flex-1 py-4 px-6 rounded-2xl bg-white hover:bg-emerald-50/60 dark:bg-white/10 dark:hover:bg-white/15 border border-emerald-950/15 dark:border-white/20 text-[#0D2B24] dark:text-white font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all shadow-sm dark:shadow-none"
              >
                <GoogleIcon className="w-4 h-4" />
                <span>Google ilə Davam Et</span>
              </button>
            </div>

            <div className="pt-2 text-xs text-slate-500 dark:text-gray-400">
              Artıq hesabınız var?{' '}
              <Link to="/login" className="text-[#007052] dark:text-[#5ECDAF] hover:underline font-bold">
                Daxil olun
              </Link>
            </div>
          </div>
        ) : (
          /* Authenticated User Donation Checkout Form */
          <div className="slide-glass-card rounded-3xl p-6 sm:p-10 shadow-2xl space-y-8 animate-in fade-in">
            
            {/* Authenticated Donor Banner */}
            <div className="p-4 rounded-2xl bg-[#007052]/10 dark:bg-[#5ECDAF]/10 border border-[#007052]/20 dark:border-[#5ECDAF]/30 flex items-center justify-between flex-wrap gap-3">
              <div className="flex items-center gap-3">
                <img
                  src={user.avatar || '/assets/person-1.jpg'}
                  alt={user.fullName}
                  className="w-10 h-10 rounded-full border border-[#007052] dark:border-[#5ECDAF] object-cover"
                />
                <div>
                  <div className="text-xs text-slate-500 dark:text-gray-400">Qeydiyyatlı İanəçi</div>
                  <div className="text-sm font-bold text-[#0D2B24] dark:text-white">{user.fullName}</div>
                </div>
              </div>

              <div className="flex items-center gap-1.5 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold bg-[#007052]/15 dark:bg-[#5ECDAF]/20 px-3 py-1 rounded-full">
                <ShieldCheck className="w-4 h-4" />
                <span>Təsdiqlənmiş Hesab</span>
              </div>
            </div>

            <form onSubmit={handleProcessDonation} className="space-y-8">
              
              {/* 1. Category Selection */}
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-gray-300">
                  1. Dəstək Kateqoriyası
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
                  {categories.map((cat) => {
                    const Icon = cat.icon;
                    const isSelected = category === cat.id;
                    return (
                      <button
                        key={cat.id}
                        type="button"
                        onClick={() => setCategory(cat.id)}
                        className={`p-4 rounded-2xl border transition-all text-left space-y-2 cursor-pointer ${
                          isSelected
                            ? 'bg-[#007052]/10 dark:bg-[#5ECDAF]/15 border-[#007052] dark:border-[#5ECDAF] text-[#0D2B24] dark:text-white shadow-md shadow-[#007052]/10 dark:shadow-[#5ECDAF]/20'
                            : 'bg-white dark:bg-white/5 border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:bg-emerald-50/50 dark:hover:bg-white/10'
                        }`}
                      >
                        <Icon className={`w-5 h-5 ${isSelected ? 'text-[#007052] dark:text-[#5ECDAF]' : 'text-slate-400 dark:text-gray-400'}`} />
                        <div className="text-xs sm:text-sm font-bold leading-snug">{cat.label}</div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* 2. Frequency Selection */}
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-gray-300">
                  2. Dəstək Tezliyi
                </label>
                <div className="grid grid-cols-2 gap-3 max-w-md">
                  <button
                    type="button"
                    onClick={() => setFrequency('monthly')}
                    className={`py-3 px-4 rounded-2xl border text-xs sm:text-sm font-bold transition-all text-center relative ${
                      frequency === 'monthly'
                        ? 'bg-[#E88560] border-[#E88560] text-white shadow-md'
                        : 'bg-white dark:bg-white/5 border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:bg-emerald-50/50 dark:hover:bg-white/10'
                    }`}
                  >
                    Aylıq Müntəzəm Dəstək
                  </button>

                  <button
                    type="button"
                    onClick={() => setFrequency('once')}
                    className={`py-3 px-4 rounded-2xl border text-xs sm:text-sm font-bold transition-all text-center ${
                      frequency === 'once'
                        ? 'bg-[#E88560] border-[#E88560] text-white shadow-md'
                        : 'bg-white dark:bg-white/5 border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300 hover:bg-emerald-50/50 dark:hover:bg-white/10'
                    }`}
                  >
                    Birdəfəlik İanə
                  </button>
                </div>
              </div>

              {/* 3. Amount Selection */}
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-gray-300">
                  3. İanə Məbləği (AZN)
                </label>
                <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
                  {presets.map((amt) => (
                    <button
                      key={amt}
                      type="button"
                      onClick={() => { setAmount(amt); setCustomAmount(''); }}
                      className={`py-3 rounded-xl text-sm font-bold transition-all ${
                        !customAmount && amount === amt
                          ? 'bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black shadow-md'
                          : 'bg-white hover:bg-emerald-50 dark:bg-white/5 dark:hover:bg-white/10 text-[#0D2B24] dark:text-gray-200 border border-emerald-950/10 dark:border-white/10'
                      }`}
                    >
                      {amt} AZN
                    </button>
                  ))}
                </div>

                <div className="pt-2">
                  <input
                    type="number"
                    placeholder="Digər məbləğ (məs: 250 AZN)"
                    value={customAmount}
                    onChange={(e) => setCustomAmount(e.target.value)}
                    className="w-full sm:max-w-xs px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                  />
                </div>
              </div>

              {/* 4. Payment Method */}
              <div className="space-y-3">
                <label className="text-xs uppercase tracking-wider font-semibold text-slate-600 dark:text-gray-300">
                  4. Ödəniş Üsulu
                </label>
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                  <button
                    type="button"
                    onClick={() => setPaymentMethod('card')}
                    className={`p-4 rounded-2xl border transition-all text-left flex items-center gap-3 ${
                      paymentMethod === 'card'
                        ? 'bg-[#007052]/10 dark:bg-white/15 border-[#007052] dark:border-[#5ECDAF] text-[#0D2B24] dark:text-white'
                        : 'bg-white dark:bg-white/5 border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300'
                    }`}
                  >
                    <CreditCard className="w-5 h-5 text-[#007052] dark:text-[#5ECDAF]" />
                    <span className="text-xs sm:text-sm font-bold">Bank Kartı (Visa/MC)</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('apple')}
                    className={`p-4 rounded-2xl border transition-all text-left flex items-center gap-3 ${
                      paymentMethod === 'apple'
                        ? 'bg-[#007052]/10 dark:bg-white/15 border-[#007052] dark:border-[#5ECDAF] text-[#0D2B24] dark:text-white'
                        : 'bg-white dark:bg-white/5 border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300'
                    }`}
                  >
                    <span className="font-bold text-sm">Apple Pay / G Pay</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setPaymentMethod('bank')}
                    className={`p-4 rounded-2xl border transition-all text-left flex items-center gap-3 ${
                      paymentMethod === 'bank'
                        ? 'bg-[#007052]/10 dark:bg-white/15 border-[#007052] dark:border-[#5ECDAF] text-[#0D2B24] dark:text-white'
                        : 'bg-white dark:bg-white/5 border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300'
                    }`}
                  >
                    <Building2 className="w-5 h-5 text-[#E88560]" />
                    <span className="text-xs sm:text-sm font-bold">Bank Rekvizitləri</span>
                  </button>
                </div>
              </div>

              {/* Submit CTA */}
              <div className="pt-4 border-t border-emerald-950/10 dark:border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4">
                <div className="text-center sm:text-left">
                  <div className="text-xs text-slate-500 dark:text-gray-400">Ümumi ianə məbləği:</div>
                  <div className="text-3xl font-black text-[#007052] dark:text-[#5ECDAF] mt-0.5">
                    {activeAmount} AZN
                    <span className="text-xs font-normal text-slate-500 dark:text-gray-400 ml-2">
                      ({frequency === 'monthly' ? 'Aylıq müntəzəm' : 'Birdəfəlik'})
                    </span>
                  </div>
                </div>

                <button
                  type="submit"
                  disabled={isProcessing || activeAmount <= 0}
                  className="w-full sm:w-auto px-10 py-4 rounded-2xl bg-[#E88560] hover:bg-[#d87652] text-white font-extrabold text-base transition-all shadow-xl shadow-[#E88560]/30 hover:scale-105 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
                >
                  {isProcessing ? (
                    <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                  ) : (
                    <>
                      <Heart className="w-5 h-5 fill-white" />
                      <span>İanəni Təsdiqlə</span>
                      <ArrowRight className="w-5 h-5" />
                    </>
                  )}
                </button>
              </div>

            </form>
          </div>
        )}

      </div>
    </div>
  );
}
