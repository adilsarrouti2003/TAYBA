import React from 'react';
import { ArrowDown, Flame, Utensils, CalendarDays, Mail } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface HeroProps {
  currentLang: Language;
}

export default function Hero({ currentLang }: HeroProps) {
  const t = TRANSLATIONS[currentLang];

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

  return (
    <section 
      id="home" 
      className="relative min-h-screen flex items-center justify-center overflow-hidden bg-luxury-dark pt-16"
    >
      {/* Background Cinematic Visual with Dark Overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-luxury-dark via-luxury-dark/60 to-luxury-dark/80 z-10"></div>
        <img 
          src="https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?q=80&w=1600&auto=format&fit=crop" 
          alt="Taiba Hut Luxury Ambience" 
          className="w-full h-full object-cover scale-[1.05] filter brightness-75 select-none"
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Decorative Traditional Geometric Element */}
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-96 h-96 border border-gold-500/10 rounded-full rotate-45 select-none pointer-events-none hidden md:block"></div>
      <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[420px] h-[420px] border border-dashed border-gold-400/5 rounded-full rotate-12 select-none pointer-events-none hidden md:block"></div>

      {/* Hero Core Content */}
      <div className="relative z-20 max-w-5xl mx-auto px-4 sm:px-6 text-center text-white mt-12 md:mt-20">
        
        {/* Subtitle Accent */}
        <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-gold-500/10 border border-gold-500/20 text-gold-300 text-xs uppercase font-semibold mb-6 tracking-widest animate-bounce">
          <Flame size={12} className="text-gold-400" />
          <span>{t.heroSub}</span>
        </div>

        {/* Master Headline */}
        <h1 className="font-serif text-3xl sm:text-4xl md:text-6xl font-extrabold tracking-tight leading-[1.15] mb-5 uppercase">
          <span className="block">{t.heroTitle.split(' في ')[0]}</span>
          <span className="block mt-2 bg-gradient-to-r from-gold-300 via-gold-100 to-gold-400 bg-clip-text text-transparent">
            {t.heroTitle.split(' في ')[1] ? `في ${t.heroTitle.split(' في ')[1]}` : t.heroTitle}
          </span>
        </h1>

        {/* Supporting Description */}
        <p className="max-w-2xl mx-auto text-sm sm:text-base md:text-lg text-gray-300 leading-relaxed font-light mb-10 max-w-3xl">
          {t.heroDesc}
        </p>

        {/* Call to Actions (UX Optimized) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <button
            onClick={() => handleScrollTo('menu')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark text-sm font-bold shadow-xl hover:shadow-gold-500/20 transition-all hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            id="hero-menu-btn"
          >
            <Utensils size={16} />
            <span>{t.heroBtnMenu}</span>
          </button>

          <button
            onClick={() => handleScrollTo('reservation')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent hover:bg-white/5 border border-white/20 hover:border-white/40 text-white text-sm font-bold transition-all hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            id="hero-reserve-btn"
          >
            <CalendarDays size={16} className="text-gold-400" />
            <span>{t.heroBtnBook}</span>
          </button>

          <button
            onClick={() => handleScrollTo('contact')}
            className="w-full sm:w-auto px-8 py-4 rounded-full bg-transparent hover:bg-white/5 border border-dashed border-gold-500/30 hover:border-gold-500/60 text-gold-300 text-sm font-bold transition-all hover:scale-[1.03] active:scale-95 flex items-center justify-center gap-2 cursor-pointer"
            id="hero-contact-btn"
          >
            <Mail size={16} className="text-gold-400" />
            <span>{t.heroBtnContact}</span>
          </button>
        </div>

      </div>

      {/* Scrolling Indicator with Parallax Arrow */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 text-center animate-pulse">
        <button 
          onClick={() => handleScrollTo('about')}
          className="flex flex-col items-center gap-2 group cursor-pointer"
          aria-label="Scroll Down"
          id="hero-scroll-trigger"
        >
          <span className="text-[10px] uppercase tracking-widest text-gold-400 font-serif font-semibold group-hover:text-white transition-colors duration-200">
            {t.scrollDown}
          </span>
          <div className="w-8 h-8 rounded-full border border-gold-500/30 flex items-center justify-center hover:border-gold-400 transition-colors">
            <ArrowDown size={14} className="text-gold-400 group-hover:translate-y-1 transition-transform duration-300" />
          </div>
        </button>
      </div>

      {/* Symmetrical vertical side borders */}
      <div className="hidden lg:block absolute left-4 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold-500/10 to-transparent"></div>
      <div className="hidden lg:block absolute right-4 top-1/4 bottom-1/4 w-[1px] bg-gradient-to-b from-transparent via-gold-500/10 to-transparent"></div>
    </section>
  );
}
