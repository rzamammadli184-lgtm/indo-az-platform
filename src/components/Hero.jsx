import React from 'react';
import { 
  Heart, 
  ArrowRight, 
  ShieldCheck, 
  GraduationCap, 
  Gift, 
  MapPin, 
  Play
} from 'lucide-react';
import { stats } from '../data/siteData';
import { IconBadge } from './Icons';

export default function Hero({ onOpenDonate, onWatchReport }) {
  const iconMap = {
    Gift: Gift,
    GraduationCap: GraduationCap,
    MapPin: MapPin,
    ShieldCheck: ShieldCheck,
  };

  return (
    <section id="home" className="relative pt-32 pb-24 lg:pt-40 lg:pb-32 overflow-hidden bg-gradient-to-b from-[#EBF5F0] via-[#F7FBF9] to-[#EFF7F3] dark:from-[#0B251F] dark:via-[#0F3028] dark:to-[#0A201A] text-[#0D2B24] dark:text-white transition-colors duration-300">
      {/* Natural Atmospheric Lighting */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-96 bg-emerald-200/40 dark:bg-emerald-950/40 rounded-full blur-3xl pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="max-w-3xl mx-auto text-center space-y-6">
          
          {/* Authentic Team Trust Pill */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/80 dark:bg-white/10 backdrop-blur-md border border-emerald-950/10 dark:border-white/15 text-xs text-slate-700 dark:text-gray-200 shadow-sm animate-in fade-in">
            <div className="flex -space-x-1.5 items-center">
              <img className="w-5 h-5 rounded-full border border-white object-cover" src="/assets/person-1.jpg" alt="Komanda üzvü" />
              <img className="w-5 h-5 rounded-full border border-white object-cover" src="/assets/person-4.png" alt="Komanda üzvü" />
              <img className="w-5 h-5 rounded-full border border-white object-cover" src="/assets/person-5.jpg" alt="Komanda üzvü" />
            </div>
            <span className="font-medium">Rəsmi Könüllü və İctimai Birlik Komandası</span>
          </div>

          {/* Main Headline */}
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-[1.18]">
            Ürəklərə şəfa, <br className="hidden sm:inline" />
            <span className="text-indo-coral">həyatlara ümid</span> oluruq.
          </h1>

          {/* Subtitle */}
          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed font-normal">
            «İnkişafa doğru» (İNDO) xeyriyyə birliyi olaraq ehtiyac sahibi ailələrin, şəhid və qazi övladlarının, eləcə də tələbələrimizin təhsil yolunda güclü və şəffaf həmrəylik yaradırıq.
          </p>

          {/* Clean Dual CTAs */}
          <div className="pt-2 flex flex-col sm:flex-row items-center justify-center gap-3 sm:gap-4">
            <button
              onClick={onOpenDonate}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-indo-coral hover:bg-indo-coralDark text-white font-bold text-sm sm:text-base transition-all duration-200 shadow-md shadow-indo-coral/30 hover:shadow-lg hover:-translate-y-0.5 flex items-center justify-center gap-2.5 group"
            >
              <Heart className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
              <span>İndi İanə Et</span>
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </button>

            <button
              onClick={onWatchReport}
              className="w-full sm:w-auto px-6 py-4 rounded-2xl bg-white/85 hover:bg-white dark:bg-white/10 dark:hover:bg-white/15 text-[#0D2B24] dark:text-white font-semibold text-sm sm:text-base backdrop-blur-md border border-emerald-950/10 dark:border-white/20 shadow-sm transition-all flex items-center justify-center gap-2.5"
            >
              <div className="w-7 h-7 rounded-full bg-[#007052]/10 dark:bg-white/20 flex items-center justify-center text-[#007052] dark:text-white">
                <Play className="w-3.5 h-3.5 fill-current ml-0.5" />
              </div>
              <span>Oktyabr Hesabat Videosu</span>
            </button>
          </div>
        </div>

        {/* Live Impact Counters (Frosted Glassmorphism) */}
        <div className="mt-16 sm:mt-20 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((item, idx) => {
            const Icon = iconMap[item.icon] || ShieldCheck;
            return (
              <div
                key={idx}
                className="bg-white/80 dark:bg-white/[0.06] backdrop-blur-md border border-emerald-950/10 dark:border-white/10 rounded-3xl p-5 sm:p-6 hover:bg-white dark:hover:bg-white/[0.1] hover:border-[#007052]/30 dark:hover:border-white/20 shadow-md shadow-emerald-950/5 dark:shadow-none transition-all group"
              >
                <div className="mb-4">
                  <IconBadge icon={Icon} tone="white" size="md" />
                </div>
                <div className="text-3xl sm:text-4xl font-extrabold text-[#0D2B24] dark:text-white tracking-tight">
                  {item.value}
                </div>
                <div className="text-sm font-semibold text-[#007052] dark:text-gray-200 mt-1">
                  {item.label}
                </div>
                <div className="text-xs text-slate-500 dark:text-gray-400 mt-0.5 font-normal">
                  {item.sub}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
