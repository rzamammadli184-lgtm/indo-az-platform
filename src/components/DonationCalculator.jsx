import React, { useState } from 'react';
import { 
  Heart, 
  ShieldCheck, 
  CreditCard, 
  Building2, 
  CheckCircle2, 
  ArrowRight,
  GraduationCap,
  Gift,
  Crown
} from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { IconBadge } from './Icons';

export default function DonationCalculator({ onSelectDonation }) {
  const [frequency, setFrequency] = useState('monthly'); // 'once' | 'monthly'
  const [category, setCategory] = useState('Ümumi fond');
  const [selectedAmount, setSelectedAmount] = useState(50);
  const [customAmount, setCustomAmount] = useState('');
  const [showBankModal, setShowBankModal] = useState(false);
  const [submittedSuccess, setSubmittedSuccess] = useState(false);

  const categories = [
    { id: 'Ümumi fond', label: 'Ümumi Fond', icon: Heart },
    { id: 'Təhsil haqqı', label: 'Təhsil və Təqaüd', icon: GraduationCap },
    { id: 'Ərzaq yardımı', label: 'Ailələrə Ərzaq', icon: Gift },
    { id: 'Qazi və Şəhid ailələri', label: 'Zəfər Əmanəti', icon: Crown },
  ];

  const presets = [10, 20, 50, 100, 200];

  const activeAmount = customAmount ? Number(customAmount) : selectedAmount;

  const getImpactDescription = (amount, cat) => {
    if (cat === 'Təhsil haqqı') {
      if (amount < 30) return "Tələbə üçün dərslik və dəftərxana vəsaitlərinə dəstək.";
      if (amount < 100) return "Tələbənin 1 aylıq yol və tədris xərclərini qarşılayır.";
      return "Tələbənin aylıq yaşam və təhsil təqaüdünə tam dayaq olur.";
    }
    if (cat === 'Ərzaq yardımı') {
      if (amount < 30) return "Ailə üçün zəruri gündəlik ərzaq təminatına töhfə.";
      if (amount < 100) return "Bir ailə üçün 1 aylıq əsas ərzaq səbətini təmin edir.";
      return "İki ailənin aylıq ərzaq və məişət ehtiyaclarını tam qarşılayır.";
    }
    if (cat === 'Qazi və Şəhid ailələri') {
      return "Qəhrəmanlarımızın ailələri və övladları üçün sosial və reabilitasiya dəstəyi.";
    }
    return "Təcili və zəruri ehtiyac duyan həssas vətəndaşlara dərhal yönləndirilir.";
  };

  const handlePresetClick = (val) => {
    setSelectedAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    setCustomAmount(e.target.value);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (onSelectDonation) {
      onSelectDonation({
        frequency,
        category,
        amount: activeAmount
      });
    } else {
      setSubmittedSuccess(true);
      setTimeout(() => setSubmittedSuccess(false), 5000);
    }
  };

  return (
    <div id="ianə" className="bg-white/90 backdrop-blur-xl rounded-3xl shadow-xl shadow-gray-200/50 border border-white/60 p-6 sm:p-8 lg:p-10 transition-all">
      {/* 1. Header & Frequency Toggle */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-6 border-b border-gray-100">
        <div>
          <span className="text-xs uppercase tracking-wider font-semibold text-indo-green bg-emerald-50 px-3 py-1 rounded-full inline-block mb-2 border border-emerald-100">
            Şəffaf İanə Sistemi
          </span>
          <h3 className="text-xl sm:text-2xl font-bold text-indo-dark tracking-tight">
            Bir Toxunuşla Həyat Dəyişin
          </h3>
        </div>

        {/* Once vs Monthly Tab Switch (Frosted pill) */}
        <div className="bg-gray-100/90 p-1.5 rounded-2xl flex items-center self-start sm:self-auto border border-gray-200/60">
          <button
            type="button"
            onClick={() => setFrequency('monthly')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all relative ${
              frequency === 'monthly'
                ? 'bg-indo-dark text-white shadow-sm'
                : 'text-gray-600 hover:text-indo-dark'
            }`}
          >
            Aylıq Dəstək
            <span className="absolute -top-2.5 -right-2 bg-indo-coral text-white text-[9px] font-bold px-1.5 py-0.5 rounded-full shadow-sm">
              Tövsiyə
            </span>
          </button>
          <button
            type="button"
            onClick={() => setFrequency('once')}
            className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
              frequency === 'once'
                ? 'bg-indo-dark text-white shadow-sm'
                : 'text-gray-600 hover:text-indo-dark'
            }`}
          >
            Birdəfəlik İanə
          </button>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="pt-6 space-y-6">
        {/* 2. Category Selectors (Frosted Glass with IconBadge) */}
        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2.5">
            1. Dəstək Olmaq İstədiyiniz Sahə:
          </label>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {categories.map((c) => {
              const Icon = c.icon;
              const isSelected = category === c.id;
              return (
                <button
                  key={c.id}
                  type="button"
                  onClick={() => setCategory(c.id)}
                  className={`p-3.5 rounded-2xl text-left border transition-all flex items-center gap-3 ${
                    isSelected
                      ? 'border-indo-green bg-emerald-50/70 shadow-sm ring-1 ring-indo-green'
                      : 'border-gray-200/80 bg-white/60 hover:bg-white hover:border-gray-300'
                  }`}
                >
                  <IconBadge 
                    icon={Icon} 
                    tone={isSelected ? "green" : "neutral"} 
                    size="sm" 
                  />
                  <span className="text-xs sm:text-sm font-bold text-indo-dark leading-snug">
                    {c.label}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* 3. Amount Selectors */}
        <div>
          <label className="block text-xs uppercase tracking-wider font-semibold text-gray-500 mb-2.5">
            2. İanə Məbləği ({frequency === 'monthly' ? 'Hər Ay' : 'AZN'}):
          </label>
          <div className="grid grid-cols-3 sm:grid-cols-6 gap-2.5">
            {presets.map((val) => (
              <button
                key={val}
                type="button"
                onClick={() => handlePresetClick(val)}
                className={`py-3 px-2 rounded-2xl text-sm sm:text-base font-bold transition-all text-center border ${
                  !customAmount && selectedAmount === val
                    ? 'bg-indo-coral text-white border-indo-coral shadow-sm shadow-indo-coral/30'
                    : 'bg-white/80 text-gray-800 border-gray-200 hover:border-indo-coral/40'
                }`}
              >
                {val} ₼
              </button>
            ))}

            {/* Custom Input */}
            <div className="relative">
              <input
                type="number"
                placeholder="Digər"
                min="1"
                value={customAmount}
                onChange={handleCustomChange}
                className={`w-full h-full py-3 px-2 rounded-2xl text-center text-sm font-bold border transition-all focus:outline-none focus:ring-2 focus:ring-indo-coral ${
                  customAmount
                    ? 'border-indo-coral bg-indo-coral/10 text-indo-dark ring-1 ring-indo-coral'
                    : 'border-gray-200 bg-white/80 text-gray-800'
                }`}
              />
              <span className="absolute right-2.5 top-3.5 text-xs text-gray-400 font-bold pointer-events-none">
                ₼
              </span>
            </div>
          </div>
        </div>

        {/* 4. Live Impact Feedback Banner */}
        <div className="bg-emerald-50/60 border border-emerald-200/70 rounded-2xl p-4 flex items-center gap-3">
          <IconBadge icon={ShieldCheck} tone="green" size="sm" />
          <div className="text-xs sm:text-sm text-gray-700">
            <span className="font-bold text-indo-dark">{activeAmount || 0} AZN</span> töhfəniz ilə:{' '}
            <span className="font-medium text-emerald-900">{getImpactDescription(activeAmount, category)}</span>
          </div>
        </div>

        {/* 5. CTAs and Bank Details Option */}
        <div className="pt-2 flex flex-col sm:flex-row gap-3">
          <button
            type="submit"
            className="flex-1 py-4 px-6 rounded-2xl bg-indo-coral hover:bg-indo-coralDark text-white font-bold text-base transition-all shadow-md shadow-indo-coral/25 hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2 group"
          >
            <Heart className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
            <span>
              {frequency === 'monthly' ? 'Hər Ay ' : ''}{activeAmount || 0} ₼ İanə Et
            </span>
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </button>

          <button
            type="button"
            onClick={() => setShowBankModal(true)}
            className="py-4 px-5 rounded-2xl border border-gray-200/90 bg-white hover:bg-gray-50 text-gray-700 font-semibold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
          >
            <Building2 className="w-4 h-4 text-indo-dark" />
            <span>Bank Hesabı (IBAN)</span>
          </button>
        </div>

        {/* 6. Trust Badges */}
        <div className="pt-3 border-t border-gray-100 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-500">
          <div className="flex items-center gap-1.5 text-emerald-800 font-medium">
            <ShieldCheck className="w-4 h-4 text-indo-green" />
            <span>256-Bit SSL Şifrələnmə • 100% Şəffaflıq</span>
          </div>

          <div className="flex items-center gap-2 text-gray-400">
            <span>Ödəniş:</span>
            <span className="font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">Apple Pay</span>
            <span className="font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">Visa / MC</span>
            <span className="font-semibold text-gray-600 bg-gray-100 px-2 py-0.5 rounded">Birbank / ABB</span>
          </div>
        </div>

        {/* Success alert */}
        {submittedSuccess && (
          <div className="p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center gap-3 animate-in fade-in">
            <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0" />
            <div className="text-sm">
              <span className="font-bold">Təşəkkür edirik!</span> {activeAmount} AZN dəyərində xeyirxah dəstəyiniz qeydə alındı. Şəffaflıq hesabatımızda əks olunacaqdır.
            </div>
          </div>
        )}
      </form>

      {/* Bank Transfer Modal */}
      {showBankModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4 animate-in fade-in">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-gray-100">
            <h4 className="text-lg font-bold text-indo-dark flex items-center gap-2">
              <Building2 className="w-5 h-5 text-indo-green" />
              <span>Rəsmi Bank Hesab Nömrələri</span>
            </h4>
            <p className="text-xs text-gray-500 mt-1 mb-4">
              Bank tətbiqləri (Birbank, ABB və s.) vasitəsilə birbaşa təşkilat hesabımıza köçürmə edə bilərsiniz.
            </p>

            <div className="space-y-3 bg-gray-50 p-4 rounded-2xl text-xs border border-gray-200">
              <div>
                <span className="text-gray-400 block font-medium">Təşkilatın Adı:</span>
                <span className="font-bold text-gray-800">{siteConfig.bankDetails.accountName}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">Bank Adı:</span>
                <span className="font-bold text-gray-800">{siteConfig.bankDetails.bankName}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">VÖEN:</span>
                <span className="font-bold text-gray-800">{siteConfig.voen}</span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">IBAN (AZN):</span>
                <span className="font-mono font-bold text-indo-dark bg-white p-2 rounded-xl border border-gray-200 block text-xs mt-1">
                  {siteConfig.bankDetails.ibanAzn}
                </span>
              </div>
              <div>
                <span className="text-gray-400 block font-medium">SWIFT / BİK:</span>
                <span className="font-mono font-bold text-gray-800">{siteConfig.bankDetails.swift}</span>
              </div>
            </div>

            <button
              onClick={() => setShowBankModal(false)}
              className="mt-5 w-full py-2.5 rounded-xl bg-indo-dark text-white font-semibold text-xs hover:bg-indo-dark/90 transition-colors"
            >
              Bağla
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
