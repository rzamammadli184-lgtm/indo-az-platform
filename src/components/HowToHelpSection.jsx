import React, { useState } from 'react';
import { ChevronRight, ArrowRight } from 'lucide-react';
import ParticleAura from './ParticleAura';

export default function HowToHelpSection({ onStartDonation }) {
  const [selectedStepAmount, setSelectedStepAmount] = useState(100);

  const amounts = [20, 50, 100, 150, 200, 300];

  const handleChooseAndDonate = (amount) => {
    setSelectedStepAmount(amount);
    if (onStartDonation) {
      onStartDonation(amount);
    }
  };

  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-b from-[#EFF6F2] via-[#FFFFFF] to-[#EFF6F2] dark:from-[#08221B] dark:via-[#0D3027] dark:to-[#08221B] text-[#0D2B24] dark:text-white overflow-hidden border-b border-emerald-950/10 dark:border-white/5 transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
            <span>Sadə və Rahat Proses</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
            Köməyə necə <span className="text-[#E88560]">başlamaq olar</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Yalnız bir neçə sadə addımla cəmiyyətimizdə real dəyişikliyin bir hissəsi ola bilərsiniz.
          </p>
        </div>

        {/* 3 Step Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 lg:gap-8 items-stretch">
          
          {/* Step 1: Qeydiyyatdan keç */}
          <div className="relative">
            <div className="slide-glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black text-xl flex items-center justify-center shadow-md">
                  1
                </div>

                <h3 className="text-2xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                  Qeydiyyatdan keç
                </h3>

                <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                  Qeydiyyatdan keç və yaxşılıq paylaşmağı sevən insanların hissəsi ol.
                </p>
              </div>

              <div className="pt-6 border-t border-emerald-950/10 dark:border-white/10 text-xs text-slate-500 dark:text-gray-400">
                1 dəqiqə ərzində qoşulun
              </div>
            </div>

            <div className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#08221B] border border-emerald-950/15 dark:border-white/10 items-center justify-center text-[#E88560] shadow-md">
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </div>
          </div>

          {/* Step 2: İanə seç */}
          <div className="relative">
            <div className="slide-glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300 border-[#007052]/20 dark:border-[#5ECDAF]/20">
              <div className="space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black text-xl flex items-center justify-center shadow-md">
                  2
                </div>

                <div>
                  <h3 className="text-2xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                    İanə seç
                  </h3>
                  <p className="text-sm text-slate-600 dark:text-gray-300 mt-1 leading-relaxed font-normal">
                    Kateqoriyanı və məbləği seç.
                  </p>
                </div>

                {/* Amount Grid */}
                <div className="grid grid-cols-3 gap-2.5 pt-2">
                  {amounts.map((amt) => {
                    const isSelected = selectedStepAmount === amt;
                    return (
                      <button
                        key={amt}
                        type="button"
                        onClick={() => setSelectedStepAmount(amt)}
                        className={`py-2.5 px-2 rounded-xl text-xs sm:text-sm font-bold transition-all ${
                          isSelected
                            ? 'bg-[#E88560] text-white shadow-md shadow-[#E88560]/30 scale-105'
                            : 'bg-emerald-950/5 hover:bg-emerald-950/10 text-[#0D2B24] border border-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-gray-200 dark:border-white/10'
                        }`}
                      >
                        {amt} AZN
                      </button>
                    );
                  })}
                </div>
              </div>

              <div className="pt-6">
                <button
                  type="button"
                  onClick={() => handleChooseAndDonate(selectedStepAmount)}
                  className="w-full py-3 rounded-xl bg-[#0D2B24] hover:bg-[#007052] text-white dark:bg-white/10 dark:hover:bg-white/15 border border-transparent dark:border-white/20 text-xs sm:text-sm font-bold transition-all flex items-center justify-center gap-2 dark:group-hover:border-[#E88560]/50"
                >
                  <span>{selectedStepAmount} AZN ilə İanə Et</span>
                  <ArrowRight className="w-4 h-4 text-[#E88560]" />
                </button>
              </div>
            </div>

            <div className="hidden lg:flex absolute -right-5 top-1/2 -translate-y-1/2 z-20 w-10 h-10 rounded-full bg-white dark:bg-[#08221B] border border-emerald-950/15 dark:border-white/10 items-center justify-center text-[#E88560] shadow-md">
              <ChevronRight className="w-6 h-6 stroke-[2.5]" />
            </div>
          </div>

          {/* Step 3: Xoşbəxtliyi paylaş */}
          <div className="relative">
            <div className="slide-glass-card rounded-3xl p-7 sm:p-8 h-full flex flex-col justify-between group hover:-translate-y-1 transition-all duration-300">
              <div className="space-y-5">
                <div className="w-12 h-12 rounded-full bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black text-xl flex items-center justify-center shadow-md">
                  3
                </div>

                <h3 className="text-2xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                  Xoşbəxtliyi paylaş
                </h3>

                <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                  Daha az imkanlılarla xoşbəxtlik paylaşmaq və başqaları üçün daha çox yaxşılıq etmək.
                </p>
              </div>

              <div className="pt-6 border-t border-emerald-950/10 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold flex items-center gap-2">
                <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
                <span>Hər bir ianə təbəssümə çevrilir</span>
              </div>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
