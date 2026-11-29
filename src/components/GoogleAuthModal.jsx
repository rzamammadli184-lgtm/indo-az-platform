import React, { useState } from 'react';
import { X, CheckCircle, ShieldCheck, Mail, ArrowRight, User } from 'lucide-react';
import { GoogleIcon } from './Icons';

export default function GoogleAuthModal({ isOpen, onClose, onSelectAccount, loading }) {
  const [activeTab, setActiveTab] = useState('org'); // 'org' | 'custom'
  const [customName, setCustomName] = useState('');
  const [customEmail, setCustomEmail] = useState('');
  const [customError, setCustomError] = useState('');

  if (!isOpen) return null;

  const handleOrgSignIn = () => {
    onSelectAccount({
      fullName: 'İndo.az Təhlükəsizlik və İanə',
      email: 'security.indo.az@gmail.com',
      avatar: 'https://api.dicebear.com/7.x/identicon/svg?seed=security.indo.az',
      role: 'security_admin'
    });
  };

  const handleCustomSubmit = (e) => {
    e.preventDefault();
    setCustomError('');

    if (!customEmail || !customEmail.includes('@gmail.com') && !customEmail.includes('@')) {
      setCustomError('Zəhmət olmasa düzgün Google (Gmail) ünvanı daxil edin.');
      return;
    }

    const name = customName.trim() || customEmail.split('@')[0];
    onSelectAccount({
      fullName: name,
      email: customEmail.trim().toLowerCase(),
      avatar: `https://api.dicebear.com/7.x/initials/svg?seed=${encodeURIComponent(name)}`,
      role: 'donor'
    });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      {/* Backdrop */}
      <div 
        className="absolute inset-0 bg-[#071E18]/80 backdrop-blur-md transition-opacity" 
        onClick={onClose}
      />

      {/* Modal Dialog */}
      <div className="relative w-full max-w-md rounded-3xl bg-[#0B2820] border border-[#5ECDAF]/30 p-6 sm:p-8 shadow-2xl shadow-black/60 text-white z-10 animate-in fade-in zoom-in-95 duration-200">
        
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
          <h3 className="text-xl font-bold text-white tracking-tight">
            Google ilə Giriş
          </h3>
          <p className="text-xs text-gray-300 mt-1 max-w-xs mx-auto">
            İndo.az platformasına sürətli və təhlükəsiz autentifikasiya
          </p>
        </div>

        {/* Tabs */}
        <div className="flex rounded-xl bg-white/5 p-1 mb-6 border border-white/10">
          <button
            type="button"
            onClick={() => setActiveTab('org')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'org'
                ? 'bg-[#5ECDAF] text-[#071E18] shadow'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Təşkilati Gmail (Rəsmi)
          </button>
          <button
            type="button"
            onClick={() => setActiveTab('custom')}
            className={`flex-1 py-2 text-xs font-semibold rounded-lg transition-all ${
              activeTab === 'custom'
                ? 'bg-[#5ECDAF] text-[#071E18] shadow'
                : 'text-gray-300 hover:text-white'
            }`}
          >
            Fərqli Gmail Hesabı
          </button>
        </div>

        {/* Tab 1: Official Org Account */}
        {activeTab === 'org' && (
          <div className="space-y-4">
            <div 
              onClick={handleOrgSignIn}
              className="p-4.5 rounded-2xl bg-white/5 hover:bg-white/10 border border-[#5ECDAF]/40 hover:border-[#5ECDAF] transition-all cursor-pointer group flex items-center gap-4 relative overflow-hidden"
            >
              {/* Account Avatar */}
              <div className="w-12 h-12 rounded-xl bg-[#5ECDAF]/20 border border-[#5ECDAF]/40 flex items-center justify-center text-[#5ECDAF] font-bold text-lg shrink-0">
                <ShieldCheck className="w-6 h-6 text-[#5ECDAF]" />
              </div>

              {/* Details */}
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <h4 className="text-sm font-bold text-white truncate group-hover:text-[#5ECDAF] transition-colors">
                    İndo.az Təhlükəsizlik
                  </h4>
                  <CheckCircle className="w-3.5 h-3.5 text-[#5ECDAF] shrink-0 fill-current" />
                </div>
                <p className="text-xs text-gray-300 truncate mt-0.5 font-mono">
                  security.indo.az@gmail.com
                </p>
                <div className="inline-flex items-center gap-1 mt-1 px-2 py-0.5 rounded-md bg-[#5ECDAF]/10 border border-[#5ECDAF]/20 text-[10px] text-[#5ECDAF] font-medium">
                  Rəsmi İndo.az Hesabı
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-white/10 flex items-center justify-center group-hover:bg-[#5ECDAF] group-hover:text-[#071E18] transition-colors shrink-0">
                <ArrowRight className="w-4 h-4" />
              </div>
            </div>

            <button
              type="button"
              onClick={handleOrgSignIn}
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#5ECDAF] hover:bg-[#4ebf9f] text-[#071E18] font-bold text-sm transition-all shadow-lg shadow-[#5ECDAF]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#071E18] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <GoogleIcon className="w-4 h-4" />
                  <span>security.indo.az@gmail.com ilə daxil ol</span>
                </>
              )}
            </button>
          </div>
        )}

        {/* Tab 2: Custom Google Account */}
        {activeTab === 'custom' && (
          <form onSubmit={handleCustomSubmit} className="space-y-4">
            {customError && (
              <div className="p-3 rounded-xl bg-red-500/15 border border-red-500/30 text-red-200 text-xs">
                {customError}
              </div>
            )}

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-200">Adınız və Soyadınız (istəyə bağlı)</label>
              <div className="relative">
                <User className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Məsələn: Rza Məmmədli"
                  value={customName}
                  onChange={(e) => setCustomName(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-xs sm:text-sm focus:outline-none focus:border-[#5ECDAF]"
                />
              </div>
            </div>

            <div className="space-y-1.5">
              <label className="text-xs font-semibold text-gray-200">Gmail Ünvanınız *</label>
              <div className="relative">
                <Mail className="w-4 h-4 text-gray-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  placeholder="adiniz@gmail.com"
                  value={customEmail}
                  onChange={(e) => setCustomEmail(e.target.value)}
                  className="w-full pl-10 pr-4 py-3 rounded-xl bg-white/5 border border-white/15 text-white placeholder-gray-500 text-xs sm:text-sm focus:outline-none focus:border-[#5ECDAF]"
                />
              </div>
            </div>

            <button
              type="submit"
              disabled={loading}
              className="w-full py-3.5 rounded-xl bg-[#5ECDAF] hover:bg-[#4ebf9f] text-[#071E18] font-bold text-sm transition-all shadow-lg shadow-[#5ECDAF]/20 flex items-center justify-center gap-2 cursor-pointer disabled:opacity-50 mt-2"
            >
              {loading ? (
                <div className="w-5 h-5 border-2 border-[#071E18] border-t-transparent rounded-full animate-spin" />
              ) : (
                <>
                  <GoogleIcon className="w-4 h-4" />
                  <span>Google Hesabı ilə Giriş Et</span>
                </>
              )}
            </button>
          </form>
        )}

        {/* Security Footer */}
        <div className="mt-6 pt-4 border-t border-white/10 text-center">
          <p className="text-[11px] text-gray-400 flex items-center justify-center gap-1.5">
            <ShieldCheck className="w-3.5 h-3.5 text-[#5ECDAF]" />
            <span>256-bit SSL şifrələmə ilə qorunur • OTP tələb olunmur</span>
          </p>
        </div>

      </div>
    </div>
  );
}
