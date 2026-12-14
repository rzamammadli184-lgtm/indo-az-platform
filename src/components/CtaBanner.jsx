import React from 'react';
import { ArrowRight, Phone, Mail } from 'lucide-react';
import ParticleAura from './ParticleAura';
import { siteConfig } from '../data/siteData';

export default function CtaBanner({ onOpenDonate }) {
  return (
    <section className="relative py-28 sm:py-36 bg-gradient-to-b from-[#EFF6F2] to-[#E6F1EC] dark:from-[#041510] dark:to-[#041510] text-[#0D2B24] dark:text-white overflow-hidden text-center border-t border-emerald-950/10 dark:border-white/5 transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10 space-y-8 sm:space-y-10">
        
        {/* Logo Emblem */}
        <div className="flex flex-col items-center justify-center space-y-3">
          <div className="w-20 h-20 sm:w-24 sm:h-24 p-3 rounded-3xl bg-white/85 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 backdrop-blur-md flex items-center justify-center shadow-lg">
            <img 
              src="/assets/logo.svg" 
              alt="indo.az loqo" 
              className="w-full h-full object-contain dark:filter dark:brightness-0 dark:invert"
            />
          </div>
          <span className="text-xl sm:text-2xl font-bold tracking-wider text-[#0D2B24] dark:text-white">
            indo.az
          </span>
        </div>

        {/* Heading */}
        <h2 className="text-4xl sm:text-6xl lg:text-7xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-[1.15]">
          Dəyişikliyin <span className="text-[#E88560]">bir hissəsi ol.</span>
        </h2>

        {/* Primary CTA Button */}
        <div className="pt-2 flex justify-center">
          <button
            onClick={onOpenDonate}
            className="px-10 sm:px-14 py-5 sm:py-6 rounded-full bg-[#E88560] hover:bg-[#d87652] text-white dark:text-[#061C16] dark:hover:text-black font-extrabold text-lg sm:text-xl transition-all duration-300 shadow-xl shadow-[#E88560]/30 hover:shadow-2xl hover:scale-105 flex items-center gap-3.5 group cursor-pointer"
          >
            <span>ianə et → indo.az</span>
            <ArrowRight className="w-6 h-6 stroke-[2.5] group-hover:translate-x-1.5 transition-transform" />
          </button>
        </div>

        {/* Hotline & Email */}
        <div className="pt-6 flex flex-wrap items-center justify-center gap-6 sm:gap-8 text-xs sm:text-sm text-slate-600 dark:text-gray-300 font-medium">
          <a 
            href={`tel:${(siteConfig.phones?.[0] || '+994 50 541 80 49').replace(/\s+/g, '')}`}
            className="flex items-center gap-2 hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors"
          >
            <Phone className="w-4 h-4 text-[#007052] dark:text-[#5ECDAF]" />
            <span>Qaynar xətt: {siteConfig.phones?.[0] || '+994 50 541 80 49'}</span>
          </a>
          <span className="hidden sm:inline text-slate-400 dark:text-gray-600">•</span>
          <a 
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-2 hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors"
          >
            <Mail className="w-4 h-4 text-[#007052] dark:text-[#5ECDAF]" />
            <span>{siteConfig.email}</span>
          </a>
        </div>

      </div>
    </section>
  );
}
