import React, { useState } from 'react';
import { Users, Award, Mail, ChevronRight, CheckCircle2 } from 'lucide-react';
import { teamMembers } from '../data/siteData';

export default function TeamSection({ onOpenVolunteer }) {
  const [filter, setFilter] = useState('all');

  const categories = [
    { id: 'all', label: 'Bütün Komanda' },
    { id: 'Rəhbərlik', label: 'Rəhbərlik' },
    { id: 'İcra', label: 'İcraçı Heyət' },
    { id: 'Maarif & Təhsil', label: 'Maarif & Təhsil' },
    { id: 'Sosial İşlər', label: 'Sosial Layihələr' },
  ];

  const filteredMembers = filter === 'all'
    ? teamMembers
    : teamMembers.filter(m => m.category === filter);

  return (
    <section id="team" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
          <div>
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indo-green/10 border border-indo-green/15 text-indo-green text-xs font-semibold tracking-wide mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-indo-green"></span>
              <span>Canlı Komanda Ruhu</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-bold text-indo-dark tracking-tight">
              Komandamız və Rəhbərlik
            </h2>
            <p className="text-sm text-gray-600 mt-2 max-w-xl leading-relaxed">
              İNDO fəaliyyətinin əsas gücü — hər gün minlərlə insanın həyatına real toxunan fədakar idarə heyəti və könüllülər komandasıdır.
            </p>
          </div>

          {/* Filter Pills with Glassmorphism */}
          <div className="flex flex-wrap gap-2">
            {categories.map((c) => (
              <button
                key={c.id}
                onClick={() => setFilter(c.id)}
                className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                  filter === c.id
                    ? 'bg-indo-dark text-white shadow-sm'
                    : 'bg-gray-100/80 text-gray-700 hover:bg-gray-200/80'
                }`}
              >
                {c.label}
              </button>
            ))}
          </div>
        </div>

        {/* Real Team Community Callout */}
        <div className="mb-10 p-5 rounded-2xl bg-emerald-50/50 border border-emerald-200/60 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 text-xs sm:text-sm text-emerald-950 font-medium">
            <CheckCircle2 className="w-5 h-5 text-indo-green shrink-0" />
            <span>
              Komandamız Bakı və regionlarda 100-dən çox daimi könüllü ilə ailələri şəxsən ziyarət edərək humanitar yardımları təhvil verir.
            </span>
          </div>

          <button
            onClick={onOpenVolunteer}
            className="shrink-0 px-4 py-2 rounded-xl bg-indo-green text-white text-xs font-bold hover:bg-indo-dark transition-colors"
          >
            Könüllü Kimi Qoşul
          </button>
        </div>

        {/* Members Grid (Frosted Glass Cards) */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-6">
          {filteredMembers.map((member, idx) => (
            <div
              key={idx}
              className="bg-white/80 backdrop-blur-md rounded-3xl p-5 border border-gray-200/80 shadow-sm hover:shadow-xl hover:shadow-gray-200/50 hover:-translate-y-1 transition-all duration-300 flex flex-col items-center text-center group"
            >
              <div className="w-24 h-24 rounded-2xl overflow-hidden mb-4 border border-gray-200 p-1 group-hover:border-indo-green transition-all bg-gray-50 shadow-sm">
                <img
                  src={member.image}
                  alt={member.name}
                  className="w-full h-full object-cover rounded-xl"
                />
              </div>

              <h4 className="font-bold text-sm text-indo-dark group-hover:text-indo-green transition-colors">
                {member.name}
              </h4>
              <p className="text-[11px] font-semibold text-indo-coral mt-1 mb-2">
                {member.role}
              </p>
              <p className="text-xs text-gray-500 leading-relaxed line-clamp-3">
                {member.bio}
              </p>

              <span className="mt-4 text-[10px] font-semibold text-gray-500 bg-gray-100 px-2.5 py-0.5 rounded-full border border-gray-200/60">
                {member.category}
              </span>
            </div>
          ))}

          {/* Join team CTA card */}
          <div 
            onClick={onOpenVolunteer}
            className="bg-[#0B251F] rounded-3xl p-6 text-white border border-white/10 shadow-sm flex flex-col justify-between items-center text-center cursor-pointer hover:bg-[#0E3028] transition-all group"
          >
            <div className="w-12 h-12 rounded-2xl bg-white/10 flex items-center justify-center text-indo-mint mb-2 group-hover:bg-indo-coral group-hover:text-white transition-colors">
              <Users className="w-6 h-6" />
            </div>

            <div className="space-y-1">
              <h4 className="font-bold text-sm text-white">Sən də Qoşul!</h4>
              <p className="text-xs text-gray-300 leading-relaxed">
                Könüllü komandamızın bir parçası olaraq real kömək göstər.
              </p>
            </div>

            <span className="mt-4 text-xs font-bold text-indo-mint group-hover:text-indo-coral transition-colors flex items-center gap-1">
              <span>Müraciət Et</span>
              <ChevronRight className="w-3.5 h-3.5" />
            </span>
          </div>
        </div>

      </div>
    </section>
  );
}
