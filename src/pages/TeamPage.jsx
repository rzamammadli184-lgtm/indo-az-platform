import React, { useState } from 'react';
import { 
  Users, 
  ArrowRight,
  ShieldCheck
} from 'lucide-react';
import { teamMembers, siteConfig } from '../data/siteData';
import ParticleAura from '../components/ParticleAura';

export default function TeamPage({ onOpenVolunteer }) {
  const [activeCategory, setActiveCategory] = useState('all');

  const categories = [
    { id: 'all', label: 'Bütün Komanda' },
    { id: 'rəhbərlik', label: 'Rəhbərlik və İdarə Heyəti' },
    { id: 'koordinator', label: 'Layihə Koordinatorları' },
  ];

  const filteredTeam = teamMembers.filter(m => {
    if (activeCategory === 'all') return true;
    if (activeCategory === 'rəhbərlik') return m.role.toLowerCase().includes('sədr') || m.role.toLowerCase().includes('idarə') || m.role.toLowerCase().includes('direktor');
    if (activeCategory === 'koordinator') return m.role.toLowerCase().includes('koordinator') || m.role.toLowerCase().includes('mütəxəssis');
    return true;
  });

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen transition-colors duration-300">
      
      {/* 1. Header with Particle Aura */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-emerald-950/10 dark:border-white/5">
        <ParticleAura />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
            <span>İnsan Kapitalı və Fədakarlıq</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
            Komandamız və <span className="text-[#E88560]">Könüllülər Şəbəkəsi</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {siteConfig.legalName} olaraq ən böyük gücümüz — xeyirxahlıq yolunda təmənnasız birləşən rəhbərliyimiz və könüllülərimizdir.
          </p>

          {/* Filter Categories */}
          <div className="pt-6 flex flex-wrap justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setActiveCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  activeCategory === cat.id
                    ? 'bg-[#E88560] text-white shadow-md shadow-[#E88560]/30 scale-105'
                    : 'bg-white hover:bg-emerald-50 text-slate-700 border border-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-gray-300 dark:border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Team Cards Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredTeam.map((member) => (
            <div
              key={member.id}
              className="slide-glass-card rounded-3xl overflow-hidden group hover:-translate-y-1.5 transition-all duration-300 flex flex-col justify-between"
            >
              <div>
                {/* Photo */}
                <div className="relative h-72 overflow-hidden bg-emerald-950">
                  <img
                    src={member.image}
                    alt={member.name}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                  <div className="absolute bottom-4 left-4 right-4">
                    <span className="text-[11px] font-bold text-[#5ECDAF] bg-[#08221B]/90 backdrop-blur-md px-3 py-1 rounded-full border border-[#5ECDAF]/30 inline-block mb-1.5">
                      İctimai Birlik
                    </span>
                    <h3 className="text-xl font-bold text-white tracking-tight">
                      {member.name}
                    </h3>
                    <p className="text-xs text-[#E88560] font-semibold mt-0.5">
                      {member.role}
                    </p>
                  </div>
                </div>

                {/* Bio */}
                <div className="p-6 space-y-3">
                  <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                    {member.bio}
                  </p>
                </div>
              </div>

              {/* Card Footer */}
              <div className="p-6 pt-4 border-t border-emerald-950/10 dark:border-white/10 mt-2 flex items-center justify-between text-xs text-slate-500 dark:text-gray-400">
                <span className="flex items-center gap-1.5">
                  <ShieldCheck className="w-3.5 h-3.5 text-[#007052] dark:text-[#5ECDAF]" />
                  <span>Rəsmi Nümayəndə</span>
                </span>
                <span className="text-slate-400 dark:text-gray-500">İNDO Heyəti</span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 3. Volunteer Network Overview */}
      <section className="py-20 border-t border-emerald-950/10 dark:border-white/5 bg-[#EBF4F0] dark:bg-[#051813] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            
            <div className="lg:col-span-6 space-y-6">
              <span className="text-xs uppercase tracking-wider text-[#007052] dark:text-[#5ECDAF] font-semibold bg-[#007052]/10 dark:bg-[#5ECDAF]/10 px-3 py-1 rounded-full border border-[#007052]/20 dark:border-[#5ECDAF]/20">
                Böyük Ailəmiz
              </span>
              <h2 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight leading-tight">
                Gənclərimizin Enerjisi ilə <br />
                <span className="text-[#E88560]">Hər Qapıya Çatırıq</span>
              </h2>
              <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                İNDO könüllüləri təkcə paytaxtda deyil, Şamaxı, Gəncə, Sumqayıt və digər bölgələrdə təmənnasız fəaliyyət göstərərək ailələrin ərzaq təminatı, tələbələrin dərs hazırlığı və tədbirlərin təşkilində ön cərgədədir.
              </p>

              {/* Stats Grid */}
              <div className="grid grid-cols-3 gap-4 pt-2">
                <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-center shadow-sm dark:shadow-none">
                  <div className="text-2xl sm:text-3xl font-black text-[#007052] dark:text-[#5ECDAF]">150+</div>
                  <div className="text-xs text-slate-600 dark:text-gray-300 mt-1">Aktiv Könüllü</div>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-center shadow-sm dark:shadow-none">
                  <div className="text-2xl sm:text-3xl font-black text-[#E88560]">14</div>
                  <div className="text-xs text-slate-600 dark:text-gray-300 mt-1">Bölgə və Şəhər</div>
                </div>
                <div className="p-4 rounded-2xl bg-white dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-center shadow-sm dark:shadow-none">
                  <div className="text-2xl sm:text-3xl font-black text-[#0D2B24] dark:text-white">30+</div>
                  <div className="text-xs text-slate-600 dark:text-gray-300 mt-1">Tələbə Səfiri</div>
                </div>
              </div>

              <div className="pt-4">
                <button
                  onClick={onOpenVolunteer}
                  className="px-8 py-4 rounded-2xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-sm transition-all shadow-lg shadow-[#E88560]/20 flex items-center gap-3"
                >
                  <Users className="w-4 h-4" />
                  <span>Könüllülər Cərgəsinə Qoşulun</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            </div>

            {/* Volunteer Roles Showcase */}
            <div className="lg:col-span-6 space-y-4">
              <div className="slide-glass-card rounded-2xl p-5 space-y-2">
                <h4 className="text-base font-bold text-[#0D2B24] dark:text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
                  <span>Sosial Monitorinq və Ziyarət Qrupu</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                  Ailələrlə görüşür, ehtiyacları dəqiqləşdirir və sovqatların şəxsən təhvil verilməsini icra edir.
                </p>
              </div>

              <div className="slide-glass-card rounded-2xl p-5 space-y-2">
                <h4 className="text-base font-bold text-[#0D2B24] dark:text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#E88560]"></span>
                  <span>Təhsil və Repetitorluq Dəstəyi</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                  Aztəminatlı ailələrin məktəbli övladlarına fənlər üzrə onlayn və əyani dərslər keçən müəllim və tələbələr.
                </p>
              </div>

              <div className="slide-glass-card rounded-2xl p-5 space-y-2">
                <h4 className="text-base font-bold text-[#0D2B24] dark:text-white flex items-center gap-2">
                  <span className="w-2 h-2 rounded-full bg-[#0D2B24] dark:bg-white"></span>
                  <span>Media, Foto və Çəkiliş Komandası</span>
                </h4>
                <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                  Şəffaflıq videolarının çəkilişi, montajı və ictimaiyyətlə əlaqələrin peşəkar səviyyədə təminatı.
                </p>
              </div>
            </div>

          </div>
        </div>
      </section>

    </div>
  );
}
