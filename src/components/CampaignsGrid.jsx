import React, { useState } from 'react';
import { 
  Heart, 
  Users, 
  Calendar, 
  ArrowRight, 
  Tag, 
  MapPin,
  CheckCircle2
} from 'lucide-react';
import { campaigns } from '../data/siteData';

export default function CampaignsGrid({ onSelectCampaign }) {
  const [activeFilter, setActiveFilter] = useState('all');

  const filters = [
    { id: 'all', label: 'Bütün Təşəbbüslər' },
    { id: 'Təhsil', label: 'Təhsil və Təqaüd' },
    { id: 'Ərzaq yardımı', label: 'Ailələrə Ərzaq Dəstəyi' },
    { id: 'Müharibə iştirakçılarına dəstək', label: 'Şəhid və Qazi Ailələri' },
    { id: 'Sosial layihə', label: 'Sosial Layihələr' },
  ];

  const filteredCampaigns = activeFilter === 'all' 
    ? campaigns 
    : campaigns.filter(c => c.category === activeFilter);

  return (
    <section id="campaigns" className="py-24 bg-[#F4F7F5] relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14">
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indo-green/10 border border-indo-green/15 text-indo-green text-xs font-semibold tracking-wide mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-indo-green"></span>
              <span>Davam Edən Sosial Təşəbbüslərimiz</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-indo-dark tracking-tight">
              Aktiv Fəaliyyət və Kampaniyalar
            </h2>
            <p className="text-sm sm:text-base text-gray-600 mt-2 leading-relaxed">
              Hər bir layihəmiz konkret ailələrin, tələbələrin və həssas qrupların real ehtiyaclarına yönəlib. Həmrəylik göstərərək onların yanında olun.
            </p>
          </div>

          {/* Filter Pills with Glassmorphism */}
          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f.id}
                onClick={() => setActiveFilter(f.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  activeFilter === f.id
                    ? 'bg-indo-dark text-white shadow-sm'
                    : 'bg-white/80 backdrop-blur-sm text-gray-600 border border-gray-200/80 hover:bg-white hover:text-indo-dark'
                }`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        {/* Campaign Cards Grid (Clean, Professional, NO MONEY SCALE / PROGRESS BAR) */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredCampaigns.map((camp) => (
            <div
              key={camp.id}
              className="bg-white/85 backdrop-blur-md rounded-3xl overflow-hidden border border-gray-200/70 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group"
            >
              {/* Card Media Header */}
              <div>
                <div className="relative h-60 overflow-hidden bg-gray-100">
                  <img
                    src={camp.image}
                    alt={camp.title}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent"></div>

                  {/* Top Badges (Frosted glass) */}
                  <div className="absolute top-4 left-4 right-4 flex justify-between items-center">
                    <span className="px-3 py-1 rounded-full text-xs font-semibold bg-white/90 backdrop-blur-md text-indo-dark shadow-sm border border-white/50">
                      {camp.badge}
                    </span>
                    <span className="px-2.5 py-1 rounded-full text-[11px] font-medium bg-indo-dark/80 backdrop-blur-md text-white border border-white/10 flex items-center gap-1">
                      <Users className="w-3 h-3 text-indo-mint" />
                      <span>{camp.donorsCount} dəstəkçi</span>
                    </span>
                  </div>

                  {/* Bottom Category Pill */}
                  <div className="absolute bottom-3 left-4">
                    <span className="inline-block text-[11px] font-semibold text-white bg-indo-green/90 backdrop-blur-md px-3 py-1 rounded-lg border border-white/10">
                      {camp.tag}
                    </span>
                  </div>
                </div>

                {/* Card Narrative Content */}
                <div className="p-6 space-y-3">
                  <h3 className="text-lg sm:text-xl font-bold text-indo-dark group-hover:text-indo-green transition-colors leading-snug">
                    {camp.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-gray-600 line-clamp-3 leading-relaxed">
                    {camp.desc}
                  </p>
                </div>
              </div>

              {/* Card Footer Actions (NO PROGRESS BAR OR MONEY SCALE) */}
              <div className="p-6 pt-0">
                <div className="pt-4 border-t border-gray-100 flex items-center justify-between gap-3">
                  <div className="flex items-center gap-1.5 text-xs text-gray-500">
                    <CheckCircle2 className="w-4 h-4 text-indo-green" />
                    <span>Real ehtiyac təsdiqli</span>
                  </div>

                  <button
                    onClick={() => onSelectCampaign(camp)}
                    className="py-2.5 px-5 rounded-xl text-xs font-bold bg-indo-coral hover:bg-indo-coralDark text-white transition-all shadow-sm hover:shadow-md flex items-center gap-1.5 group/btn"
                  >
                    <Heart className="w-3.5 h-3.5 fill-white group-hover/btn:scale-110 transition-transform" />
                    <span>Həmrəy Ol</span>
                    <ArrowRight className="w-3.5 h-3.5 group-hover/btn:translate-x-0.5 transition-transform" />
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}

