import React, { useState, useEffect } from 'react';
import { X, ShieldCheck, Mail, ArrowRight, User, CheckCircle, Sparkles } from 'lucide-react';
import { GoogleIcon } from './Icons';

export default function GoogleAuthModal({ isOpen, onClose, onSelectAccount, loading }) {
  const [email, setEmail] = useState('');
  const [fullName, setFullName] = useState('');
  const [error, setError] = useState('');

  // Reset form when opened
  useEffect(() => {
    if (isOpen) {
      setError('');
    }
  }, [isOpen]);

  if (!isOpen) return null;

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !cleanEmail.includes('@')) {
      setError('Zəhmət olmasa düzgün Google (Gmail) e-poçt ünvanınızı daxil edin.');
      return;
    }

    const name = fullName.trim() || cleanEmail.split('@')[0];
    onSelectAccount({
      fullName: name,
      email: cleanEmail,
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
      role: 'donor',
      provider: 'google'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#071E18]/85 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md rounded-3xl bg-[#0B2820] border border-[#5ECDAF]/30 p-6 sm:p-8 shadow-2xl shadow-black/70 text-white z-10 animate-in fade-in zoom-in-95 duration-200">
        
        {/* Close Button */}
        <button 
          onClick={onClose}
          className="absolute right-5 top-5 p-2 rounded-full text-gray-400 hover:text-white hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Header */}
        <div className="text-center mb-6">
          <div className="w-14 h-14 rounded-2xl bg-white/5 border border-white/15 flex items-center justify-center mx-auto mb-3 shadow-inner">
            <GoogleIcon className="w-8 h-8" />
          </div>
          <h3 className="text-xl sm:text-2xl font-bold text-white tracking-tight">
            Google ilə Giriş
          </h3>
          <p className="text-xs sm:text-sm text-gray-300 mt-1 max-w-xs mx-auto">
            Google hesabınız ilə tək kliklə dərhal qeydiyyatdan keçin və ya daxil olun
          </p>
        </div>

        {/* Benefit pill */}
        <div className="mb-5 p-3 rounded-2xl bg-[#5ECDAF]/10 border border-[#5ECDAF]/20 flex items-center gap-2.5 text-xs text-[#5ECDAF]">
          <Sparkles className="w-4 h-4 shrink-0" />
          <span>Google ilə daxil olduqda <strong>OTP tələb olunmur</strong>, hesabınız dərhal aktivləşir.</span>
        </div>

        {/* Error Alert */}
        {error && (
          <div className="mb-4 p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs">
            {error}
          </div>
        )}

        {/* Form */}
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-200">Adınız və Soyadınız</label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Məsələn: Əli Məmmədov"
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-xs sm:text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label className="text-xs font-semibold text-gray-200">Google / Gmail Ünvanınız *</label>
            <div className="relative">
              <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="email"
                required
                placeholder="adiniz@gmail.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-xs sm:text-sm focus:outline-none focus:border-[#5ECDAF] transition-all"
              />
            </div>
          </div>

          <button
            type="submit"
            disabled={loading}
            className="w-full mt-2 py-3.5 rounded-xl bg-[#5ECDAF] hover:bg-[#4ebf9f] text-[#071E18] font-bold text-sm transition-all shadow-lg shadow-[#5ECDAF]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
          >
            {loading ? (
              <div className="w-5 h-5 border-2 border-[#071E18] border-t-transparent rounded-full animate-spin" />
            ) : (
              <>
                <GoogleIcon className="w-4 h-4" />
                <span>Google ilə Davam Et</span>
                <ArrowRight className="w-4 h-4 ml-1" />
              </>
            )}
          </button>
        </form>

        {/* Security Notice */}
        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5ECDAF]" />
            <span>Google təhlükəsizlik protokolları ilə qorunur</span>
          </p>
        </div>

      </div>
    </div>
  );
}