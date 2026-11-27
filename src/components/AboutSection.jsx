import React, { useState } from 'react';
import { 
  HeartHandshake, 
  Users, 
  FileCheck, 
  ArrowRight, 
  Target, 
  Eye, 
  Award,
  CheckCircle2,
  Sparkles,
  MapPin,
  Heart
} from 'lucide-react';
import { valuePillars, howItWorksSteps, siteConfig } from '../data/siteData';

export default function AboutSection({ onOpenDonate, onOpenVolunteer, onOpenAidRequest }) {
  const [activeTab, setActiveTab] = useState('about');

  const iconMap = {
    HeartHandshake: '/assets/3d-kind-1.png',
    Users: '/assets/3d-kind-2.png',
    FileCheck: '/assets/3d-kind-4.png'
  };

  return (
    <section id="about" className="py-24 bg-white relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* 1. About Us & Mission Tabs */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-24">
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indo-green/10 border border-indo-green/15 text-indo-green text-xs font-semibold tracking-wide">
              <span className="w-1.5 h-1.5 rounded-full bg-indo-green"></span>
              <span>Bizi Tanıyın</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-indo-dark tracking-tight leading-tight">
              Dayanıqlı gələcək və güclü həmrəylik üçün çalışırıq.
            </h2>

            {/* Interactive Tabs */}
            <div className="flex border-b border-gray-200 gap-6">
              {[
                { id: 'about', label: '01. Haqqımızda' },
                { id: 'mission', label: '02. Missiyamız' },
                { id: 'vision', label: '03. Vizyonumuz' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-xs sm:text-sm font-bold transition-all relative ${
                    activeTab === tab.id
                      ? 'text-indo-green border-b-2 border-indo-green'
                      : 'text-gray-400 hover:text-gray-600'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[140px] text-xs sm:text-sm text-gray-600 leading-relaxed">
              {activeTab === 'about' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <p>
                    {siteConfig.legalName} olaraq əsas qayəmiz — cəmiyyətimizin həssas təbəqələrinə maddi, mənəvi və sosial dayaq olmaqdır.
                  </p>
                  <p>
                    Fəaliyyətimiz boyu yüzlərlə ailənin evinə sevinc gətirmiş, onlarla gəncin ali təhsil yolunda maliyyə maneələrini aradan qaldırmışıq.
                  </p>
                </div>
              )}

              {activeTab === 'mission' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <p>
                    Ehtiyacı olan hər bir fərdin sosial təcrid olunmasının qarşısını almaq, uşaqlara və tələbələrə bərabər inkişaf imkanları yaratmaq və yardım mədəniyyətini şəffaf standartlarla formalaşdırmaq.
                  </p>
                  <div className="flex items-center gap-2 text-indo-green font-semibold text-xs pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Real ehtiyac sahiblərinə birbaşa və sənədli dəstək</span>
                  </div>
                </div>
              )}

              {activeTab === 'vision' && (
                <div className="space-y-3 animate-in fade-in duration-200">
                  <p>
                    Azərbaycanın hər bir guşəsində etibar edilən, rəqəmsal və şəffaf xeyriyyəçiliyin öncülü olan, gənclərin və xeyirxah insanların birləşdiyi ən güclü sosial platformaya çevrilmək.
                  </p>
                  <div className="flex items-center gap-2 text-indo-coral font-semibold text-xs pt-1">
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Hər ianəçinin töhfəsinin təsirini canlı gördüyü sistem</span>
                  </div>
                </div>
              )}
            </div>

            {/* Quick Actions */}
            <div className="pt-2 flex flex-wrap gap-3">
              <button
                onClick={onOpenVolunteer}
                className="px-6 py-3 rounded-xl bg-indo-dark text-white text-xs sm:text-sm font-semibold hover:bg-indo-green transition-colors flex items-center gap-2 shadow-sm"
              >
                <Users className="w-4 h-4 text-indo-mint" />
                <span>Komandamıza Qoşulun</span>
              </button>

              <button
                onClick={onOpenAidRequest}
                className="px-6 py-3 rounded-xl border border-gray-200 bg-gray-50 hover:bg-gray-100 text-gray-700 text-xs sm:text-sm font-semibold transition-colors flex items-center gap-2"
              >
                <span>Yardım Müraciəti</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Right Image Composition - Real Team Field Work */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-xl border border-gray-100">
              <img
                src="/assets/camp-1.jpg"
                alt="İNDO komandası yardım prosesində"
                className="w-full h-[430px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>

              {/* Float Glassmorphic Badge with Real Team Detail */}
              <div className="absolute bottom-6 left-6 right-6 bg-white/90 backdrop-blur-md p-4 rounded-2xl border border-white/60 shadow-lg flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-indo-green font-semibold">
                    <Users className="w-3.5 h-3.5" />
                    <span>Həqiqi Sahə Fəaliyyəti</span>
                  </div>
                  <div className="text-sm font-bold text-indo-dark mt-0.5">
                    100% Könüllü və İctimai Birlik İşi
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-indo-coral/15 flex items-center justify-center text-indo-coral font-bold text-xs">
                  İNDO
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* 2. Three Action Pillars (Frosted Glassmorphism) */}
        <div className="mb-24">
          <div className="text-center max-w-2xl mx-auto mb-12">
            <h3 className="text-2xl sm:text-3xl font-bold text-indo-dark tracking-tight">
              Xeyirxahlığınızı Bölüşün
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mt-1.5">
              Platformamız həm ianə etmək, həm könüllü olmaq, həm də ehtiyac olduqda dəstək almaq üçün tərtib edilmişdir.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {valuePillars.map((p, idx) => {
              const iconSrc = iconMap[p.icon] || '/assets/3d-kind-1.png';
              const handleAction = () => {
                if (p.type === 'donate') onOpenDonate();
                else if (p.type === 'volunteer') onOpenVolunteer();
                else if (p.type === 'apply') onOpenAidRequest();
              };

              return (
                <div
                  key={idx}
                  className="bg-white/80 backdrop-blur-md hover:bg-white rounded-3xl p-8 border border-gray-200/80 hover:border-indo-green/40 transition-all duration-300 flex flex-col justify-between group shadow-sm hover:shadow-lg hover:-translate-y-1"
                >
                  <div className="space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-gray-50 border border-gray-200/80 flex items-center justify-center p-2.5 shadow-sm group-hover:scale-105 transition-transform">
                      <img src={iconSrc} alt={p.title} className="w-full h-full object-contain" />
                    </div>
                    <h4 className="text-xl font-bold text-indo-dark group-hover:text-indo-green transition-colors">
                      {p.title}
                    </h4>
                    <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
                      {p.desc}
                    </p>
                  </div>

                  <button
                    onClick={handleAction}
                    className="mt-6 inline-flex items-center gap-2 text-xs sm:text-sm font-bold text-indo-coral group-hover:text-indo-coralDark transition-colors"
                  >
                    <span>{p.action}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>

      </div>
    </section>
  );
}
