import React, { useState } from 'react';
import { 
  Search, 
  Heart, 
  Users, 
  CheckCircle2
} from 'lucide-react';
import { campaigns } from '../data/siteData';
import ParticleAura from '../components/ParticleAura';

export default function CampaignsPage({ onSelectCampaign }) {
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [detailModalCampaign, setDetailModalCampaign] = useState(null);

  const categories = [
    { id: 'all', label: 'Bütün Layihələr' },
    { id: 'Təhsil', label: 'Təhsil və Tələbələr' },
    { id: 'Ərzaq yardımı', label: 'Ərzaq Dəstəyi' },
    { id: 'Müharibə iştirakçılarına dəstək', label: 'Qazi və Şəhid Ailələri' },
    { id: 'Ümumi ianə', label: 'Təcili və Regionlar' },
  ];

  const filteredCampaigns = campaigns.filter(c => {
    const matchesCategory = selectedCategory === 'all' || c.category === selectedCategory;
    const matchesSearch = c.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          c.desc.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          c.tag.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen transition-colors duration-300">
      
      {/* 1. Page Header with Particle Aura */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-emerald-950/10 dark:border-white/5">
        <ParticleAura />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
            <span>Şəffaf Yardım Fondu</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
            Aktiv <span className="text-[#E88560]">Yardım Kampaniyaları</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Hər bir layihəmiz komissiyamız tərəfindən yerində araşdırılmış, sənədləşdirilmiş və ictimai nəzarətə açıq şəkildə həyata keçirilir.
          </p>

          {/* Search Bar & Filters */}
          <div className="pt-8 max-w-2xl mx-auto flex flex-col sm:flex-row gap-3">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-slate-400 dark:text-gray-400 absolute left-4 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                placeholder="Kampaniya və ya ehtiyac axtarın..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-11 pr-4 py-3.5 rounded-2xl bg-white dark:bg-white/5 border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-400 text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF] transition-all shadow-sm dark:shadow-none backdrop-blur-md"
              />
            </div>
          </div>

          {/* Category Tabs */}
          <div className="pt-4 flex flex-wrap items-center justify-center gap-2">
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => setSelectedCategory(cat.id)}
                className={`px-4 py-2.5 rounded-xl text-xs sm:text-sm font-semibold transition-all ${
                  selectedCategory === cat.id
                    ? 'bg-[#E88560] text-white shadow-md shadow-[#E88560]/30 scale-105'
                    : 'bg-white hover:bg-emerald-50/70 text-slate-700 border border-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 dark:text-gray-300 dark:border-white/10'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Campaigns Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {filteredCampaigns.length === 0 ? (
          <div className="text-center py-20 slide-glass-card rounded-3xl p-8 max-w-md mx-auto">
            <Heart className="w-12 h-12 text-slate-400 dark:text-gray-500 mx-auto mb-3" />
            <h3 className="text-xl font-bold text-[#0D2B24] dark:text-white">Nəticə tapılmadı</h3>
            <p className="text-sm text-slate-600 dark:text-gray-400 mt-1">Axtarış meyarlarınıza uyğun aktiv kampaniya tapılmadı.</p>
            <button
              onClick={() => { setSelectedCategory('all'); setSearchQuery(''); }}
              className="mt-4 px-4 py-2 rounded-xl bg-emerald-950/10 dark:bg-white/10 text-[#0D2B24] dark:text-white text-xs font-semibold hover:bg-emerald-950/15 dark:hover:bg-white/15"
            >
              Filtri sıfırla
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {filteredCampaigns.map((camp) => (
              <div
                key={camp.id}
                className="slide-glass-card rounded-3xl overflow-hidden flex flex-col justify-between group hover:-translate-y-1.5 transition-all duration-300"
              >
                {/* Image & Badges */}
                <div>
                  <div className="relative h-56 sm:h-60 overflow-hidden">
                    <img
                      src={camp.image}
                      alt={camp.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

                    {/* Top Badges */}
                    <div className="absolute top-4 left-4 right-4 flex items-center justify-between">
                      <span className="px-3 py-1 rounded-full bg-white/95 dark:bg-[#08221B]/90 backdrop-blur-md text-[11px] font-bold text-[#007052] dark:text-[#5ECDAF] border border-[#007052]/20 dark:border-[#5ECDAF]/30">
                        {camp.category}
                      </span>
                      <span className="px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md text-[10px] font-semibold text-white">
                        {camp.badge || 'Aktiv'}
                      </span>
                    </div>

                    {/* Supporter Badge Bottom */}
                    <div className="absolute bottom-3 left-4 flex items-center gap-2 text-xs text-white/90">
                      <Users className="w-3.5 h-3.5 text-[#5ECDAF]" />
                      <span className="font-semibold">{camp.donorsCount} həmrəy insan</span>
                    </div>
                  </div>

                  {/* Body Content */}
                  <div className="p-6 sm:p-7 space-y-3">
                    <span className="text-xs font-semibold text-[#DF7A58] dark:text-[#E88560] uppercase tracking-wider">
                      {camp.tag}
                    </span>
                    <h3 className="text-xl font-bold text-[#0D2B24] dark:text-white group-hover:text-[#007052] dark:group-hover:text-[#5ECDAF] transition-colors leading-snug">
                      {camp.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal line-clamp-3">
                      {camp.desc}
                    </p>
                  </div>
                </div>

                {/* Card Action Footer */}
                <div className="p-6 pt-4 border-t border-emerald-950/10 dark:border-white/10 mt-2 flex items-center gap-3">
                  <button
                    onClick={() => setDetailModalCampaign(camp)}
                    className="flex-1 py-3 px-3 rounded-xl bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 border border-emerald-950/10 dark:border-white/15 text-xs font-bold text-[#0D2B24] dark:text-gray-200 transition-colors text-center"
                  >
                    Ətraflı Məlumat
                  </button>

                  <button
                    onClick={() => onSelectCampaign(camp)}
                    className="flex-1 py-3 px-3 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white text-xs font-bold transition-all shadow-md shadow-[#E88560]/20 flex items-center justify-center gap-1.5"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white" />
                    <span>Həmrəy Ol</span>
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </section>

      {/* 3. Verification Protocol Infographic */}
      <section className="py-20 border-t border-emerald-950/10 dark:border-white/5 bg-[#EBF4F0] dark:bg-[#051813] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#007052] dark:text-[#5ECDAF] font-semibold bg-[#007052]/10 dark:bg-[#5ECDAF]/10 px-3 py-1 rounded-full border border-[#007052]/20 dark:border-[#5ECDAF]/20">
              Şəffaflıq Standartı
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
              Ehtiyac Sahibləri Necə Seçilir?
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-300">
              Hər bir layihəmiz 3 pilləli ciddi yoxlama mərhələsindən keçdikdən sonra ictimaiyyətə təqdim olunur.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="slide-glass-card rounded-3xl p-7 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black text-lg flex items-center justify-center">
                1
              </div>
              <h4 className="text-lg font-bold text-[#0D2B24] dark:text-white">Sənədlərin Qəbulu</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                Aztəminatlılıq arayışı, tələbəlik statusu, tibbi epikriz və ya qazi şəhadətnaməsi hüquqşünaslarımız tərəfindən araşdırılır.
              </p>
            </div>

            <div className="slide-glass-card rounded-3xl p-7 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black text-lg flex items-center justify-center">
                2
              </div>
              <h4 className="text-lg font-bold text-[#0D2B24] dark:text-white">Yerində Monitorinq</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                İctimai birliyin könüllü və sosial işçiləri ailənin yaşadığı ünvana gedərək real ehtiyacı bilavasitə yerində dəqiqləşdirir.
              </p>
            </div>

            <div className="slide-glass-card rounded-3xl p-7 space-y-3">
              <div className="w-10 h-10 rounded-full bg-[#007052] dark:bg-[#5ECDAF] text-white dark:text-[#08221B] font-black text-lg flex items-center justify-center">
                3
              </div>
              <h4 className="text-lg font-bold text-[#0D2B24] dark:text-white">Yardım və Açıq Hesabat</h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                Yardım təhvil verildikdən sonra video və foto akt tərtib edilir, saytda və rəsmi hesabatlarda şəffaf dərc olunur.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Detailed Campaign Modal */}
      {detailModalCampaign && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/60 dark:bg-black/80 backdrop-blur-md animate-in fade-in">
          <div className="slide-glass-card rounded-3xl max-w-xl w-full p-6 sm:p-8 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-start justify-between">
              <div>
                <span className="text-xs font-bold text-[#DF7A58] dark:text-[#E88560] uppercase">
                  {detailModalCampaign.category}
                </span>
                <h3 className="text-2xl font-bold text-[#0D2B24] dark:text-white mt-1">
                  {detailModalCampaign.title}
                </h3>
              </div>
              <button
                onClick={() => setDetailModalCampaign(null)}
                className="w-8 h-8 rounded-full bg-emerald-950/10 hover:bg-emerald-950/20 dark:bg-white/10 dark:hover:bg-white/20 text-[#0D2B24] dark:text-white flex items-center justify-center"
              >
                ✕
              </button>
            </div>

            <div className="h-52 rounded-2xl overflow-hidden">
              <img
                src={detailModalCampaign.image}
                alt={detailModalCampaign.title}
                className="w-full h-full object-cover"
              />
            </div>

            <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
              {detailModalCampaign.desc}
            </p>

            <div className="p-4 rounded-2xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 space-y-2 text-xs">
              <div className="flex items-center gap-2 text-[#007052] dark:text-[#5ECDAF] font-semibold">
                <CheckCircle2 className="w-4 h-4" />
                <span>Rəsmi Monitorinq Komissiyası Tərəfindən Təsdiqlənib</span>
              </div>
              <p className="text-slate-600 dark:text-gray-400">
                Bu layihəyə edilən bütün ianələr 100% təyinatı üzrə sərf edilir və fəaliyyət hesabatı dərc olunur.
              </p>
            </div>

            <div className="flex gap-3 pt-2">
              <button
                onClick={() => setDetailModalCampaign(null)}
                className="flex-1 py-3 rounded-xl bg-emerald-950/10 hover:bg-emerald-950/15 dark:bg-white/10 dark:hover:bg-white/15 text-[#0D2B24] dark:text-white text-xs font-bold"
              >
                Bağla
              </button>
              <button
                onClick={() => {
                  const camp = detailModalCampaign;
                  setDetailModalCampaign(null);
                  onSelectCampaign(camp);
                }}
                className="flex-1 py-3 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white text-xs font-bold flex items-center justify-center gap-2"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>İndi İanə Et</span>
              </button>
            </div>
          </div>
        </div>
      )}

    </div>
  );
}
