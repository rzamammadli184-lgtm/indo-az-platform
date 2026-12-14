import React from 'react';
import { GraduationCap, Star, BookOpen, Check, ArrowRight } from 'lucide-react';
import { IconBadge } from './Icons';
import ParticleAura from './ParticleAura';

export default function EducationSpotlight({ onSupportEducation }) {
  return (
    <section className="relative py-24 sm:py-32 bg-gradient-to-b from-[#F4F8F6] via-[#FFFFFF] to-[#F4F8F6] dark:from-[#08221B] dark:via-[#0D3027] dark:to-[#08221B] text-[#0D2B24] dark:text-white overflow-hidden border-t border-b border-emerald-950/5 dark:border-white/5 transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
              <span>Prioritet Sahəmiz</span>
            </div>

            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-[1.15]">
              Təhsil hər <br className="hidden sm:inline" />
              <span className="text-[#E88560]">gəncin haqqıdır</span>
            </h2>

            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 leading-relaxed font-normal max-w-xl">
              Təhsil kateqoriyasındakı ianələr tələbələrin təhsil haqqının ödənilməsinə, təqaüdlərə və ləvazimatlara yönəlir.
            </p>

            <div className="pt-4 flex flex-wrap gap-4 items-center">
              <button
                onClick={() => onSupportEducation('Təhsil haqqı')}
                className="px-8 py-4 rounded-2xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-lg shadow-[#E88560]/25 hover:shadow-xl hover:-translate-y-0.5 flex items-center gap-3"
              >
                <span>Təhsilə Dəstək Ol</span>
                <ArrowRight className="w-4 h-4" />
              </button>

              <div className="flex items-center gap-2 text-xs sm:text-sm text-slate-500 dark:text-gray-400">
                <span className="w-1.5 h-1.5 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
                <span>Hər bir tələbə sənədlə təsdiqlənir</span>
              </div>
            </div>
          </div>

          {/* Right Column: 3 Stacked Glass Cards */}
          <div className="lg:col-span-6 space-y-4 sm:space-y-5">
            
            {/* Card 1: Təhsil haqqı */}
            <div className="slide-glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-300 flex items-center justify-between gap-4 group hover:-translate-y-1">
              <div className="flex items-center gap-4 sm:gap-5">
                <IconBadge 
                  icon={GraduationCap} 
                  tone="glassEmerald" 
                  size="lg" 
                  className="group-hover:scale-105 transition-transform" 
                />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                    Təhsil haqqı
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 mt-0.5">
                    Tələbənin ödənişi ödənilir
                  </p>
                </div>
              </div>

              <div className="w-8 h-8 rounded-full bg-[#007052] dark:bg-[#5ECDAF] flex items-center justify-center text-white dark:text-[#08221B] shadow-sm shrink-0">
                <Check className="w-5 h-5 stroke-[2.5]" />
              </div>
            </div>

            {/* Card 2: Təqaüd */}
            <div className="slide-glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-300 flex items-center justify-between gap-4 group hover:-translate-y-1">
              <div className="flex items-center gap-4 sm:gap-5">
                <IconBadge 
                  icon={Star} 
                  tone="glassEmerald" 
                  size="lg" 
                  className="group-hover:scale-105 transition-transform" 
                />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                    Təqaüd
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 mt-0.5">
                    Tələbələr üçün maddi dəstək
                  </p>
                </div>
              </div>

              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium hidden sm:inline">Aylıq</span>
            </div>

            {/* Card 3: Ləvazimatlar */}
            <div className="slide-glass-card rounded-2xl sm:rounded-3xl p-5 sm:p-6 transition-all duration-300 flex items-center justify-between gap-4 group hover:-translate-y-1">
              <div className="flex items-center gap-4 sm:gap-5">
                <IconBadge 
                  icon={BookOpen} 
                  tone="glassEmerald" 
                  size="lg" 
                  className="group-hover:scale-105 transition-transform" 
                />
                <div>
                  <h3 className="text-lg sm:text-xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                    Ləvazimatlar
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 mt-0.5">
                    Kitablar və tədris ləvazimatları
                  </p>
                </div>
              </div>

              <span className="text-xs text-slate-500 dark:text-gray-400 font-medium hidden sm:inline">Tədris İli</span>
            </div>

          </div>

        </div>
      </div>
    </section>
  );
}
