import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  ChevronDown, 
  ShieldCheck
} from 'lucide-react';
import { siteConfig, faqList } from '../data/siteData';
import ParticleAura from '../components/ParticleAura';
import { IconBadge, InstagramIcon } from '../components/Icons';

export default function ContactPage() {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    subject: 'İanə və Tərəfdaşlıq',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
    setTimeout(() => {
      setSubmitted(false);
      setFormData({ name: '', phone: '', email: '', subject: 'İanə və Tərəfdaşlıq', message: '' });
    }, 5000);
  };

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="pt-28 pb-20 bg-[#F4F8F6] dark:bg-[#071E18] text-[#0D2B24] dark:text-white min-h-screen transition-colors duration-300">
      
      {/* 1. Header with Particle Aura */}
      <section className="relative py-16 sm:py-24 overflow-hidden border-b border-emerald-950/10 dark:border-white/5">
        <ParticleAura />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center space-y-5">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#007052]/10 dark:bg-white/5 border border-[#007052]/20 dark:border-white/10 text-xs text-[#007052] dark:text-[#5ECDAF] font-semibold tracking-wide">
            <span className="w-2 h-2 rounded-full bg-[#007052] dark:bg-[#5ECDAF]"></span>
            <span>24/7 Əlaqə və Dəstək</span>
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight text-[#0D2B24] dark:text-white leading-tight">
            Bizimlə Əlaqə və <span className="text-[#E88560]">Qaynar Xətt</span>
          </h1>

          <p className="text-base sm:text-lg text-slate-600 dark:text-gray-300 max-w-2xl mx-auto leading-relaxed">
            Hər bir sualınız, tərəfdaşlıq təklifiniz və ya yardım müraciətiniz üçün əməkdaşlarımız sizə kömək etməyə hazırdır.
          </p>
        </div>
      </section>

      {/* 2. Contact Channels Cards Grid */}
      <section className="py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          
          {/* Phone */}
          <div className="slide-glass-card rounded-3xl p-6 sm:p-7 space-y-4">
            <IconBadge icon={Phone} tone="glassEmerald" size="lg" />
            <div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">Telefon və Qaynar Xətt</div>
              <a 
                href={`tel:${siteConfig.phones[0].replace(/\s+/g, '')}`}
                className="text-base sm:text-lg font-bold text-[#0D2B24] dark:text-white hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors block mt-1"
              >
                {siteConfig.phones[0]}
              </a>
              <a 
                href={`tel:${siteConfig.phones[1].replace(/\s+/g, '')}`}
                className="text-xs text-slate-500 dark:text-gray-400 hover:text-[#0D2B24] dark:hover:text-white transition-colors block mt-0.5"
              >
                {siteConfig.phones[1]}
              </a>
            </div>
          </div>

          {/* Email */}
          <div className="slide-glass-card rounded-3xl p-6 sm:p-7 space-y-4">
            <IconBadge icon={Mail} tone="glassEmerald" size="lg" />
            <div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">Rəsmi E-poçt</div>
              <a 
                href={`mailto:${siteConfig.email}`}
                className="text-base sm:text-lg font-bold text-[#0D2B24] dark:text-white hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors block mt-1"
              >
                {siteConfig.email}
              </a>
              <span className="text-xs text-slate-500 dark:text-gray-400 block mt-0.5">
                {siteConfig.supportEmail}
              </span>
            </div>
          </div>

          {/* Address */}
          <div className="slide-glass-card rounded-3xl p-6 sm:p-7 space-y-4">
            <IconBadge icon={MapPin} tone="glassEmerald" size="lg" />
            <div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">Ünvan</div>
              <div className="text-sm sm:text-base font-bold text-[#0D2B24] dark:text-white mt-1 leading-snug">
                {siteConfig.address}
              </div>
              <span className="text-xs text-slate-500 dark:text-gray-400 block mt-0.5">
                Filial: {siteConfig.secondAddress}
              </span>
            </div>
          </div>

          {/* Instagram / Work Hours */}
          <div className="slide-glass-card rounded-3xl p-6 sm:p-7 space-y-4">
            <IconBadge icon={Clock} tone="glassEmerald" size="lg" />
            <div>
              <div className="text-xs uppercase font-semibold text-slate-500 dark:text-gray-400">İş Qrafiki</div>
              <div className="text-sm sm:text-base font-bold text-[#0D2B24] dark:text-white mt-1">
                {siteConfig.workHours}
              </div>
              <a 
                href={siteConfig.instagramUrl} 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-xs text-[#DF7A58] dark:text-[#E88560] hover:underline flex items-center gap-1 mt-1 font-semibold"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram: @indo.aze</span>
              </a>
            </div>
          </div>

        </div>
      </section>

      {/* 3. Form and Office Details */}
      <section className="py-12 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Contact Form */}
          <div className="lg:col-span-7 slide-glass-card rounded-3xl p-8 sm:p-10">
            <div className="space-y-3 mb-8">
              <span className="text-xs uppercase font-semibold text-[#007052] dark:text-[#5ECDAF]">Onlayn Əlaqə</span>
              <h3 className="text-2xl sm:text-3xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                Bizə Mesaj Göndərin
              </h3>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300">
                Formu doldurun, məsul əməkdaşımız ən geci 24 saat ərzində sizinlə əlaqə saxlayacaq.
              </p>
            </div>

            {submitted ? (
              <div className="p-6 rounded-2xl bg-[#007052]/10 dark:bg-[#5ECDAF]/20 border border-[#007052]/30 dark:border-[#5ECDAF]/40 text-[#007052] dark:text-[#5ECDAF] space-y-2 animate-in fade-in">
                <div className="flex items-center gap-2 font-bold text-base">
                  <CheckCircle2 className="w-6 h-6" />
                  <span>Müraciətiniz qəbul edildi!</span>
                </div>
                <p className="text-xs sm:text-sm text-slate-700 dark:text-gray-200">
                  Təşəkkür edirik. Məlumatlarınız qeydə alındı və müvafiq şöbəmiz tezliklə sizinlə əlaqə saxlayacaq.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-gray-300">Adınız və Soyadınız *</label>
                    <input
                      type="text"
                      required
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      placeholder="Məs: Əli Məmmədov"
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-gray-300">Telefon Nömrəniz *</label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      placeholder="+994 50 000 00 00"
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-gray-300">E-poçt Ünvanınız</label>
                    <input
                      type="email"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      placeholder="adiniz@example.com"
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-xs font-semibold text-slate-700 dark:text-gray-300">Müraciət Mövzusu</label>
                    <select
                      value={formData.subject}
                      onChange={(e) => setFormData({ ...formData, subject: e.target.value })}
                      className="w-full px-4 py-3 rounded-xl bg-white dark:bg-[#08221B] border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                    >
                      <option value="İanə və Tərəfdaşlıq">İanə və Tərəfdaşlıq</option>
                      <option value="Yardım Müraciəti">Yardım Müraciəti</option>
                      <option value="Könüllülük">Könüllülük Fəaliyyəti</option>
                      <option value="Təhsil Təqaüdü">Təhsil Təqaüdü Sorğusu</option>
                      <option value="Digər">Digər Mövzu</option>
                    </select>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-slate-700 dark:text-gray-300">Mesajınız *</label>
                  <textarea
                    required
                    rows="4"
                    value={formData.message}
                    onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                    placeholder="Müraciətinizi qeyd edin..."
                    className="w-full px-4 py-3 rounded-xl bg-white dark:bg-white/5 border border-emerald-950/15 dark:border-white/15 text-[#0D2B24] dark:text-white placeholder-slate-400 dark:placeholder-gray-500 text-sm focus:outline-none focus:border-[#007052] dark:focus:border-[#5ECDAF]"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 rounded-xl bg-[#E88560] hover:bg-[#d87652] text-white font-bold text-sm transition-all shadow-md flex items-center justify-center gap-2"
                >
                  <Send className="w-4 h-4" />
                  <span>Mesajı Göndər</span>
                </button>
              </form>
            )}
          </div>

          {/* Right Side Info & Emergency Hotline */}
          <div className="lg:col-span-5 space-y-6">
            
            {/* Emergency Hotline Card */}
            <div className="slide-glass-card rounded-3xl p-8 border-[#007052]/20 dark:border-[#5ECDAF]/30 space-y-4">
              <span className="text-xs uppercase font-semibold text-[#007052] dark:text-[#5ECDAF] bg-[#007052]/10 dark:bg-[#5ECDAF]/10 px-3 py-1 rounded-full border border-[#007052]/20 dark:border-[#5ECDAF]/20">
                Təcili Hallar
              </span>
              <h4 className="text-2xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
                Təcili Dəstək və Sosial Müdaxilə
              </h4>
              <p className="text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed font-normal">
                Əgər kəskin ərzaq çatışmazlığı, təcili tibbi əməliyyat və ya ağır sosial böhranla qarşılaşmısınızsa, birbaşa qaynar xəttimizə zəng vura bilərsiniz.
              </p>
              <div className="pt-2">
                <a
                  href={`tel:${siteConfig.phones[0].replace(/\s+/g, '')}`}
                  className="inline-flex items-center gap-3 px-6 py-3.5 rounded-2xl bg-[#007052] text-white hover:bg-[#005e44] dark:bg-[#5ECDAF] dark:text-[#08221B] font-bold text-sm shadow-md dark:hover:bg-[#48C7A0] transition-colors"
                >
                  <Phone className="w-4 h-4 stroke-[2.5]" />
                  <span>{siteConfig.phones[0]}</span>
                </a>
              </div>
            </div>

            {/* Legal Notice */}
            <div className="slide-glass-card rounded-3xl p-7 space-y-3">
              <div className="flex items-center gap-2 text-xs font-semibold text-[#007052] dark:text-[#5ECDAF]">
                <ShieldCheck className="w-4 h-4" />
                <span>Rəsmi Hüquqi Qeydiyyat</span>
              </div>
              <p className="text-xs text-slate-600 dark:text-gray-300 leading-relaxed">
                «İnkişafa doğru imkansız ailələrə sosial yardım və hüquqi maarifləndirmə» İctimai Birliyi Azərbaycan Respublikası Ədliyyə Nazirliyində rəsmi dövlət qeydiyyatına alınmışdır.
              </p>
              <div className="text-xs text-slate-500 dark:text-gray-400 font-mono">
                VÖEN: {siteConfig.voen}
              </div>
            </div>

          </div>

        </div>
      </section>

      {/* 4. FAQ Accordion */}
      <section className="py-20 border-t border-emerald-950/10 dark:border-white/5 bg-[#EBF4F0] dark:bg-[#051813] transition-colors duration-300">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
          <div className="text-center space-y-3">
            <span className="text-xs uppercase tracking-wider text-[#007052] dark:text-[#5ECDAF] font-semibold bg-[#007052]/10 dark:bg-[#5ECDAF]/10 px-3 py-1 rounded-full border border-[#007052]/20 dark:border-[#5ECDAF]/20">
              Məlumat Mərkəzi
            </span>
            <h3 className="text-3xl sm:text-4xl font-bold text-[#0D2B24] dark:text-white tracking-tight">
              Tez-Tez Verilən Suallar
            </h3>
            <p className="text-sm text-slate-600 dark:text-gray-300">
              İanə prosesi, hüquqi şəffaflıq və yardım müraciətləri barədə ən çox soruşulan sualların cavabları.
            </p>
          </div>

          <div className="space-y-4">
            {faqList.map((item, index) => {
              const isOpen = openFaq === index;
              return (
                <div
                  key={index}
                  className="slide-glass-card rounded-2xl overflow-hidden transition-all"
                >
                  <button
                    type="button"
                    onClick={() => toggleFaq(index)}
                    className="w-full p-5 text-left flex items-center justify-between gap-4 font-semibold text-sm sm:text-base text-[#0D2B24] dark:text-white hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors"
                  >
                    <span>{item.q}</span>
                    <ChevronDown
                      className={`w-5 h-5 text-[#007052] dark:text-[#5ECDAF] shrink-0 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <div className="px-5 pb-5 pt-2 text-xs sm:text-sm text-slate-600 dark:text-gray-300 leading-relaxed border-t border-emerald-950/10 dark:border-white/10 animate-in fade-in">
                      {item.a}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </section>

    </div>
  );
}
