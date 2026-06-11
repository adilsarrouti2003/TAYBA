import React, { useState } from 'react';
import { Globe, MapPin, Phone, Mail, Send, ChevronUp, Clock, Check } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  currentLang: Language;
  setLang: (lang: Language) => void;
  darkMode: boolean;
}

export default function Footer({ currentLang, setLang, darkMode }: FooterProps) {
  const [newsEmail, setNewsEmail] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const t = TRANSLATIONS[currentLang];

  const languages = [
    { code: 'ar' as Language, label: 'العربية' },
    { code: 'en' as Language, label: 'English' },
    { code: 'fr' as Language, label: 'Français' },
    { code: 'es' as Language, label: 'Español' },
  ];

  const handleScrollTo = (id: string) => {
    const element = document.getElementById(id);
    if (element) {
      const offset = 80;
      const elementPosition = element.getBoundingClientRect().top;
      const offsetPosition = elementPosition + window.pageYOffset - offset;
      
      window.scrollTo({
        top: offsetPosition,
        behavior: 'smooth'
      });
    }
  };

  const handleNewsletter = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsEmail.trim() && newsEmail.includes('@')) {
      setSubscribed(true);
      setNewsEmail('');
    }
  };

  return (
    <footer className={`pt-20 pb-8 transition-colors duration-300 relative border-t ${
      darkMode 
        ? 'bg-luxury-dark text-white border-gold-900/10' 
        : 'bg-coffee-950 text-white border-transparent'
    }`}>
      {/* Scroll to Top Arrow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 select-none">
        <button
          onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
          className="w-10 h-10 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark flex items-center justify-center shadow-2xl hover:scale-105 transition-all cursor-pointer border border-gold-300/20"
          aria-label="Scroll to top"
          id="scroll-top-btn"
        >
          <ChevronUp size={16} />
        </button>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Core Quick Links Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-12 mb-16 items-start">
          
          {/* Col 1: Brand Info Card */}
          <div className="lg:col-span-4 flex flex-col gap-5">
            <button 
              onClick={() => handleScrollTo('home')} 
              className="flex items-center gap-2 text-left self-start cursor-pointer"
            >
              <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-gold-600 to-gold-400 p-[1.5px] flex items-center justify-center shadow-lg">
                <div className="w-full h-full bg-luxury-dark rounded-[7px] flex items-center justify-center font-serif text-lg font-bold text-gold-400">
                  T
                </div>
              </div>
              <div className="flex flex-col">
                <span className="font-serif text-base font-bold tracking-tight uppercase leading-none text-white">
                  Taiba Hut
                </span>
                <span className="text-[9px] uppercase tracking-widest text-gold-400 font-semibold leading-none mt-1">
                  Restaurant & Café
                </span>
              </div>
            </button>

            <p className="text-xs text-gray-400 font-light leading-relaxed max-w-sm">
              {t.footerDesc}
            </p>

            <div className="flex flex-col gap-2.5 text-xs text-gray-400 mt-2 font-light">
              <span className="flex items-center gap-2">
                <Clock size={12} className="text-gold-400 shrink-0" />
                <span>{t.navHours.split(' ')[0]} 07:00 - 23:30</span>
              </span>
              <span className="flex items-center gap-2">
                <MapPin size={12} className="text-gold-400 shrink-0" />
                <span>{t.locationAddressVal.split('،')[1] || 'Benslimane, Marruecos'}</span>
              </span>
            </div>
          </div>

          {/* Col 2: Navigation map shortcuts */}
          <div className="lg:col-span-3">
            <h4 className="font-serif text-xs font-bold tracking-widest uppercase text-gold-500 mb-6 relative">
              {t.footerQuickLinks}
            </h4>
            <div className="grid grid-cols-2 gap-x-4 gap-y-2.5 text-xs text-gray-400 font-light">
              <button onClick={() => handleScrollTo('home')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navHome}</button>
              <button onClick={() => handleScrollTo('about')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navAbout}</button>
              <button onClick={() => handleScrollTo('menu')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navMenu}</button>
              <button onClick={() => handleScrollTo('specials')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navSpecials}</button>
              <button onClick={() => handleScrollTo('gallery')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navGallery}</button>
              <button onClick={() => handleScrollTo('why-us')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navWhyUs}</button>
              <button onClick={() => handleScrollTo('reviews')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navReviews}</button>
              <button onClick={() => handleScrollTo('faq')} className="hover:text-gold-400 text-left transition-colors cursor-pointer py-1 uppercase">{t.navFAQ}</button>
            </div>
          </div>

          {/* Col 3: Newsletter & Secondary Language switcher */}
          <div className="lg:col-span-5 flex flex-col gap-6">
            <div>
              <h4 className="font-serif text-xs font-bold tracking-widest uppercase text-gold-500 mb-4 relative">
                {t.footerNewsletter}
              </h4>
              <p className="text-[11px] text-gray-400 font-light leading-relaxed mb-4 max-w-sm">
                Inscrivez-vous pour recevoir nos promotions haut de gamme et invitations aux galas culinaires de Benslimane.
              </p>

              {subscribed ? (
                <div className="p-3.5 rounded-xl border border-gold-500/20 bg-gold-500/5 text-gold-400 text-xs font-semibold flex items-center gap-2 animate-fade-in select-none">
                  <Check size={14} />
                  <span>Subscribed Successfully to VIP news!</span>
                </div>
              ) : (
                <form onSubmit={handleNewsletter} className="flex relative w-full max-w-sm">
                  <input
                    type="email"
                    required
                    value={newsEmail}
                    onChange={(e) => setNewsEmail(e.target.value)}
                    placeholder={t.footerNewsletterPlh}
                    className="w-full bg-white/5 border border-white/10 rounded-full py-3.5 pl-4 pr-16 text-xs text-white placeholder-gray-500 focus:outline-none focus:border-gold-500 font-sans transition-all"
                  />
                  <button
                    type="submit"
                    className="absolute right-1 top-1 bottom-1 px-4 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark text-[10px] font-extrabold uppercase tracking-widest cursor-pointer shadow-md"
                    id="newsletter-form-btn"
                  >
                    {t.footerNewsletterBtn}
                  </button>
                </form>
              )}
            </div>

            {/* Language switcher inside footer */}
            <div>
              <span className="text-[10px] uppercase font-bold text-gray-500 tracking-wider block mb-3 font-mono">
                SELECT REGIONAL LANGUAGE
              </span>
              <div className="flex flex-wrap gap-2.5">
                {languages.map((lang) => (
                  <button
                    key={lang.code}
                    onClick={() => { setLang(lang.code); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
                    className={`text-xs hover:text-gold-400 cursor-pointer transition-colors py-1 px-2.5 rounded-md border text-[11px] ${
                      currentLang === lang.code
                        ? 'text-gold-400 border-gold-500/30 bg-gold-500/5 font-semibold'
                        : 'text-gray-400 border-transparent hover:border-white/10'
                    }`}
                  >
                    {lang.label}
                  </button>
                ))}
              </div>
            </div>

          </div>

        </div>

        {/* Bottom Symmetrical Credits Row */}
        <div className="pt-8 border-t border-white/5 flex flex-col sm:flex-row justify-between items-center gap-4 text-center sm:text-left text-[11px] text-gray-500 font-mono tracking-wider">
          <p className="leading-relaxed">
            {t.footerRights}
          </p>
          <p className="max-w-xs leading-relaxed">
            Benslimane Province • Morocco • 2026
          </p>
        </div>

      </div>
    </footer>
  );
}
