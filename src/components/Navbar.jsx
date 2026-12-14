import React, { useState, useEffect } from 'react';
import { NavLink, Link, useNavigate } from 'react-router-dom';
import { 
  Phone, 
  Mail, 
  MapPin, 
  Menu, 
  X, 
  Heart, 
  ChevronRight,
  LogOut,
  Sun,
  Moon
} from 'lucide-react';
import { siteConfig } from '../data/siteData';
import { InstagramIcon } from './Icons';
import { useAuth } from '../context/AuthContext';
import { useTheme } from '../context/ThemeContext';

export default function Navbar({ onOpenVolunteer }) {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [userMenuOpen, setUserMenuOpen] = useState(false);

  const { user, isAuthenticated, logout } = useAuth();
  const { isDark, toggleTheme } = useTheme();
  const navigate = useNavigate();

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

  const handleDonateClick = () => {
    navigate('/donation');
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
      {/* 1. Top Utility Bar */}
      <div className={`bg-[#E6F1EC] dark:bg-[#051813] text-[#1D4036] dark:text-white/80 text-xs py-2 px-4 transition-all duration-300 hidden md:block border-b border-emerald-950/10 dark:border-white/10 ${isScrolled ? 'h-0 py-0 opacity-0 overflow-hidden' : 'opacity-100'}`}>
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-1.5 text-slate-700 dark:text-gray-300">
              <MapPin className="w-3.5 h-3.5 text-[#007052] dark:text-[#5ECDAF]" />
              <span>{siteConfig.address}</span>
            </div>
            <div className="h-3 w-px bg-emerald-950/15 dark:bg-white/20"></div>
            <a href={`tel:${siteConfig.phones[0]}`} className="flex items-center gap-1.5 hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors">
              <Phone className="w-3.5 h-3.5 text-[#007052] dark:text-[#5ECDAF]" />
              <span>{siteConfig.phones[0]}</span>
            </a>
            <div className="h-3 w-px bg-emerald-950/15 dark:bg-white/20"></div>
            <a href={`mailto:${siteConfig.email}`} className="flex items-center gap-1.5 hover:text-[#007052] dark:hover:text-[#5ECDAF] transition-colors">
              <Mail className="w-3.5 h-3.5 text-[#007052] dark:text-[#5ECDAF]" />
              <span>{siteConfig.email}</span>
            </a>
          </div>

          <div className="flex items-center gap-4">
            <span className="text-slate-600 dark:text-white/60">VÖEN: {siteConfig.voen}</span>
            <div className="h-3 w-px bg-emerald-950/15 dark:bg-white/20"></div>
            <a 
              href={siteConfig.instagramUrl} 
              target="_blank" 
              rel="noopener noreferrer" 
              className="flex items-center gap-1 text-[#0D2B24] dark:text-white hover:text-[#E88560] transition-colors font-medium"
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
          ? 'bg-white/95 dark:bg-[#08221B]/95 backdrop-blur-xl shadow-lg shadow-emerald-950/5 dark:shadow-black/20 py-3 border-b border-emerald-950/10 dark:border-white/10' 
          : 'bg-white/85 dark:bg-[#08221B]/85 backdrop-blur-md py-4 border-b border-emerald-950/5 dark:border-white/5'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center gap-3">
          
          {/* Logo */}
          <Link to="/" className="flex items-center gap-2.5 group shrink-0">
            <div className="w-9 h-9 sm:w-10 sm:h-10 p-1 rounded-xl bg-emerald-900/5 dark:bg-white/5 border border-emerald-900/10 dark:border-white/10 flex items-center justify-center">
              <img src="/assets/logo.svg" alt="indo.az" className="w-full h-full object-contain dark:filter dark:brightness-0 dark:invert" />
            </div>
            <span className="text-xl font-bold tracking-tight text-[#0D2B24] dark:text-white group-hover:text-[#007052] dark:group-hover:text-[#5ECDAF] transition-colors">
              indo.az
            </span>
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden lg:flex items-center gap-1 xl:gap-1.5">
            {navLinks.map((item) => {
              if (item.isExternal) {
                return (
                  <a
                    key={item.label}
                    href={item.path}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all flex items-center gap-1.5 text-slate-700 dark:text-white/90 hover:text-[#E88560] hover:bg-emerald-950/5 dark:hover:bg-white/5"
                  >
                    <span>{item.label}</span>
                    <span className="bg-[#E88560]/15 dark:bg-[#E88560]/20 text-[#DF7A58] dark:text-[#E88560] text-[10px] font-bold px-1.5 py-0.5 rounded-full flex items-center gap-1 border border-[#E88560]/30">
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
                  className={({ isActive }) => `px-3 py-2 rounded-xl text-xs xl:text-sm font-semibold transition-all duration-200 ${
                    isActive 
                      ? 'bg-[#007052]/10 text-[#007052] border border-[#007052]/20 dark:bg-[#5ECDAF]/20 dark:text-[#5ECDAF] dark:border-[#5ECDAF]/30 shadow-sm' 
                      : 'text-slate-700 hover:text-[#0D2B24] hover:bg-emerald-950/5 dark:text-gray-200 dark:hover:text-white dark:hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </NavLink>
              );
            })}
          </div>

          {/* Action CTAs, Theme Switcher & Auth State */}
          <div className="hidden sm:flex items-center gap-2 xl:gap-2.5 shrink-0">
            
            {/* Light / Dark Theme Toggle Pill */}
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Açıq temaya keç' : 'Tünd temaya keç'}
              title={isDark ? 'Açıq (Light) versiya' : 'Tünd (Dark) versiya'}
              className="flex items-center gap-1.5 px-2.5 py-2 rounded-xl bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 border border-emerald-950/10 dark:border-white/15 text-xs font-semibold text-[#0D2B24] dark:text-gray-200 transition-all cursor-pointer"
            >
              {isDark ? (
                <>
                  <Sun className="w-4 h-4 text-amber-400" />
                  <span className="hidden xl:inline">Açıq</span>
                </>
              ) : (
                <>
                  <Moon className="w-4 h-4 text-[#007052]" />
                  <span className="hidden xl:inline">Tünd</span>
                </>
              )}
            </button>

            {/* If Authenticated: User Avatar & Logout */}
            {isAuthenticated ? (
              <div className="relative">
                <button
                  type="button"
                  onClick={() => setUserMenuOpen(!userMenuOpen)}
                  className="flex items-center gap-2 px-3 py-1.5 rounded-xl bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 border border-emerald-950/10 dark:border-white/15 transition-all text-left"
                >
                  <img
                    src={user.avatar || '/assets/person-1.jpg'}
                    alt={user.fullName}
                    className="w-7 h-7 rounded-full border border-[#007052] dark:border-[#5ECDAF] object-cover"
                  />
                  <span className="text-xs font-bold text-[#0D2B24] dark:text-white max-w-[100px] truncate">
                    {user.fullName}
                  </span>
                </button>

                {/* User Dropdown */}
                {userMenuOpen && (
                  <div className="absolute right-0 mt-2 w-48 slide-glass-card rounded-2xl p-2 shadow-xl space-y-1 animate-in fade-in duration-150 z-50">
                    <div className="px-3 py-2 text-[11px] text-slate-500 dark:text-gray-400 border-b border-emerald-950/10 dark:border-white/10 truncate">
                      {user.email}
                    </div>
                    <Link
                      to="/donation"
                      onClick={() => setUserMenuOpen(false)}
                      className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-[#0D2B24] dark:text-white hover:bg-emerald-950/5 dark:hover:bg-white/10 flex items-center gap-2"
                    >
                      <Heart className="w-3.5 h-3.5 text-[#007052] dark:text-[#5ECDAF]" />
                      <span>İanə Et</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() => { setUserMenuOpen(false); logout(); }}
                      className="w-full px-3 py-2 rounded-xl text-xs font-semibold text-rose-600 dark:text-rose-300 hover:bg-rose-500/10 flex items-center gap-2 text-left"
                    >
                      <LogOut className="w-3.5 h-3.5" />
                      <span>Çıxış et</span>
                    </button>
                  </div>
                )}
              </div>
            ) : (
              /* If Not Authenticated: Sign Up / Sign In Links */
              <div className="flex items-center gap-2">
                <Link
                  to="/login"
                  className="px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold text-slate-700 hover:text-[#0D2B24] hover:bg-emerald-950/5 dark:text-gray-300 dark:hover:text-white dark:hover:bg-white/5 transition-colors"
                >
                  Daxil ol
                </Link>

                <Link
                  to="/register"
                  className="px-3.5 py-2 rounded-xl text-xs xl:text-sm font-semibold text-[#0D2B24] dark:text-white bg-emerald-950/5 hover:bg-emerald-950/10 dark:bg-white/5 dark:hover:bg-white/10 border border-emerald-950/15 dark:border-white/15 transition-colors"
                >
                  Qeydiyyat
                </Link>
              </div>
            )}

            {/* Donate CTA button */}
            <button
              onClick={handleDonateClick}
              className="px-5 py-2.5 rounded-xl text-xs xl:text-sm font-bold text-white bg-[#E88560] hover:bg-[#d87652] transition-all duration-200 shadow-md shadow-[#E88560]/30 hover:shadow-lg hover:scale-105 flex items-center gap-2 shrink-0 group cursor-pointer"
            >
              <Heart className="w-4 h-4 fill-white group-hover:scale-110 transition-transform" />
              <span>İanə Et</span>
            </button>
          </div>

          {/* Mobile Menu Button & Quick Theme Toggle */}
          <div className="lg:hidden flex items-center gap-2">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label={isDark ? 'Açıq temaya keç' : 'Tünd temaya keç'}
              className="p-2 rounded-xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10 text-[#0D2B24] dark:text-white"
            >
              {isDark ? <Sun className="w-4 h-4 text-amber-400" /> : <Moon className="w-4 h-4 text-[#007052]" />}
            </button>
            <button
              onClick={handleDonateClick}
              className="sm:hidden px-3 py-1.5 rounded-xl text-xs font-bold text-white bg-[#E88560] shadow-sm flex items-center gap-1"
            >
              <Heart className="w-3.5 h-3.5 fill-white" />
              <span>İanə</span>
            </button>
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="p-2 rounded-xl text-[#0D2B24] dark:text-white hover:bg-emerald-950/5 dark:hover:bg-white/10 focus:outline-none"
              aria-label="Menyu"
            >
              {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
            </button>
          </div>
        </div>

        {/* Mobile Dropdown Drawer */}
        {mobileMenuOpen && (
          <div className="lg:hidden bg-white dark:bg-[#08221B] border-b border-emerald-950/10 dark:border-white/10 px-4 pt-3 pb-6 space-y-3 animate-in fade-in slide-in-from-top-4 duration-200">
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
                      className="flex items-center justify-between px-3.5 py-3 rounded-xl text-sm font-semibold bg-[#E88560]/10 text-[#DF7A58] dark:text-[#E88560] border border-[#E88560]/20"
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
                        ? 'bg-[#007052]/10 text-[#007052] border border-[#007052]/20 dark:bg-[#5ECDAF]/20 dark:text-[#5ECDAF] dark:border-[#5ECDAF]/30' 
                        : 'text-slate-700 hover:bg-emerald-950/5 dark:text-gray-200 dark:hover:bg-white/5'
                    }`}
                  >
                    <span>{item.label}</span>
                    <ChevronRight className="w-4 h-4 text-slate-400 dark:text-gray-500" />
                  </NavLink>
                );
              })}
            </div>

            {/* Mobile Auth & Actions */}
            <div className="pt-3 border-t border-emerald-950/10 dark:border-white/10 space-y-2">
              {isAuthenticated ? (
                <div className="flex items-center justify-between p-3 rounded-xl bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/10 dark:border-white/10">
                  <div className="flex items-center gap-2.5">
                    <img
                      src={user.avatar || '/assets/person-1.jpg'}
                      alt={user.fullName}
                      className="w-8 h-8 rounded-full border border-[#007052] dark:border-[#5ECDAF] object-cover"
                    />
                    <div className="text-xs">
                      <div className="font-bold text-[#0D2B24] dark:text-white">{user.fullName}</div>
                      <div className="text-[10px] text-slate-500 dark:text-gray-400">{user.email}</div>
                    </div>
                  </div>
                  <button
                    onClick={() => { setMobileMenuOpen(false); logout(); }}
                    className="text-xs text-rose-600 dark:text-rose-300 font-semibold px-2 py-1 rounded-lg bg-rose-500/10"
                  >
                    Çıxış
                  </button>
                </div>
              ) : (
                <div className="grid grid-cols-2 gap-2">
                  <Link
                    to="/login"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold text-center text-[#0D2B24] dark:text-white bg-emerald-950/5 dark:bg-white/5 border border-emerald-950/15 dark:border-white/15"
                  >
                    Daxil ol
                  </Link>
                  <Link
                    to="/register"
                    onClick={() => setMobileMenuOpen(false)}
                    className="w-full py-2.5 rounded-xl text-xs font-semibold text-center text-white dark:text-[#08221B] bg-[#007052] dark:bg-[#5ECDAF] font-bold"
                  >
                    Qeydiyyat
                  </Link>
                </div>
              )}

              <button
                onClick={() => { setMobileMenuOpen(false); handleDonateClick(); }}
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
