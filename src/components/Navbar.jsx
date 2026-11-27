import React, { useState, useEffect } from 'react';
import { NavLink, Link, useLocation } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  Heart, 
  Users, 
  ChevronRight
} from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { InstagramIcon } from './Icons';

export default function Navbar({ onOpenDonate, onOpenVolunteer }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Ana Səhifə', path: '/' },
    { label: 'Haqqımızda', path: '/haqqimizda' },
    { label: 'Kampaniyalar', path: '/kampaniyalar' },
    { label: 'Hesabatlar', path: '/hesabatlar' },
    { label: 'Komandamız', path: '/komandamiz' },
    { 
      label: 'Bloq', 
      path: siteConfig.instagramUrl, 
      isExternal: true, 
      badge: 'Instagram' 
    },
    { label: 'Əlaqə', path: '/elaqe' },
  ];

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 1. Top Utility Bar (Desktop only, subtle deep emerald) */}
      <div className={`bg-[#051813] text-white/80 text-xs py-2 px-4 transition-all duration-300 hidden md:block border-b border-white/10 ${isScrolled ? 'h-0 py-0 opacity-0 overflow-hidden' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#5ECDAF]" />
              <span>{siteConfig.address}</span>
            </div>
            <div className="h-3 w-px bg-white/20"></div>
            <a href={`tel:${siteConfig.phones[0]}`} className="flex items-center gap-1.5 hover:text-[#5ECDAF] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#5ECDAF]" />
              <span>{siteConfig.phones[0]}</span>
            </a>
            <div className="h-3 w-px bg-white/20"></div>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-1.5 hover:text-[#5ECDAF] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#5ECDAF]" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-white/60">VÖEN: {siteConfig.voen}</span>
            <div className="h-3 w-px bg-white/20"></div>
            <a 
              href={siteConfig.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-white hover:text-[#E88560] transition-colors font-medium"
              title="Rəsmi Instagram Səhifəsi"
            >
              <InstagramIcon className="w-3.5 h-3.5 text-[#E88560]" />
              <span>@indo.aze</span>
            </a>
          </div>
        </div>
      </div>

      {/* 2. Main Navbar with High-End Glassmorphism */}
      <nav className={`transition-all duration-300 ${
        isScrolled 
          ? 'bg-[#08221B]/95 backdrop-blur-xl shadow-xl shadow-black/20 py-3 border-b border-white/10' 
          : 'bg-[#08221B]/85 backdrop-blur-md py-4 border-b border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 p-1 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
              <img src="/assets/logo.svg" alt="indo.az" className="w-full h-full object-contain filter brightness-0 invert" />
            </div>
            <span className="text-xl font-bold tracking-tight text-white group-hover:text-[#5ECDAF] transition-colors">
              indo.az
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-2">
            {navLinks.map((item) => {
              if (item.isExternal) {
                return (
                  <a
                    key={item.label}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all flex items-center gap-1.5 text-white/90 hover:text-[#E88560] hover:bg-white/5"
                  >
                    <span>{item.label}</span>
                    <span className="bg-[#E88560]/20 text-[#E88560] text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 border border-[#E88560]/30">
                      <InstagramIcon className="w-2.5 h-2.5" />
                      <span>Canlı</span>
                    </span>
                  </a>
                );
              }

              return (
                <NavLink
                  key={item.label}
                  to={item.path}
                  end={item.path === '/'}
                  className={({ isActive }) => `px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#5ECDAF]/20 text-[#5ECDAF] border border-[#5ECDAF]/30 shadow-sm' 
                      : 'text-gray-200 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          {/* Action CTAs */}
          <div className="hidden sm:flex items-center gap-2.5 xl:gap-3 shrink-0">
            <button
              onClick={onOpenVolunteer}
              className="px-4 py-2.5 rounded-xl text-xs xl:text-sm font-semibold text-white bg-white/5 hover:bg-white/10 transition-colors flex items-center gap-1.5 border border-white/15 shrink-0"
            >
              <Users className="w-4 h-4 text-[#5ECDAF]" />
              <span>Könüllü Ol</span>
            </button>

            <button
              onClick={onOpenDonate}
              className="px-5 py-2.5 rounded-xl text-xs xl:text-sm font-bold text-white bg-[#E88560] hover:bg-[#d87652] transition-all duration-200 shadow-md shadow-[#E88560]/30 hover:shadow-lg hover:scale-105 flex items-center gap-2 shrink-0 group cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
              <span>İanə Et</span>
            </button>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              onClick={onOpenDonate}
              className="sm:hidden px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#E88560] shadow-sm flex items-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>İanə</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-white hover:bg-white/10 focus:outline-none"
              aria-label="Menyu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-[#08221B] border-b border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
            <div className="grid gap-1">
              {navLinks.map((item) => {
                if (item.isExternal) {
                  return (
                    <a
                      key={item.label}
                      href={item.path}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setMobileMenuOpen(false)}
                      className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold bg-[#E88560]/10 text-[#E88560] border border-[#E88560]/20"
                    >
                      <span className="flex items-center gap-2">
                        <span>{item.label}</span>
                        <InstagramIcon className="w-3.5 h-3.5 text-[#E88560]" />
                      </span>
                      <span className="text-xs bg-[#E88560] text-white px-2 py-0.5 rounded-md font-bold">
                        Instagram
                      </span>
                    </a>
                  );
                }

                return (
                  <NavLink
                    key={item.label}
                    to={item.path}
                    end={item.path === '/'}
                    onClick={() => setMobileMenuOpen(false)}
                    className={({ isActive }) => `flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold ${
                      isActive 
                        ? 'bg-[#5ECDAF]/20 text-[#5ECDAF] border border-[#5ECDAF]/30' 
                        : 'text-gray-200 hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-gray-500" />
                  </NavLink>
                );
              })}
            </div>

            <div className="pt-3 border-t border-white/10 grid grid-cols-2 gap-2">
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenVolunteer(); }}
                className="w-full py-3 px-3 rounded-xl text-xs font-semibold text-white bg-white/10 border border-white/15 flex items-center justify-center gap-1.5"
              >
                <Users className="w-4 h-4 text-[#5ECDAF]" />
                <span>Könüllü Ol</span>
              </button>
              <button
                onClick={() => { setMobileMenuOpen(false); onOpenDonate(); }}
                className="w-full py-3 px-3 rounded-xl text-xs font-bold text-white bg-[#E88560] flex items-center justify-center gap-1.5 shadow-md shadow-[#E88560]/30"
              >
                <Heart className="w-4 h-4 fill-white" />
                <span>İanə Et</span>
              </button>
            </div>
          </div>
        )}
      </nav>
    </header>
  );
}
