import React, { useState } from 'react';
import { 
  ShieldCheck, 
  FileText, 
  Download, 
  Play, 
  CheckCircle, 
  Calendar, 
  CheckCircle2,
  ExternalLink
} from 'lucide-react';
import { reportsData } from '../data/siteData';
import { IconBadge } from './Icons';

export default function ReportsSection({ onWatchVideoReport }) {
  const [downloadSuccess, setDownloadSuccess] = useState(false);

  const handleDownloadReport = (title) => {
    setDownloadSuccess(title);
    setTimeout(() => setDownloadSuccess(false), 4000);
  };

  return (
    <section id="reports" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="max-w-2xl mx-auto text-center mb-16 space-y-3">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indo-green/10 border border-indo-green/15 text-indo-green text-xs font-semibold tracking-wide">
            <span className="w-1.5 h-1.5 rounded-full bg-indo-green"></span>
            <span>Maksimum Şəffaflıq Prinsipi</span>
          </div>
          <h2 className="text-3xl sm:text-4xl font-bold text-indo-dark tracking-tight">
            Fəaliyyət və Maliyyə Hesabatları
          </h2>
          <p className="text-sm text-gray-600 leading-relaxed">
            İnkişafa Doğru İctimai Birliyi olaraq hər bir ianəçinin etibarını ən ali dəyər hesab edirik. Görülən hər bir iş həm video, həm də rəsmi sənəd şəklində ictimaiyyətə açıqdır.
          </p>
        </div>

        {/* Featured Report: Oktyabr 2026 (Clean Organic Deep Emerald, Frosted Glass) */}
        <div className="bg-[#0B251F] rounded-3xl p-6 sm:p-10 text-white shadow-xl relative overflow-hidden mb-12 border border-white/10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
            
            {/* Left Info */}
            <div className="lg:col-span-7 space-y-5">
              <div className="flex flex-wrap items-center gap-3">
                {/* Exact Slide 1 Badge */}
                <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-[#16443A]/90 border border-[#5ECDAF]/30 text-white text-xs sm:text-sm font-semibold tracking-wide shadow-sm">
                  <span className="w-2 h-2 rounded-full bg-[#5ECDAF] animate-pulse"></span>
                  <span>indo.az • Oktyabr 2026 Hesabatı</span>
                </div>

                <span className="bg-[#E88560] text-white text-xs font-bold px-3 py-1 rounded-full shadow-sm">
                  Rəsmi Fəaliyyət İcmalı
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-white leading-snug tracking-tight">
                Oktyabr 2026 • Şəhid Övladları, Təhsil Təqaüdləri və 100+ Ailəyə Yardım
              </h3>

              <p className="text-xs sm:text-sm text-gray-300 leading-relaxed font-normal">
                Oktyabr ayı ərzində AFFA ilə əməkdaşlıq çərçivəsində şəhid və qazi övladlarının meydana çıxarılması, 4 tələbənin tam təhsil və yaşam xərclərinin ödənilməsi, Şamaxı reabilitasiya səfəri və 100-dən çox ailəyə ərzaq təminatı uğurla həyata keçirildi.
              </p>

              {/* Stats badges (Frosted Glass) */}
              <div className="grid grid-cols-3 gap-3 pt-1">
                <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-indo-mint">100+</div>
                  <div className="text-[11px] text-gray-300 mt-0.5 font-medium">Ailəyə Ərzaq</div>
                </div>
                <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-indo-coral">4</div>
                  <div className="text-[11px] text-gray-300 mt-0.5 font-medium">Tələbə Təqaüdü</div>
                </div>
                <div className="bg-white/[0.08] backdrop-blur-md rounded-2xl p-3.5 border border-white/10 text-center">
                  <div className="text-xl sm:text-2xl font-black text-white">18,450 ₼</div>
                  <div className="text-[11px] text-gray-300 mt-0.5 font-medium">Xərclənən Vəsait</div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap gap-3">
                <button
                  onClick={onWatchVideoReport}
                  className="px-6 py-3.5 rounded-xl bg-indo-coral hover:bg-indo-coralDark text-white font-bold text-xs sm:text-sm transition-all shadow-md shadow-indo-coral/30 flex items-center gap-2 group"
                >
                  <Play className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
                  <span>Video Hesabata Bax</span>
                </button>

                <button
                  onClick={() => handleDownloadReport('Oktyabr 2026 Hesabatı')}
                  className="px-5 py-3.5 rounded-xl bg-white/10 hover:bg-white/20 text-white font-semibold text-xs sm:text-sm backdrop-blur-md border border-white/20 transition-colors flex items-center gap-2"
                >
                  <Download className="w-4 h-4 text-indo-mint" />
                  <span>PDF Hesabatı Yüklə</span>
                </button>
              </div>
            </div>

            {/* Right Video Mockup Preview */}
            <div className="lg:col-span-5 flex justify-center">
              <div 
                onClick={onWatchVideoReport}
                className="w-full max-w-xs sm:max-w-sm aspect-[9/16] rounded-3xl overflow-hidden bg-black/40 border border-white/20 shadow-2xl relative cursor-pointer group"
              >
                <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: "url('/assets/camp-trend-1.jpg')" }}></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent"></div>

                {/* Center Play Button */}
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="w-16 h-16 rounded-full bg-indo-coral text-white flex items-center justify-center shadow-lg group-hover:scale-110 transition-all duration-300">
                    <Play className="w-7 h-7 fill-white ml-0.5" />
                  </div>
                </div>

                {/* Top Pill */}
                <div className="absolute top-4 left-4 right-4 flex justify-between items-center text-xs">
                  <span className="bg-black/60 backdrop-blur-md text-white font-semibold px-3 py-1 rounded-full border border-white/10 text-[11px]">
                    Oktyabr 2026 Video Hesabat
                  </span>
                  <span className="bg-indo-mint text-indo-dark font-bold px-2 py-0.5 rounded text-[11px]">
                    43 san
                  </span>
                </div>

                {/* Bottom caption */}
                <div className="absolute bottom-4 left-4 right-4 bg-black/70 backdrop-blur-md p-3.5 rounded-2xl border border-white/10">
                  <div className="text-xs font-bold text-white">Rəsmi Fəaliyyət Videosu</div>
                  <div className="text-[10px] text-gray-300 mt-0.5">Suno himni və Poppins dizaynı ilə</div>
                </div>
              </div>
            </div>

          </div>
        </div>

        {/* Previous Reports Archive List */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {reportsData.map((rep, idx) => (
            <div 
              key={idx}
              className="bg-gray-50/80 backdrop-blur-sm rounded-2xl p-5 border border-gray-200/80 flex items-center justify-between gap-4 hover:bg-emerald-50/40 hover:border-emerald-300 transition-all shadow-sm"
            >
              <div className="flex items-center gap-3.5">
                <IconBadge icon={FileText} tone="green" size="md" />
                <div>
                  <h4 className="font-bold text-sm text-indo-dark">{rep.title}</h4>
                  <p className="text-xs text-gray-500 mt-0.5 leading-relaxed">{rep.summary}</p>
                </div>
              </div>

              <button
                onClick={() => handleDownloadReport(rep.title)}
                className="shrink-0 p-2.5 rounded-xl border border-gray-200 bg-white hover:bg-indo-dark hover:text-white transition-all text-gray-600 shadow-sm"
                title="Sənədi yüklə"
              >
                <Download className="w-4 h-4" />
              </button>
            </div>
          ))}
        </div>

        {/* Download alert */}
        {downloadSuccess && (
          <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border border-emerald-300 text-emerald-900 flex items-center gap-3 animate-in fade-in max-w-xl mx-auto text-xs sm:text-sm">
            <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
            <div>
              <span className="font-bold">{downloadSuccess}</span> yüklənməyə hazırlanır. Rəsmi şəffaf maliyyə sənədi təqdim edilir.
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
