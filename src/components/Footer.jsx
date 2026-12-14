import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  ArrowRight, 
  ExternalLink,
  CheckCircle2
} from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { InstagramIcon } from './Icons';

export default function Footer({ onOpenDonate, onOpenVolunteer, onOpenRules }) {
  const [newsletterEmail, setNewsletterEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail('');
      setTimeout(() => setSubscribed(false), 4000);
    }
  };

  return (
    <footer className="bg-[#E6F1EC] dark:bg-[#04140F] text-[#0D2B24] dark:text-white border-t border-emerald-950/10 dark:border-white/10 pt-16 pb-12 transition-colors duration-300">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Top 5 Columns */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-10 pb-12 border-b border-emerald-950/10 dark:border-white/10">
          
          {/* Col 1: Brand Info (Span 2) */}
          <div className="lg:col-span-2 space-y-4">
            <Link to="/" className="flex items-center gap-2 group inline-flex">
              <div className="w-9 h-9 p-1 rounded-xl bg-white/80 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 flex items-center justify-center shadow-sm">
                <img src="/assets/logo.svg" alt="indo.az" className="h-7 object-contain dark:filter dark:brightness-0 dark:invert" />
              </div>
              <span className="text-xl font-bold tracking-tight text-[#0D2B24] dark:text-white group-hover:text-[#007052] dark:group-hover:text-[#5ECDAF] transition-colors">
                indo.az
              </span>
            </Link>

            <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed max-w-sm">
              {siteConfig.legalName}
            </p>

            <p className="text-xs text-slate-700 dark:text-gray-300 leading-relaxed max-w-sm">
              Ehtiyacı olan insanlara dəstək olmaq, tələbələrin təhsil xərclərini qarşılamaq və şəhid/qazi ailələrinin yanında olmaq üçün çalışan şəffaf ictimai birlik.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-2.5 pt-2">
              <a
                href={siteConfig.instagramUrl}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 hover:bg-[#E88560] dark:hover:bg-[#E88560] border border-emerald-950/10 dark:border-white/10 flex items-center justify-center text-[#0D2B24] hover:text-white dark:text-white transition-all shadow-sm"
                title="Rəsmi Instagram Hesabımız"
              >
                <InstagramIcon className="w-4 h-4" />
              </a>

              <a
                href={`https://wa.me/${siteConfig.phones[0].replace(/[^0-9]/g, '')}`}
                target="_blank"
                rel="noreferrer"
                className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 hover:bg-[#007052] dark:hover:bg-[#5ECDAF] hover:text-white dark:hover:text-[#08221B] border border-emerald-950/10 dark:border-white/10 flex items-center justify-center text-[#0D2B24] dark:text-white transition-all shadow-sm"
                title="WhatsApp Dəstək Xətti"
              >
                <Phone className="w-4 h-4" />
              </a>

              <a
                href={`mailto:${siteConfig.email}`}
                className="w-9 h-9 rounded-xl bg-white dark:bg-white/10 hover:bg-emerald-900/10 dark:hover:bg-white/20 border border-emerald-950/10 dark:border-white/10 flex items-center justify-center text-[#0D2B24] dark:text-white transition-all shadow-sm"
                title="Elektron Poçt"
              >
                <Mail className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Col 2: Tez Keçidlər */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D2B24] dark:text-gray-300">
              Təşkilat
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-gray-400">
              <li><Link to="/haqqimizda" className="hover:text-[#007052] dark:hover:text-white transition-colors">Haqqımızda</Link></li>
              <li><Link to="/komandamiz" className="hover:text-[#007052] dark:hover:text-white transition-colors">Komandamız</Link></li>
              <li><Link to="/hesabatlar" className="hover:text-[#007052] dark:hover:text-white transition-colors">Şəffaflıq və Hesabatlar</Link></li>
              <li><Link to="/kampaniyalar" className="hover:text-[#007052] dark:hover:text-white transition-colors">Aktiv Layihələr</Link></li>
              <li>
                <button onClick={onOpenVolunteer} className="hover:text-[#007052] dark:hover:text-white transition-colors text-left">
                  Könüllü Ol
                </button>
              </li>
            </ul>
          </div>

          {/* Col 3: Media və Sosial (Bloq -> Instagram) */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D2B24] dark:text-gray-300">
              Media & Əlaqə
            </h4>
            <ul className="space-y-2.5 text-xs text-slate-600 dark:text-gray-400">
              <li>
                <a 
                  href={siteConfig.instagramUrl} 
                  target="_blank" 
                  rel="noreferrer" 
                  className="text-[#DF7A58] dark:text-[#E88560] hover:underline font-semibold flex items-center gap-1"
                >
                  <span>Bloq (Instagram)</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </li>
              <li><Link to="/elaqe" className="hover:text-[#007052] dark:hover:text-white transition-colors">Bizimlə Əlaqə</Link></li>
              <li><Link to="/elaqe" className="hover:text-[#007052] dark:hover:text-white transition-colors">Tez-tez Verilən Suallar</Link></li>
              <li>
                <button onClick={onOpenDonate} className="hover:text-[#007052] dark:hover:text-white transition-colors text-left">
                  İanə Kateqoriyaları
                </button>
              </li>
              <li>
                <button onClick={onOpenRules} className="hover:text-[#007052] dark:hover:text-white transition-colors text-left">
                  Məxfilik və Qaydalar
                </button>
              </li>
            </ul>
          </div>

          {/* Col 4: Newsletter */}
          <div className="space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-[#0D2B24] dark:text-gray-300">
              Xəbərdar Olun
            </h4>
            <p className="text-xs text-slate-600 dark:text-gray-400 leading-relaxed">
              Yeni xeyriyyə kampaniyaları və aylıq hesabatlarımızdan ilk xəbərdar olmaq üçün abunə olun.
            </p>

            <form onSubmit={handleSubscribe} className="space-y-2">
              <div className="relative">
                <input
                  type="email"
                  required
                  value={newsletterEmail}
                  onChange={(e) => setNewsletterEmail(e.target.value)}
                  placeholder="Elektron poçtunuz"
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white dark:bg-white/10 border border-emerald-950/15 dark:border-white/20 text-xs text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-400 focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                />
                <button
                  type="submit"
                  className="absolute right-1.5 top-1.5 bottom-1.5 px-3 rounded-lg bg-[#E88560] hover:bg-[#d87652] text-white text-xs font-bold transition-colors"
                >
                  <ArrowRight className="w-3.5 h-3.5" />
                </button>
              </div>

              {subscribed && (
                <div className="text-[11px] text-[#007052] dark:text-[#5ECDAF] flex items-center gap-1">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  <span>Uğurla abunə oldunuz!</span>
                </div>
              )}
            </form>
          </div>

        </div>

        {/* Bottom Bar: Legal & Copyright */}
        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-600 dark:text-gray-400">
          <div>
            © 2026 <span className="font-semibold text-[#0D2B24] dark:text-white">indo.az</span> • Bütün hüquqlar qorunur. VÖEN: {siteConfig.voen}
          </div>

          <div className="flex items-center gap-6">
            <button onClick={onOpenRules} className="hover:text-[#0D2B24] dark:hover:text-white transition-colors">
              Məxfilik Siyasəti
            </button>
            <button onClick={onOpenRules} className="hover:text-[#0D2B24] dark:hover:text-white transition-colors">
              İstifadə Şərtləri
            </button>
            <a 
              href={siteConfig.instagramUrl} 
              target="_blank" 
              rel="noreferrer" 
              className="text-[#DF7A58] dark:text-[#E88560] hover:underline font-semibold"
            >
              Instagram @indo.aze
            </a>
          </div>
        </div>

      </div>
    </footer>
  );
}
