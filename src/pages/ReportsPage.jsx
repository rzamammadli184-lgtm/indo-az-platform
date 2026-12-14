import React, { useState } from 'react';
import { 
  FileText, 
  Download, 
  Play, 
  CheckCircle2, 
  Calendar, 
  Copy, 
  Check
} from 'lucide-react';
import { reportsData, siteConfig } from '../data/siteData';
import ParticleAura from '../components/ParticleAura';
import { IconBadge } from '../components/Icons';

export default function ReportsPage({ onWatchVideoReport }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);
  const [copiedIban, setCopiedIban] = useState(false);

  const handleDownload = (title) => {
    setDownloadSuccess(title);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  const handleCopyIban = () => {
    navigator.clipboard?.writeText(siteConfig.bankDetails.ibanAzn);
    setCopiedIban(true);
    setTimeout(() => setCopiedIban(false), 3000);
  };

  const archiveReports = [
    { period: 'Oktyabr 2026', title: 'Şəhid övladları, Təhsil təqaüdləri və 100+ Ailəyə Yardım', budget: '18,450 ₼', status: 'Təsdiqlənib', type: 'Video + Sənəd' },
    { period: 'Sentyabr 2026', title: 'Məktəb ləvazimatları və aztəminatlı şagirdlərə dəstək', budget: '14,200 ₼', status: 'Təsdiqlənib', type: 'Maliyyə Auditi' },
    { period: 'Avqust 2026', title: 'Regionlara səhiyyə və humanitar qayğı səfərləri', budget: '11,800 ₼', status: 'Təsdiqlənib', type: 'Fəaliyyət Aktı' },
    { period: 'İyul 2026', title: 'Qarabağ qazilərinin reabilitasiya və cərrahiyyə dəstəyi', budget: '22,600 ₼', status: 'Təsdiqlənib', type: 'Həkim Rəyi və Akt' },
    { period: 'İyun 2026', title: 'Uşaqların Beynəlxalq Müdafiəsi Günü layihəsi', budget: '9,500 ₼', status: 'Təsdiqlənib', type: 'İctimai İcmal' },
  ];

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen transition-colors duration-300">
      
      {/* 1. Header */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-emerald-950/10 dark:border-white/5">
        <ParticleAura />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#007052] dark:bg-[#16443A]/90 border border-[#007052]/30 dark:border-[#5ECDAF]/30 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
            <span className="w-2 h-2 rounded-full bg-[#5ECDAF] animate-pulse"></span>
            <span>indo.az • Oktyabr 2026 Hesabatı</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
            Fəaliyyət və <span className="text-[#E88560]">Maliyyə Şəffaflığı</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            {siteConfig.legalName} olaraq hər bir ianəçinin etibarını ən ali dəyər hesab edirik. Görülən hər bir iş həm video, həm də rəsmi sənəd şəklində ictimaiyyətə açıqdır.
          </p>
        </div>
      </section>

      {/* 2. Featured October 2026 Video & Financial Breakdown */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="slide-glass-card rounded-3xl p-6 sm:p-10 mb-16">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            
            {/* Left Narrative */}
            <div className="lg:col-span-7 space-y-6">
              <div className="flex items-center gap-3">
                <span className="bg-[#E88560] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  Ən Son Hesabat
                </span>
                <span className="text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold flex items-center gap-1">
                  <Calendar className="w-3.5 h-3.5" />
                  <span>Oktyabr 2026 Fəaliyyəti</span>
                </span>
              </div>

              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-bold text-[#0D2B24] dark:text-white leading-snug tracking-tight">
                Oktyabr 2026 • Şəhid Övladları, Təhsil Təqaüdləri və 100+ Ailəyə Yardım
              </h2>

              <p className="text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                Oktyabr ayı ərzində AFFA ilə əməkdaşlıq çərçivəsində şəhid və qazi övladlarının meydana çıxarılması, 4 tələbənin tam təhsil və yaşam xərclərinin ödənilməsi, Şamaxı reabilitasiya səfəri və 100-dən çox ailəyə ərzaq təminatı uğurla həyata keçirildi.
              </p>

              {/* Stat Counters */}
              <div className="grid grid-cols-3 gap-3 pt-2">
                <div className="p-4 rounded-2xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#007052] dark:text-[#5ECDAF]">100+</div>
                  <div className="text-xs text-slate-600 dark:text-gray-300 mt-1">Ailəyə Ərzaq</div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#E88560]">4</div>
                  <div className="text-xs text-slate-600 dark:text-gray-300 mt-1">Tələbə Təqaüdü</div>
                </div>
                <div className="p-4 rounded-2xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-center">
                  <div className="text-2xl sm:text-3xl font-black text-[#0D2B24] dark:text-white">18,450 ₼</div>
                  <div className="text-xs text-slate-600 dark:text-gray-300 mt-1">Xərclənən Vəsait</div>
                </div>
              </div>

              <div className="pt-2">
                <button
                  onClick={onWatchVideoReport}
                  className="px-6 py-3.5 rounded-2xl bg-[#E88560] hover:bg-[#d87652] text-white text-xs sm:text-sm font-bold transition-all shadow-md flex items-center gap-2.5"
                >
                  <Play className="w-4 h-4 fill-white" />
                  <span>Tam Hesabat Videosuna Bax</span>
                </button>
              </div>
            </div>

            {/* Right Video Preview Frame */}
            <div className="lg:col-span-5">
              <div 
                onClick={onWatchVideoReport}
                className="relative rounded-2xl overflow-hidden cursor-pointer group shadow-2xl border border-emerald-950/15 dark:border-white/20 aspect-video flex items-center justify-center bg-black/70"
              >
                <img
                  src="/assets/camp-trend-1.jpg"
                  alt="Oktyabr Hesabat Videosu"
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 opacity-70"
                />
                
                <div className="absolute w-16 h-16 rounded-full bg-[#E88560] text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform">
                  <Play className="w-7 h-7 fill-white ml-1" />
                </div>

                <div className="absolute bottom-3 left-3 right-3 text-center text-xs text-white/90 bg-black/60 backdrop-blur-md py-1.5 px-3 rounded-xl border border-white/10">
                  Videonu izləmək üçün klikləyin
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* 3. Official Documents & PDF Reports */}
        <div className="mb-20 space-y-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
              Rəsmi Sənəd və Audit Hesabatları
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-300 mt-1">
              Hər bir hesabat təsdiqlənmiş hüquqi və maliyyə aktları ilə PDF formatında endirilə bilər.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {reportsData.map((doc, idx) => (
              <div
                key={idx}
                className="slide-glass-card rounded-3xl p-6 sm:p-7 flex flex-col justify-between group hover:-translate-y-1 transition-all"
              >
                <div className="space-y-4">
                  <div className="flex items-center justify-between">
                    <IconBadge icon={FileText} tone="glassEmerald" size="lg" />
                    <span className="text-xs text-slate-500 dark:text-gray-400 font-medium">{doc.size}</span>
                  </div>

                  <div>
                    <h4 className="text-lg font-bold text-[#0D2B24] dark:text-white group-hover:text-[#007052] dark:group-hover:text-[#5ECDAF] transition-colors leading-snug">
                      {doc.title}
                    </h4>
                    <p className="text-xs text-slate-600 dark:text-gray-300 mt-1.5 leading-relaxed">
                      {doc.desc}
                    </p>
                  </div>
                </div>

                <div className="pt-6 border-t border-emerald-950/10 dark:border-white/10 mt-4 flex items-center justify-between">
                  <span className="text-[11px] text-slate-500 dark:text-gray-400 font-medium">
                    {doc.date} • {doc.type}
                  </span>
                  <button
                    onClick={() => handleDownload(doc.title)}
                    className="p-2.5 rounded-xl bg-emerald-950/5 hover:bg-[#007052] text-[#007052] hover:text-white dark:bg-white/10 dark:hover:bg-white/20 dark:text-[#5ECDAF] dark:hover:text-white transition-colors"
                    title="PDF Endir"
                  >
                    <Download className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {downloadSuccess && (
            <div className="p-4 rounded-2xl bg-[#007052]/10 dark:bg-[#5ECDAF]/20 border border-[#007052]/30 dark:border-[#5ECDAF]/40 text-[#007052] dark:text-[#5ECDAF] text-xs sm:text-sm font-semibold flex items-center gap-2 animate-in fade-in">
              <CheckCircle2 className="w-5 h-5" />
              <span>«{downloadSuccess}» uğurla generasiya edildi və endirildi.</span>
            </div>
          )}
        </div>

        {/* 4. Archive Table */}
        <div className="mb-20 space-y-6">
          <div className="max-w-2xl">
            <h3 className="text-2xl sm:text-3xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
              Keçmiş Dövr Hesabat Arxivləri
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-300 mt-1">
              Aylar üzrə fəaliyyət xülasəsi və rəsmi audit qeydləri.
            </p>
          </div>

          <div className="slide-glass-card rounded-3xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-left text-xs sm:text-sm">
                <thead className="bg-emerald-950/5 dark:bg-white/5 border-b border-emerald-950/10 dark:border-white/10 text-slate-700 dark:text-gray-300 text-xs uppercase tracking-wider">
                  <tr>
                    <th className="py-4 px-6">Dövr</th>
                    <th className="py-4 px-6">Fəaliyyət Xülasəsi</th>
                    <th className="py-4 px-6">Xərclənən Büdcə</th>
                    <th className="py-4 px-6">Audit Statusu</th>
                    <th className="py-4 px-6">Sənəd</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-emerald-950/10 dark:divide-white/10 text-slate-700 dark:text-gray-200">
                  {archiveReports.map((row, idx) => (
                    <tr key={idx} className="hover:bg-emerald-950/[0.03] dark:hover:bg-white/[0.04] transition-colors">
                      <td className="py-4 px-6 font-bold text-[#0D2B24] dark:text-white whitespace-nowrap">
                        {row.period}
                      </td>
                      <td className="py-4 px-6 text-slate-600 dark:text-gray-300">
                        {row.title}
                      </td>
                      <td className="py-4 px-6 font-bold text-[#007052] dark:text-[#5ECDAF] whitespace-nowrap">
                        {row.budget}
                      </td>
                      <td className="py-4 px-6 whitespace-nowrap">
                        <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#007052]/10 dark:bg-[#5ECDAF]/10 text-[#007052] dark:text-[#5ECDAF] text-xs font-semibold">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          <span>{row.status}</span>
                        </span>
                      </td>
                      <td className="py-4 px-6 text-slate-500 dark:text-gray-400 whitespace-nowrap">
                        {row.type}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>

        {/* 5. Banking Details Card */}
        <div className="slide-glass-card rounded-3xl p-8 sm:p-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-3">
              <span className="text-xs uppercase font-semibold text-[#007052] dark:text-[#5ECDAF]">Rəsmi Köçürmə</span>
              <h3 className="text-2xl font-bold text-[#0D2B24] dark:text-white">
                Bank Hesab Rekvizitlərimiz
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed">
                Şirkətlər və fərdlər rəsmi bank köçürməsi vasitəsilə ianə edə bilərlər. Bütün vəsaitlər {siteConfig.legalName} rəsmi hesabında toplanır.
              </p>
            </div>

            <div className="lg:col-span-6 bg-[#EBF4F0] dark:bg-black/40 rounded-2xl p-5 border border-emerald-950/10 dark:border-white/10 space-y-3 text-xs sm:text-sm font-mono">
              <div className="flex justify-between items-center py-1 border-b border-emerald-950/10 dark:border-white/10">
                <span className="text-slate-500 dark:text-gray-400 font-sans">Bank:</span>
                <span className="font-bold text-[#0D2B24] dark:text-white">{siteConfig.bankDetails.bankName}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-emerald-950/10 dark:border-white/10">
                <span className="text-slate-500 dark:text-gray-400 font-sans">VÖEN:</span>
                <span className="font-bold text-[#007052] dark:text-[#5ECDAF]">{siteConfig.voen}</span>
              </div>
              <div className="flex justify-between items-center py-1 border-b border-emerald-950/10 dark:border-white/10">
                <span className="text-slate-500 dark:text-gray-400 font-sans">IBAN (AZN):</span>
                <span className="font-bold text-[#0D2B24] dark:text-white break-all">{siteConfig.bankDetails.ibanAzn}</span>
              </div>
              <div className="flex justify-between items-center py-1">
                <span className="text-slate-500 dark:text-gray-400 font-sans">SWIFT:</span>
                <span className="font-bold text-[#0D2B24] dark:text-white">{siteConfig.bankDetails.swift}</span>
              </div>

              <button
                onClick={handleCopyIban}
                className="w-full mt-2 py-2.5 rounded-xl bg-white hover:bg-emerald-50 dark:bg-white/10 dark:hover:bg-white/20 border border-emerald-950/10 dark:border-transparent text-[#0D2B24] dark:text-white font-sans text-xs font-semibold flex items-center justify-center gap-2 transition-colors shadow-sm dark:shadow-none"
              >
                {copiedIban ? (
                  <>
                    <Check className="w-4 h-4 text-[#007052] dark:text-[#5ECDAF]" />
                    <span>IBAN Kopyalandı!</span>
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    <span>IBAN-ı Kopyala</span>
                  </>
                )}
              </button>
            </div>
          </div>
        </div>

      </section>

    </div>
  );
}
