import React, { useState, useEffect } from 'react';
import { Menu, X, Globe, Sun, Moon, MapPin, Phone, Clock } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface NavbarProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
  darkMode: boolean;
  toggleDarkMode: () => void;
}

export default function Navbar({ currentLang, setLang, darkMode, toggleDarkMode }: NavbarProps) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [langDropdownOpen, setLangDropdownOpen] = useState(false);

  const t = TRANSLATIONS[currentLang];

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const menuItems = [
    { name: t.navHome, id: 'home' },
    { name: t.navAbout, id: 'about' },
    { name: t.navMenu, id: 'menu' },
    { name: t.navSpecials, id: 'specials' },
    { name: t.navGallery, id: 'gallery' },
    { name: t.navWhyUs, id: 'why-us' },
    { name: t.navReviews, id: 'reviews' },
    { name: t.navFAQ, id: 'faq' },
    { name: t.navContact, id: 'contact' },
  ];

  const languages = [
    { code: 'ar' as Language, label: 'العربية (AR)', flag: '🇲🇦' },
    { code: 'en' as Language, label: 'English (EN)', flag: '🇬🇧' },
    { code: 'fr' as Language, label: 'Français (FR)', flag: '🇫🇷' },
    { code: 'es' as Language, label: 'Español (ES)', flag: '🇪🇸' },
  ];

  const handleScrollTo = (id: string) => {
    setMobileMenuOpen(false);
    const element = document.getElementById(id);
    if (element) {
      const offset = 80; // height of sticky bar
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  return (
    <header className="fixed top-0 left-0 w-full z-50 transition-all duration-300">
      {/* Upper bar for contact/hours */}
      <div className={`hidden lg:block border-b transition-colors duration-300 ${
        scrolled 
          ? 'h-0 opacity-0 overflow-hidden border-transparent' 
          : 'bg-luxury-dark/90 text-gold-200 border-gold-900/10 py-2'
      }`}>
        <div className="max-w-7xl mx-auto px-6 flex justify-between items-center text-xs tracking-wider">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5 font-sans">
              <Phone size={12} className="text-gold-400" />
              <span dir="ltr">+212 5232-91919</span>
            </span>
            <span className="flex items-center gap-1.5 font-sans">
              <MapPin size={12} className="text-gold-400" />
              <span>{t.locationAddressVal.split('،')[1] || 'Benslimane'}</span>
            </span>
          </div>
          <div className="flex items-center gap-2 font-sans font-medium text-gold-300">
            <Clock size={12} className="text-gold-400" />
            <span>{t.hoursTime}</span>
          </div>
        </div>
      </div>

      {/* Main Navbar */}
      <nav className={`w-full transition-all duration-300 border-b ${
        scrolled
          ? darkMode 
            ? 'bg-luxury-dark/95 backdrop-blur-md shadow-2xl py-3 border-gold-900/20' 
            : 'bg-white/95 backdrop-blur-md shadow-lg py-3 border-gold-200/20'
          : darkMode
            ? 'bg-transparent py-5 border-transparent'
            : 'bg-transparent py-5 border-transparent'
      }`}>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 flex justify-between items-center">
          
          {/* Logo */}
          <button 
            onClick={() => handleScrollTo('home')} 
            className="flex items-center gap-2 group cursor-pointer text-left"
            id="nav-logo"
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-600 to-gold-400 p-[1.5px] shadow-lg flex items-center justify-center transition-transform group-hover:rotate-12 duration-300">
              <div className="w-full h-full bg-luxury-dark rounded-[7px] flex items-center justify-center font-serif text-lg font-bold text-gold-400">
                T
              </div>
            </div>
            <div className="flex flex-col">
              <span className={`font-serif text-base sm:text-lg font-bold tracking-tight uppercase leading-none ${
                scrolled 
                  ? darkMode ? 'text-white' : 'text-coffee-800'
                  : 'text-white'
              }`}>
                Taiba Hut
              </span>
              <span className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold leading-none mt-1">
                Restaurant & Café
              </span>
            </div>
          </button>

          {/* Nav Links - Desktop */}
          <div className="hidden lg:flex items-center gap-1.5 xl:gap-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`px-3 py-1.5 rounded-full text-xs font-medium tracking-wide transition-all uppercase duration-200 hover:text-gold-400 cursor-pointer ${
                  scrolled
                    ? darkMode 
                      ? 'text-gray-300 hover:bg-gold-500/10' 
                      : 'text-coffee-700 hover:bg-coffee-100/30'
                    : 'text-white hover:bg-white/10'
                }`}
              >
                {item.name}
              </button>
            ))}
          </div>

          {/* Controls - Language switcher, Dark toggle, Reservation BTN */}
          <div className="hidden sm:flex items-center gap-3">
            
            {/* Dark Mode */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full cursor-pointer transition-colors ${
                scrolled
                  ? darkMode ? 'hover:bg-gold-500/10 text-gold-400' : 'hover:bg-coffee-100 text-coffee-700'
                  : 'hover:bg-white/10 text-white'
              }`}
              aria-label="Toggle Theme"
              id="theme-toggle"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language Switcher */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`p-2 py-1.5 px-3 rounded-full cursor-pointer flex items-center gap-1.5 transition-colors text-xs font-semibold ${
                  scrolled
                    ? darkMode ? 'hover:bg-gold-500/10 text-gold-400 border border-gold-900/30' : 'hover:bg-coffee-100 text-coffee-700 border border-coffee-200/50'
                    : 'hover:bg-white/10 text-white border border-white/20'
                }`}
                id="lang-selector"
              >
                <Globe size={14} />
                <span className="uppercase">{currentLang}</span>
              </button>

              {langDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangDropdownOpen(false)}></div>
                  <div className={`absolute top-full mt-2 w-44 rounded-xl shadow-2xl p-1.5 border z-20 transition-all duration-300 ${
                    currentLang === 'ar' ? 'left-0' : 'right-0'
                  } ${
                    darkMode 
                      ? 'bg-luxury-charcoal border-gold-900/40 text-gray-200' 
                      : 'bg-white border-coffee-100 text-coffee-700'
                  }`}>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLang(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center justify-between px-3 py-2 rounded-lg text-xs font-medium cursor-pointer transition-colors ${
                          currentLang === lang.code
                            ? 'bg-gold-500 text-white'
                            : darkMode ? 'hover:bg-gold-500/10 hover:text-gold-400' : 'hover:bg-coffee-100 hover:text-coffee-600'
                        }`}
                      >
                        <span className="flex items-center gap-2">
                          <span>{lang.flag}</span>
                          <span>{lang.label}</span>
                        </span>
                        {currentLang === lang.code && <span className="w-1.5 h-1.5 rounded-full bg-white"></span>}
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Book Now Button */}
            <button
              onClick={() => handleScrollTo('reservation')}
              className="bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark text-xs font-bold px-5 py-2.5 rounded-full shadow-lg hover:shadow-gold-500/20 transition-all duration-300 hover:scale-[1.03] cursor-pointer"
              id="nav-book-btn"
            >
              {t.navReservation}
            </button>
          </div>

          {/* Mobile Right Controls Layout */}
          <div className="flex lg:hidden items-center gap-2">
            {/* Quick Dark Toggle for Mobile */}
            <button
              onClick={toggleDarkMode}
              className={`p-2 rounded-full cursor-pointer ${
                scrolled
                  ? darkMode ? 'text-gold-400' : 'text-coffee-700'
                  : 'text-white'
              }`}
              id="mobile-theme-toggle"
            >
              {darkMode ? <Sun size={18} /> : <Moon size={18} />}
            </button>

            {/* Language Selection Quick List */}
            <div className="relative">
              <button
                onClick={() => setLangDropdownOpen(!langDropdownOpen)}
                className={`p-2 rounded-full cursor-pointer flex items-center gap-1 text-xs font-semibold ${
                  scrolled
                    ? darkMode ? 'text-gold-400' : 'text-coffee-700'
                    : 'text-white'
                }`}
              >
                <Globe size={16} />
                <span className="uppercase">{currentLang}</span>
              </button>
              {langDropdownOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setLangDropdownOpen(false)}></div>
                  <div className={`absolute top-full mt-2 w-36 rounded-xl shadow-2xl p-1 border z-20 ${
                    currentLang === 'ar' ? 'left-0' : 'right-0'
                  } ${
                    darkMode ? 'bg-luxury-charcoal border-gold-900/40 text-gray-200' : 'bg-white border-coffee-100 text-coffee-700'
                  }`}>
                    {languages.map((lang) => (
                      <button
                        key={lang.code}
                        onClick={() => {
                          setLang(lang.code);
                          setLangDropdownOpen(false);
                        }}
                        className={`w-full flex items-center gap-2 px-2.5 py-1.5 rounded-lg text-xs cursor-pointer ${
                          currentLang === lang.code ? 'bg-gold-500 text-white' : 'hover:bg-gold-500/10'
                        }`}
                      >
                        <span>{lang.flag}</span>
                        <span>{lang.label.split(' ')[0]}</span>
                      </button>
                    ))}
                  </div>
                </>
              )}
            </div>

            {/* Mobile Menu Toggle */}
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className={`p-2.5 rounded-xl cursor-pointer transition-colors ${
                scrolled
                  ? darkMode ? 'bg-gold-500/10 text-gold-400' : 'bg-coffee-100 text-coffee-700'
                  : 'bg-white/10 text-white'
              }`}
              aria-label="Toggle responsive menu"
              id="mobile-drawer-toggle"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>

        </div>
      </nav>

      {/* Mobile Drawer Overlay */}
      {mobileMenuOpen && (
        <div className={`fixed inset-0 z-40 lg:hidden flex flex-col justify-between p-6 pt-24 animate-fade-in ${
          darkMode ? 'bg-luxury-dark/98 text-white' : 'bg-luxury-light/98 text-coffee-950'
        }`}>
          {/* Symmetrical line art */}
          <div className="absolute top-0 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent"></div>

          <div className="flex flex-col gap-4 mt-4 overflow-y-auto pr-2">
            {menuItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleScrollTo(item.id)}
                className={`text-left text-lg font-serif font-bold tracking-wide uppercase py-2 border-b/10 transition-colors ${
                  darkMode ? 'hover:text-gold-400 border-gray-800' : 'hover:text-coffee-600 border-coffee-100'
                } ${currentLang === 'ar' ? 'text-right' : 'text-left'}`}
              >
                {item.name}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-4 mt-auto pt-6 border-t border-gold-900/15">
            <button
              onClick={() => handleScrollTo('reservation')}
              className="bg-gradient-to-r from-gold-600 to-gold-400 text-luxury-dark text-sm font-bold w-full py-3.5 rounded-xl text-center shadow-lg active:scale-95 transition-transform cursor-pointer"
            >
              {t.navReservation}
            </button>
            <div className="text-center text-xs text-gold-500 tracking-widest font-serif">
              TAIBA HUT • BENSLIMANE
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
