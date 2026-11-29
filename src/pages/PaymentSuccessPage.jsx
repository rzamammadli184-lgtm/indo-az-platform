import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  Heart, 
  ArrowRight, 
  Download, 
  Share2, 
  ShieldCheck,
  Calendar
} from 'lucide-react';
import ParticleAura from '../components/ParticleAura';
import { siteConfig } from '../data/siteData';

export default function PaymentSuccessPage() {
  const location = useLocation();
  const data = location.state || {
    category: 'Təhsil haqqı',
    amount: 50,
    donorName: 'Dəyərli İanəçi',
    donorEmail: 'donor@indo.az',
    transactionId: 'TXN_' + Math.floor(10000000 + Math.random() * 90000000)
  };

  const today = new Date().toLocaleDateString('az-AZ', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });

  return (
    <div className="pt-28 pb-20 bg-[#071E18] text-white min-h-screen flex items-center justify-center relative overflow-hidden">
      <ParticleAura />

      <div className="max-w-lg w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="slide-glass-card rounded-3xl p-8 sm:p-10 border-white/15 shadow-2xl text-center space-y-6">
          
          {/* Success Animated Badge */}
          <div className="w-20 h-20 rounded-full bg-[#5ECDAF]/20 border-2 border-[#5ECDAF] flex items-center justify-center text-[#5ECDAF] mx-auto shadow-xl animate-in zoom-in-50 duration-300">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[#5ECDAF] uppercase tracking-wider">
              Uğurlu Əməliyyat
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight">
              Təşəkkür edirik!
            </h1>
            <p className="text-xs sm:text-sm text-gray-300">
              İanəniz uğurla qəbul edildi və təyinatı üzrə yönləndirildi.
            </p>
          </div>

          {/* Electronic Receipt Card */}
          <div className="p-5 rounded-2xl bg-black/40 border border-white/10 text-left space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between items-center pb-2 border-b border-white/10">
              <span className="text-gray-400">Qəbz Nömrəsi:</span>
              <span className="font-mono font-bold text-[#5ECDAF]">{data.transactionId}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-gray-400">İanəçi:</span>
              <span className="font-bold text-white">{data.donorName}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-gray-400">Kateqoriya:</span>
              <span className="font-bold text-white">{data.category}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-white/10">
              <span className="text-gray-400">Tarix:</span>
              <span className="font-bold text-gray-300 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-gray-400" />
                <span>{today}</span>
              </span>
            </div>

            <div className="flex justify-between items-center pt-1 text-base font-extrabold">
              <span className="text-white">Məbləğ:</span>
              <span className="text-[#E88560] font-mono text-xl">{data.amount} AZN</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-white/5 border border-white/10 text-xs text-gray-400 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#5ECDAF]" />
            <span>Elektron qəbz e-poçt ünvanınıza göndərildi</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              to="/kampaniyalar"
              className="flex-1 py-3.5 px-4 rounded-xl bg-white/10 hover:bg-white/15 text-white font-semibold text-xs sm:text-sm transition-colors text-center"
            >
              Layihələrə Bax
            </Link>

            <Link
              to="/"
              className="flex-1 py-3.5 px-4 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-xs sm:text-sm transition-all shadow-md text-center flex items-center justify-center gap-1.5"
            >
              <span>Ana Səhifə</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
