import React from 'react';
import { useLocation, Link } from 'react-router-dom';
import { 
  CheckCircle2, 
  ArrowRight, 
  ShieldCheck,
  Calendar
} from 'lucide-react';
import ParticleAura from '../components/ParticleAura';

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
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen flex items-center justify-center relative overflow-hidden transition-colors duration-300">
      <ParticleAura />

      <div className="max-w-lg w-full mx-auto px-4 sm:px-6 relative z-10">
        <div className="slide-glass-card rounded-3xl p-8 sm:p-10 shadow-2xl text-center space-y-6">
          
          {/* Success Animated Badge */}
          <div className="w-20 h-20 rounded-full bg-[#007052]/15 dark:bg-[#5ECDAF]/20 border-2 border-[#007052] dark:border-[#5ECDAF] flex items-center justify-center text-[#007052] dark:text-[#5ECDAF] mx-auto shadow-xl animate-in zoom-in-50 duration-300">
            <CheckCircle2 className="w-12 h-12 stroke-[2.5]" />
          </div>

          <div className="space-y-1.5">
            <span className="text-xs font-semibold text-[#007052] dark:text-[#5ECDAF] uppercase tracking-wider">
              Uğurlu Əməliyyat
            </span>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-[#0D2B24] dark:text-white tracking-tight">
              Təşəkkür edirik!
            </h1>
            <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300">
              İanəniz uğurla qəbul edildi və təyinatı üzrə yönləndirildi.
            </p>
          </div>

          {/* Electronic Receipt Card */}
          <div className="p-5 rounded-2xl bg-[#EBF4F0] dark:bg-black/40 border border-emerald-950/10 dark:border-white/10 text-left space-y-3 text-xs sm:text-sm">
            <div className="flex justify-between items-center pb-2 border-b border-emerald-950/10 dark:border-white/10">
              <span className="text-slate-500 dark:text-gray-400">Qəbz Nömrəsi:</span>
              <span className="font-mono font-bold text-[#007052] dark:text-[#5ECDAF]">{data.transactionId}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-emerald-950/10 dark:border-white/10">
              <span className="text-slate-500 dark:text-gray-400">İanəçi:</span>
              <span className="font-bold text-[#0D2B24] dark:text-white">{data.donorName}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-emerald-950/10 dark:border-white/10">
              <span className="text-slate-500 dark:text-gray-400">Kateqoriya:</span>
              <span className="font-bold text-[#0D2B24] dark:text-white">{data.category}</span>
            </div>

            <div className="flex justify-between items-center py-1 border-b border-emerald-950/10 dark:border-white/10">
              <span className="text-slate-500 dark:text-gray-400">Tarix:</span>
              <span className="font-bold text-slate-700 dark:text-gray-300 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-slate-400 dark:text-gray-400" />
                <span>{today}</span>
              </span>
            </div>

            <div className="flex justify-between items-center pt-1 text-base font-extrabold">
              <span className="text-[#0D2B24] dark:text-white">Məbləğ:</span>
              <span className="text-[#E88560] font-mono text-xl">{data.amount} AZN</span>
            </div>
          </div>

          <div className="p-3.5 rounded-xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-xs text-slate-600 dark:text-gray-400 flex items-center justify-center gap-2">
            <ShieldCheck className="w-4 h-4 text-[#007052] dark:text-[#5ECDAF]" />
            <span>Elektron qəbz e-poçt ünvanınıza göndərildi</span>
          </div>

          {/* Action Buttons */}
          <div className="pt-2 flex flex-col sm:flex-row gap-3">
            <Link
              to="/kampaniyalar"
              className="flex-1 py-3.5 px-4 rounded-xl bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/10 dark:hover:bg-white/15 border border-emerald-950/10 dark:border-transparent text-[#0D2B24] dark:text-white font-semibold text-xs sm:text-sm transition-colors text-center"
            >
              Layihələrə Bax
            </Link>

            <Link
              to="/"
              className="flex-1 py-3.5 px-4 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-1.5"
            >
              <span>Ana Səhifəyə Qayıt</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

        </div>
      </div>
    </div>
  );
}
