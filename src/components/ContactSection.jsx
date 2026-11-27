import React, { useState } from 'react';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Clock, 
  Send, 
  CheckCircle2, 
  MessageCircle, 
  ChevronDown,
  HelpCircle
} from 'lucide-react';
import { siteConfig, faqList } from '../data/siteData';
import { IconBadge, InstagramIcon } from './Icons';

export default function ContactSection() {
  const [formSubmitted, setFormSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    setFormSubmitted(true);
    setTimeout(() => setFormSubmitted(false), 5000);
  };

  return (
    <section id="contact" className="py-24 bg-white border-t border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Contact Info Cards (Frosted Glassmorphism with IconBadge) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
          <div className="bg-gray-50/80 backdrop-blur-sm rounded-3xl p-6 border border-gray-200/80 space-y-3.5 shadow-sm">
            <IconBadge icon={MapPin} tone="green" size="md" />
            <h4 className="font-bold text-base text-indo-dark">Ofis Ünvanımız</h4>
            <p className="text-xs sm:text-sm text-gray-600 leading-relaxed">
              {siteConfig.address}
            </p>
            <p className="text-[11px] text-gray-400">
              Alternativ ünvan: {siteConfig.secondAddress}
            </p>
          </div>

          <div className="bg-gray-50/80 backdrop-blur-sm rounded-3xl p-6 border border-gray-200/80 space-y-3.5 shadow-sm">
            <IconBadge icon={Phone} tone="coral" size="md" />
            <h4 className="font-bold text-base text-indo-dark">Qaynar Xətt və Zəng</h4>
            <div className="space-y-1">
              <a href={`tel:${siteConfig.phones[0]}`} className="block text-xs sm:text-sm font-semibold text-gray-800 hover:text-indo-coral">
                {siteConfig.phones[0]} (Əsas)
              </a>
              <a href={`tel:${siteConfig.phones[1]}`} className="block text-xs sm:text-sm font-semibold text-gray-800 hover:text-indo-coral">
                {siteConfig.phones[1]} (Dəstək)
              </a>
            </div>
            <p className="text-[11px] text-gray-400">
              İş vaxtı: {siteConfig.workHours}
            </p>
          </div>

          <div className="bg-gray-50/80 backdrop-blur-sm rounded-3xl p-6 border border-gray-200/80 space-y-3.5 shadow-sm">
            <IconBadge icon={Mail} tone="mint" size="md" />
            <h4 className="font-bold text-base text-indo-dark">Elektron Poçt və Sosial</h4>
            <div className="space-y-1 text-xs sm:text-sm font-semibold text-gray-800">
              <a href={`mailto:${siteConfig.email}`} className="block hover:text-indo-green">
                {siteConfig.email}
              </a>
              <a 
                href={siteConfig.instagramUrl} 
                target="_blank" 
                rel="noreferrer" 
                className="flex items-center gap-1.5 text-indo-coral hover:underline font-bold text-xs pt-1"
              >
                <InstagramIcon className="w-3.5 h-3.5" />
                <span>Instagram: @indo.aze</span>
              </a>
            </div>
          </div>
        </div>

        {/* 2-Column: Form + FAQ Accordion */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12">
          
          {/* Left: Contact Form */}
          <div className="lg:col-span-6 bg-gray-50/70 backdrop-blur-sm p-8 rounded-3xl border border-gray-200/80 shadow-sm">
            <h3 className="text-2xl font-bold text-indo-dark mb-2 tracking-tight">
              Bizə Mesaj Göndərin
            </h3>
            <p className="text-xs sm:text-sm text-gray-500 mb-6 leading-relaxed">
              Əməkdaşlıq, ianə təklifləri və ya suallarınızla bağlı bizə yazın. Komandamız ən qısa müddətdə cavablandıracaqdır.
            </p>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Adınız *</label>
                  <input
                    type="text"
                    required
                    placeholder="Məs: Əli"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Soyadınız</label>
                  <input
                    type="text"
                    placeholder="Məs: Məmmədov"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Telefon Nömrəniz *</label>
                  <input
                    type="tel"
                    required
                    placeholder="+994 50 000 00 00"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-gray-600 mb-1">Elektron Poçt</label>
                  <input
                    type="email"
                    placeholder="ad@misal.az"
                    className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Müraciət Mövzusu</label>
                <select className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral">
                  <option>Ümumi İanə və Dəstək</option>
                  <option>Könüllülük Fəaliyyəti</option>
                  <option>Korporativ Əməkdaşlıq</option>
                  <option>Sosial Yardım Müraciəti</option>
                  <option>Digər Təklif</option>
                </select>
              </div>

              <div>
                <label className="block text-xs font-semibold text-gray-600 mb-1">Mesajınız *</label>
                <textarea
                  rows="4"
                  required
                  placeholder="Mesajınızı ətraflı qeyd edin..."
                  className="w-full px-4 py-2.5 rounded-xl border border-gray-200 bg-white text-sm focus:outline-none focus:ring-2 focus:ring-indo-coral"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 px-6 rounded-xl bg-indo-dark hover:bg-indo-green text-white font-bold text-xs sm:text-sm transition-colors flex items-center justify-center gap-2 shadow-sm"
              >
                <Send className="w-4 h-4 text-indo-mint" />
                <span>Mesajı Göndər</span>
              </button>

              {formSubmitted && (
                <div className="p-3.5 rounded-xl bg-emerald-50 border border-emerald-300 text-emerald-900 text-xs flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                  <span>Mesajınız qəbul edildi. Tezliklə sizinlə əlaqə saxlayacağıq.</span>
                </div>
              )}
            </form>
          </div>

          {/* Right: FAQ Accordion */}
          <div className="lg:col-span-6 space-y-4">
            <div className="mb-6">
              <span className="text-xs uppercase tracking-wider font-semibold text-indo-green bg-emerald-50 px-3 py-1 rounded-full inline-block mb-2 border border-emerald-100">
                Suallarınız Var?
              </span>
              <h3 className="text-2xl font-bold text-indo-dark tracking-tight">
                Tez-tez Verilən Suallar
              </h3>
            </div>

            <div className="space-y-3">
              {faqList.map((item, idx) => {
                const isOpen = openFaq === idx;
                return (
                  <div
                    key={idx}
                    className="border border-gray-200/80 rounded-2xl bg-white/80 backdrop-blur-sm overflow-hidden transition-all shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="w-full p-4 sm:p-5 text-left flex items-center justify-between gap-4 font-bold text-xs sm:text-sm text-indo-dark hover:text-indo-green transition-colors"
                    >
                      <span className="flex items-center gap-2.5">
                        <HelpCircle className="w-4 h-4 text-indo-coral shrink-0" />
                        <span>{item.q}</span>
                      </span>
                      <ChevronDown
                        className={`w-4 h-4 text-gray-400 shrink-0 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-indo-green' : ''
                        }`}
                      />
                    </button>

                    {isOpen && (
                      <div className="px-5 pb-5 text-xs sm:text-sm text-gray-600 leading-relaxed border-t border-gray-100 pt-3 animate-in fade-in">
                        {item.a}
                      </div>
                    )}
                  </div>
                );
              })}
            </div>

            {/* Quick Hotline Pill */}
            <div className="mt-8 p-5 rounded-2xl bg-[#0B251F] text-white flex items-center justify-between gap-4 border border-white/10 shadow-sm">
              <div>
                <div className="text-xs text-indo-mint font-semibold">Təcili sualınız var?</div>
                <div className="text-sm sm:text-base font-bold text-white mt-0.5">Qaynar xəttimizə zəng edin</div>
              </div>
              <a
                href={`tel:${siteConfig.phones[0]}`}
                className="px-4 py-2.5 rounded-xl bg-indo-coral text-white font-bold text-xs shadow-sm hover:bg-indo-coralDark transition-colors shrink-0"
              >
                {siteConfig.phones[0]}
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
