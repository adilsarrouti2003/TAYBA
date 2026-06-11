import React, { useState, useMemo } from 'react';
import { ChevronLeft, ChevronRight, Star, Flame, Map, Clock } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, MENU_ITEMS } from '../data';

interface SpecialDishesProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function SpecialDishes({ currentLang, darkMode }: SpecialDishesProps) {
  const [activeSlide, setActiveSlide] = useState(0);

  const t = TRANSLATIONS[currentLang];

  // Retrieve chef specials from core list
  const specialDishes = useMemo(() => {
    return MENU_ITEMS.filter(item => item.isSpecial);
  }, []);

  const handleNext = () => {
    setActiveSlide((prev) => (prev + 1) % specialDishes.length);
  };

  const handlePrev = () => {
    setActiveSlide((prev) => (prev - 1 + specialDishes.length) % specialDishes.length);
  };

  const currentDish = specialDishes[activeSlide];

  return (
    <section 
      id="specials" 
      className={`py-20 md:py-28 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-luxury-dark text-white' : 'bg-luxury-light text-coffee-800'
      }`}
    >
      {/* Background Decorative Rings */}
      <div className="absolute top-1/2 left-0 -translate-y-1/2 w-96 h-96 border border-gold-500/5 rounded-full pointer-events-none -ml-44 select-none"></div>
      <div className="absolute top-1/2 right-0 -translate-y-1/2 w-[350px] h-[350px] border border-gold-500/5 rounded-full pointer-events-none -mr-44 select-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading with Next/Prev navigation buttons */}
        <div className="flex flex-col sm:flex-row justify-between items-center gap-6 mb-16">
          <div className="text-center sm:text-left rtl:sm:text-right">
            <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
              {t.specialsTitle}
            </span>
            <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight uppercase leading-snug">
              {t.specialsSub}
            </h2>
            <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mt-4 sm:mx-0 mx-auto"></div>
          </div>

          {/* Slider Controllers */}
          <div className="flex items-center gap-3">
            <button
              onClick={handlePrev}
              className={`w-12 h-12 rounded-full flex items-center justify-center border cursor-pointer hover:border-gold-400 hover:text-gold-400 active:scale-95 transition-all ${
                darkMode ? 'border-gold-500/10 text-gold-300 bg-luxury-charcoal/80' : 'border-coffee-200 text-coffee-600 bg-white'
              }`}
              aria-label="Previous signature dish"
              id="specials-prev-btn"
            >
              <ChevronLeft size={20} className={currentLang === 'ar' ? 'rotate-180' : ''} />
            </button>
            <span className="font-serif text-xs font-semibold tracking-wider text-gold-500 font-mono">
              {String(activeSlide + 1).padStart(2, '0')} / {String(specialDishes.length).padStart(2, '0')}
            </span>
            <button
              onClick={handleNext}
              className={`w-12 h-12 rounded-full flex items-center justify-center border cursor-pointer hover:border-gold-400 hover:text-gold-400 active:scale-95 transition-all ${
                darkMode ? 'border-gold-500/10 text-gold-300 bg-luxury-charcoal/80' : 'border-coffee-200 text-coffee-600 bg-white'
              }`}
              aria-label="Next signature dish"
              id="specials-next-btn"
            >
              <ChevronRight size={20} className={currentLang === 'ar' ? 'rotate-180' : ''} />
            </button>
          </div>
        </div>

        {/* Dynamic Presentation Grid Card (Fully responsive with smooth transition) */}
        {currentDish && (
          <div 
            className={`grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden border shadow-2xl relative ${
              darkMode ? 'bg-luxury-charcoal border-gold-500/10' : 'bg-white border-coffee-100'
            }`}
            id={`special-showcase-${currentDish.id}`}
          >
            {/* Embedded Shimmer Frame */}
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-gold-600 via-gold-300 to-gold-500"></div>

            {/* Left Content Column */}
            <div className="lg:col-span-5 p-6 sm:p-10 md:p-12 flex flex-col justify-between order-2 lg:order-1">
              
              <div>
                {/* Accent Tag */}
                <div className="flex items-center gap-1.5 mb-5 select-none">
                  <span className="w-1.5 h-1.5 rounded-full bg-gold-500"></span>
                  <span className="text-[10px] tracking-widest font-bold text-gold-500 uppercase font-mono">
                    {t.specialsTitle} • {currentDish.category}
                  </span>
                </div>

                {/* Symmetrical Title & Rating */}
                <h3 className="font-serif text-xl sm:text-2.5xl font-black mb-4 leading-tight">
                  {currentDish.name[currentLang]}
                </h3>

                <div className="flex items-center gap-1.5 mb-6">
                  <div className="flex gap-0.5">
                    {[...Array(5)].map((_, i) => (
                      <Star 
                        key={i} 
                        size={13} 
                        className={i < Math.floor(currentDish.rating) ? 'text-gold-400 fill-gold-400' : 'text-gray-400'} 
                      />
                    ))}
                  </div>
                  <span className="text-xs font-mono font-bold text-gold-500">({currentDish.rating})</span>
                </div>

                {/* Main Culinary Description */}
                <p className={`text-sm leading-relaxed font-light mb-8 ${
                  darkMode ? 'text-gray-300' : 'text-coffee-600'
                }`}>
                  {currentDish.description[currentLang]}
                </p>

                {/* Local Environment Accent Badges */}
                <div className="grid grid-cols-2 gap-4 mb-8">
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
                      <Map size={14} className="text-gold-400" />
                    </div>
                    <span className="text-xs font-semibold text-coffee-950 dark:text-gray-200">
                      Benslimane Farms
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="w-8 h-8 rounded-lg bg-gold-500/10 flex items-center justify-center">
                      <Clock size={14} className="text-gold-400" />
                    </div>
                    <span className="text-xs font-semibold text-coffee-950 dark:text-gray-200">
                      Slow Culinary Prep
                    </span>
                  </div>
                </div>

              </div>

              {/* Pricing, Call to Booking CTA Row */}
              <div className="pt-6 border-t border-gold-900/10 flex flex-col sm:flex-row items-stretch sm:items-center justify-between gap-4">
                <div className="flex flex-col">
                  <span className="text-[10px] uppercase tracking-wider text-gray-500 font-medium">PRICE RANGE</span>
                  <div className="flex items-baseline gap-1 font-serif text-2xl font-black text-gold-500">
                    <span>{currentDish.price}</span>
                    <span className="text-xs font-semibold tracking-wide ml-1">{t.menuPriceMAD}</span>
                  </div>
                </div>

                <button
                  onClick={() => {
                    const rEl = document.getElementById('reservation');
                    if (rEl) rEl.scrollIntoView({ behavior: 'smooth' });
                  }}
                  className="px-6 py-3.5 rounded-full bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark text-xs font-bold shadow-lg hover:shadow-gold-500/10 active:scale-95 transition-all text-center cursor-pointer"
                  id={`specials-order-btn-${currentDish.id}`}
                >
                  {t.heroBtnBook}
                </button>
              </div>

            </div>

            {/* Right Picture Column with Zoom effects */}
            <div className="lg:col-span-7 h-72 sm:h-96 lg:h-auto overflow-hidden relative order-1 lg:order-2">
              <div className="absolute inset-0 bg-gradient-to-r from-luxury-dark/40 via-transparent to-transparent z-10 hidden lg:block"></div>
              <img 
                src={currentDish.image} 
                alt={currentDish.name[currentLang]} 
                className="w-full h-full object-cover select-none scale-[1.01] hover:scale-105 transition-transform duration-700 ease-out"
                referrerPolicy="no-referrer"
              />
              <div className="absolute bottom-4 left-4 z-15 bg-luxury-dark/80 backdrop-blur-md border border-gold-500/20 rounded-full px-4 py-1.5 text-[10px] font-bold text-gold-400 tracking-wider uppercase flex items-center gap-1.5">
                <Flame size={12} className="text-gold-400 animate-pulse" />
                <span>CHEF RECOMMENDATION</span>
              </div>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
