import React, { useState } from 'react';
import { 
  Users, 
  Award, 
  CheckCircle2, 
  ShieldCheck, 
  ArrowRight, 
  Heart,
  FileText,
  MapPin
} from 'lucide-react';
import { siteConfig, valuePillars } from '../data/siteData';
import ParticleAura from '../components/ParticleAura';
import { IconBadge } from '../components/Icons';

export default function AboutPage({ onOpenDonate, onOpenVolunteer, onOpenAidRequest }) {
  const [activeTab, setActiveTab] = useState('mission');

  const iconMap = {
    HeartHandshake: '/assets/3d-kind-1.png',
    Users: '/assets/3d-kind-2.png',
    FileCheck: '/assets/3d-kind-4.png'
  };

  const principles = [
    {
      title: "100% Sənədli Yoxlanış",
      desc: "Hər bir yardım müraciəti rəsmi dövlət sənədləri (əlillik arayışı, tələbə bileti, ailə tərkibi) əsasında komissiya tərəfindən yerində araşdırılır.",
      icon: ShieldCheck,
    },
    {
      title: "İnsan Ləyaqətinə Hörmət",
      desc: "Yardım prosesində ehtiyac sahiblərinin ləyaqətinin qorunması bizim üçün qırmızı xəttdir. Heç bir halda insanları alçaldıcı vizuallar təqdim olunmur.",
      icon: Heart,
    },
    {
      title: "Açıq Maliyyə Şəffaflığı",
      desc: "Toplanan hər qəpik ianə birbaşa bank hesabı vasitəsilə qəbul edilir və video/sənəd hesabatı ilə ictimaiyyətə təqdim olunur.",
      icon: FileText,
    },
    {
      title: "Davamlı İnkişaf və Təhsil",
      desc: "Yalnız anlıq ərzaq yox, gənclərimizin ali təhsil haqqını ödəyərək onların gələcəkdə cəmiyyətə faydalı kadr kimi formalaşmasını hədəfləyirik.",
      icon: Award,
    },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen transition-colors duration-300">
      
      {/* 1. Page Header with Atmospheric Aura */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-emerald-950/10 dark:border-white/5">
        <ParticleAura />
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="max-w-3xl space-y-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
              <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
              <span>Rəsmi Təşkilati Səhifə</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
              Dayanıqlı gələcək və <br />
              <span className="text-[#E88560]">güclü həmrəylik</span> üçün çalışırıq.
            </h1>

            <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
              {siteConfig.legalName} olaraq əsas qayəmiz — cəmiyyətimizin həssas təbəqələrinə maddi, mənəvi və sosial dayaq olmaqdır.
            </p>
          </div>

          {/* Legal Identity Card (Frosted Glass) */}
          <div className="mt-12 slide-glass-card rounded-3xl p-6 sm:p-8 grid grid-cols-1 md:grid-cols-3 gap-6">
            <div className="space-y-1">
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">Rəsmi Hüquqi Ad</div>
              <div className="text-sm sm:text-base font-bold text-[#0D2B24] dark:text-white leading-snug">
                {siteConfig.legalName}
              </div>
            </div>

            <div className="space-y-1">
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">Dövlət Qeydiyyatı (VÖEN)</div>
              <div className="text-sm sm:text-base font-bold text-[#007052] dark:text-[#5ECDAF] flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" />
                <span>{siteConfig.voen}</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-gray-400">Ədliyyə Nazirliyində rəsmi dövlət qeydiyyatı</div>
            </div>

            <div className="space-y-1">
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">Mənzil-Qərargah</div>
              <div className="text-sm sm:text-base font-bold text-[#0D2B24] dark:text-white flex items-center gap-1.5">
                <MapPin className="w-4 h-4 text-[#E88560]" />
                <span>{siteConfig.address}</span>
              </div>
              <div className="text-xs text-slate-500 dark:text-gray-400">İctimai Birlik Əsas Ofisi</div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. Mission, Vision & Strategic Goals */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#007052]/10 dark:bg-[#5ECDAF]/10 border border-[#007052]/20 dark:border-[#5ECDAF]/20 text-[#007052] dark:text-[#5ECDAF] text-xs font-semibold">
              <span>Bizi Fərqləndirən Cəhət</span>
            </div>

            <h2 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight leading-snug">
              Niyə İNDO? Biz nələri <span className="text-[#E88560]">dəyişirik?</span>
            </h2>

            {/* Tabs */}
            <div className="flex border-b border-emerald-950/10 dark:border-white/10 gap-6">
              {[
                { id: 'mission', label: '01. Missiyamız' },
                { id: 'vision', label: '02. Vizyonumuz' },
                { id: 'goals', label: '03. Hədəflərimiz' },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`pb-3 text-xs sm:text-sm font-bold transition-all relative ${
                    activeTab === tab.id
                      ? 'text-[#007052] dark:text-[#5ECDAF] border-b-2 border-[#007052] dark:border-[#5ECDAF]'
                      : 'text-slate-500 hover:text-[#0D2B24] dark:text-gray-400 dark:hover:text-white'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Contents */}
            <div className="min-h-[160px] text-sm text-slate-600 dark:text-gray-300 leading-relaxed space-y-3">
              {activeTab === 'mission' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <p>
                    Ehtiyacı olan hər bir fərdin sosial təcrid olunmasının qarşısını almaq, aztəminatlı ailələrin uşaqlarına və istedadlı tələbələrə bərabər inkişaf imkanları yaratmaq, xeyriyyəçilik mədəniyyətini şəffaf və peşəkar standartlarla formalaşdırmaq.
                  </p>
                  <div className="flex items-center gap-2 text-[#007052] dark:text-[#5ECDAF] font-semibold text-xs pt-1">
                    <CheckCircle2 className="w-4 h-4" />
                    <span>Hər bir ianəçinin töhfəsinin təsirini canlı gördüyü sistem</span>
                  </div>
                </div>
              )}

              {activeTab === 'vision' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <p>
                    Azərbaycanın hər bir guşəsində etibar edilən, rəqəmsal və şəffaf xeyriyyəçiliyin öncülü olan, gənclərin, iş adamlarının və xeyirxah vətəndaşların birgə fəaliyyət göstərdiyi ən güclü sosial platformaya çevrilmək.
                  </p>
                  <div className="flex items-center gap-2 text-[#E88560] font-semibold text-xs pt-1">
                    <Heart className="w-4 h-4 fill-current" />
                    <span>Yaxşılığın sistemli və davamlı institut halına gəlməsi</span>
                  </div>
                </div>
              )}

              {activeTab === 'goals' && (
                <div className="space-y-4 animate-in fade-in duration-200">
                  <ul className="space-y-2 text-xs sm:text-sm">
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#007052] dark:bg-[#5ECDAF] mt-2 shrink-0"></span>
                      <span>İllik 1000-dən çox ailəyə davamlı ərzaq və sosial dəstək təminatı</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#007052] dark:bg-[#5ECDAF] mt-2 shrink-0"></span>
                      <span>50+ istedadlı tələbənin ali təhsil xərclərinin tam qarşılanması</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="w-1.5 h-1.5 rounded-full bg-[#007052] dark:bg-[#5ECDAF] mt-2 shrink-0"></span>
                      <span>Qarabağ müharibəsi qazi və şəhid övladları üçün psixoloji reabilitasiya</span>
                    </li>
                  </ul>
                </div>
              )}
            </div>

            {/* CTAs */}
            <div className="pt-2 flex flex-wrap gap-4">
              <button
                onClick={onOpenVolunteer}
                className="px-6 py-3.5 rounded-xl bg-[#0D2B24] hover:bg-[#007052] dark:bg-[#0F3028] dark:hover:bg-[#164338] text-white text-xs sm:text-sm font-semibold border border-transparent dark:border-[#5ECDAF]/30 transition-all flex items-center gap-2 shadow-sm"
              >
                <Users className="w-4 h-4 text-[#5ECDAF]" />
                <span>Könüllülərə Qoşulun</span>
              </button>

              <button
                onClick={onOpenAidRequest}
                className="px-6 py-3.5 rounded-xl bg-white hover:bg-emerald-50/70 dark:bg-white/5 dark:hover:bg-white/10 text-[#0D2B24] dark:text-gray-200 text-xs sm:text-sm font-semibold border border-emerald-950/15 dark:border-white/15 transition-all flex items-center gap-2 shadow-sm"
              >
                <span>Yardım Müraciəti Göndər</span>
                <ArrowRight className="w-4 h-4 text-[#E88560]" />
              </button>
            </div>
          </div>

          {/* Right Image Composition */}
          <div className="lg:col-span-6 relative">
            <div className="relative rounded-3xl overflow-hidden shadow-2xl border border-emerald-950/10 dark:border-white/10">
              <img
                src="/assets/camp-1.jpg"
                alt="İNDO komandası yardım prosesində"
                className="w-full h-[440px] object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>

              {/* Float Glassmorphic Badge */}
              <div className="absolute bottom-6 left-6 right-6 slide-glass-card p-4 rounded-2xl flex items-center justify-between">
                <div>
                  <div className="flex items-center gap-1.5 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold">
                    <Users className="w-3.5 h-3.5" />
                    <span>Həqiqi Sahə Fəaliyyəti</span>
                  </div>
                  <div className="text-sm font-bold text-[#0D2B24] dark:text-white mt-0.5">
                    100% Könüllü və İctimai Birlik İşi
                  </div>
                </div>
                <div className="w-10 h-10 rounded-xl bg-[#E88560]/20 border border-[#E88560]/30 flex items-center justify-center text-[#E88560] font-black text-xs">
                  İNDO
                </div>
              </div>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Action Pillars with 3D Icons */}
      <section className="py-20 border-t border-emerald-950/10 dark:border-white/5 bg-[#EBF4F0] dark:bg-[#051813] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
            <h3 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
              Xeyirxahlığınızı Bölüşün
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-300">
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
                  className="slide-glass-card rounded-3xl p-8 transition-all duration-300 flex flex-col justify-between group hover:-translate-y-1.5"
                >
                  <div className="space-y-5">
                    <div className="w-16 h-16 rounded-2xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 flex items-center justify-center p-2.5 shadow-sm group-hover:scale-110 transition-transform">
                      <img src={iconSrc} alt={p.title} className="w-full h-full object-contain" />
                    </div>
                    <h4 className="text-2xl font-bold text-[#0D2B24] dark:text-white group-hover:text-[#007052] dark:group-hover:text-[#5ECDAF] transition-colors">
                      {p.title}
                    </h4>
                    <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                      {p.desc}
                    </p>
                  </div>

                  <button
                    onClick={handleAction}
                    className="mt-8 inline-flex items-center gap-2 text-sm font-bold text-[#DF7A58] dark:text-[#E88560] group-hover:text-[#0D2B24] dark:group-hover:text-white transition-colors"
                  >
                    <span>{p.action}</span>
                    <ArrowRight className="w-4 h-4 group-hover:translate-x-1.5 transition-transform" />
                  </button>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 4. Transparency & Ethical Principles Grid */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <span className="text-xs uppercase tracking-wider text-[#007052] dark:text-[#5ECDAF] font-semibold bg-[#007052]/10 dark:bg-[#5ECDAF]/10 px-3 py-1 rounded-full border border-[#007052]/20 dark:border-[#5ECDAF]/20">
            Dəyərlərimiz
          </span>
          <h3 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
            Fəaliyyət Prinsiplərimiz
          </h3>
          <p className="text-sm text-slate-600 dark:text-gray-300">
            Hər bir qərarımızda və sahə fəaliyyətimizdə rəhbər tutduğumuz dəyişməz qaydalarımız.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {principles.map((pr, idx) => {
            const Icon = pr.icon;
            return (
              <div key={idx} className="slide-glass-card rounded-3xl p-6 sm:p-7 space-y-4">
                <IconBadge icon={Icon} tone="glassEmerald" size="lg" />
                <h4 className="text-lg font-bold text-[#0D2B24] dark:text-white tracking-tight">
                  {pr.title}
                </h4>
                <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                  {pr.desc}
                </p>
              </div>
            );
          })}
        </div>
      </section>

      {/* 5. Real Field Gallery */}
      <section className="py-20 border-t border-emerald-950/10 dark:border-white/5 bg-[#EBF4F0] dark:bg-[#051813] transition-colors duration-300">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-2xl mx-auto mb-12 space-y-3">
            <h3 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
              Sahədən Canlı Anlar
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-300">
              Könüllülərimizin ailələri ziyarət edərkən və yardımları çatdırarkən çəkdiyi real arxiv fotoları.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {[
              { img: '/assets/camp-1.jpg', title: 'Ailələrə ərzaq bağlamalarının təhvili' },
              { img: '/assets/camp-3.jpg', title: 'Tələbələrlə görüş və təqaüd təqdimatı' },
              { img: '/assets/camp-4.jpg', title: 'Şamaxı reabilitasiya və qayğı səfəri' },
              { img: '/assets/camp-5.jpg', title: 'Könüllülərin yardım bağlama prosesi' },
            ].map((item, idx) => (
              <div key={idx} className="relative rounded-2xl overflow-hidden group shadow-lg aspect-[4/3]">
                <img 
                  src={item.img} 
                  alt={item.title} 
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" 
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent"></div>
                <div className="absolute bottom-3 left-3 right-3 text-xs font-semibold text-white">
                  {item.title}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

    </div>
  );
}
