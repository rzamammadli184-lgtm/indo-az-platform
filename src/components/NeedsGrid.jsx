import React from 'react';
import { Heart, UtensilsCrossed, Star, Gift, ArrowRight } from 'lucide-react';
import { IconBadge } from './Icons';
import ParticleAura from './ParticleAura';

export default function NeedsGrid({ onSelectCategory }) {
  const needs = [
    {
      id: 'Ümumi fond',
      title: 'Ümumi ianə',
      desc: 'Ehtiyacı olanlara təcili yardım.',
      icon: Heart,
      tag: 'Təcili Fond',
    },
    {
      id: 'Ərzaq yardımı',
      title: 'Ərzaq yardımı',
      desc: 'Az təminatlı ailələrə ərzaq dəstəyi.',
      icon: UtensilsCrossed,
      tag: 'Aylıq Səbət',
    },
    {
      id: 'Qazi və Şəhid ailələri',
      title: 'Müharibə iştirakçıları',
      desc: 'İştirakçılara maddi və sosial yardım.',
      icon: Star,
      tag: 'Zəfər Borcu',
    },
    {
      id: 'Bir ailənin sevinci',
      title: 'Bir ailənin sevinci',
      desc: 'Hər ay keçirilən kampaniya.',
      icon: Gift,
      tag: 'Müntəzəm Dəstək',
    },
  ];

  return (
    <section className="relative py-24 sm:py-32 bg-[#EFF6F2] dark:bg-[#061C16] text-[#0D2B24] dark:text-white overflow-hidden border-b border-emerald-950/10 dark:border-white/5 transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20 space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
            <span>Geniş Fəaliyyət Sahəmiz</span>
          </div>

          <h2 className="text-3xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
            Yalnız təhsil yox. <br className="sm:hidden" />
            <span className="text-[#E88560]">Hər ehtiyac üçün.</span>
          </h2>

          <p className="text-sm sm:text-base text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Hər bir ianə birbaşa təyinatı üzrə ayrılır və ən çox ehtiyac duyan insanlara şəffaf şəkildə çatdırılır.
          </p>
        </div>

        {/* 4 Cards Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {needs.map((item, idx) => {
            const Icon = item.icon;
            return (
              <div
                key={idx}
                onClick={() => onSelectCategory(item.id)}
                className="slide-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between cursor-pointer group hover:-translate-y-1.5 transition-all duration-300 min-h-[260px] relative overflow-hidden"
              >
                <div className="space-y-5">
                  <div className="flex items-center justify-between">
                    <IconBadge 
                      icon={Icon} 
                      tone="glassEmerald" 
                      size="lg" 
                      className="group-hover:scale-110 transition-transform" 
                    />
                    <span className="text-[11px] font-semibold uppercase tracking-wider text-[#007052] dark:text-[#5ECDAF]/80 bg-[#007052]/10 dark:bg-[#5ECDAF]/10 px-2.5 py-1 rounded-full border border-[#007052]/20 dark:border-[#5ECDAF]/20">
                      {item.tag}
                    </span>
                  </div>

                  <div>
                    <h3 className="text-xl font-bold text-[#0D2B24] dark:text-white group-hover:text-[#007052] dark:group-hover:text-[#5ECDAF] transition-colors tracking-tight">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 mt-2 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-emerald-950/10 dark:border-white/10 flex items-center justify-between text-xs font-semibold text-[#DF7A58] dark:text-[#E88560] group-hover:text-[#0D2B24] dark:group-hover:text-white transition-colors">
                  <span>Dəstək Ol</span>
                  <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
