import React, { useState, useMemo, useRef } from 'react';
import { Search, Star, MessageSquare, Flame } from 'lucide-react';
import { Language, MenuItem } from '../types';
import { TRANSLATIONS, MENU_ITEMS } from '../data';

interface MenuProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Menu({ currentLang, darkMode }: MenuProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const sliderRef = useRef<HTMLDivElement>(null);

  const t = TRANSLATIONS[currentLang];

  // List of all 15 unique categories as defined in the instructions
  const categories = useMemo(() => [
    { id: 'all', label: t.menuAll },
    { id: 'Breakfast', label: currentLang === 'ar' ? 'فطور' : currentLang === 'fr' ? 'Petit-déjeuner' : currentLang === 'es' ? 'Desayuno' : 'Breakfast' },
    { id: 'Lunch', label: currentLang === 'ar' ? 'غداء' : currentLang === 'fr' ? 'Déjeuner' : currentLang === 'es' ? 'Almuerzo' : 'Lunch' },
    { id: 'Dinner', label: currentLang === 'ar' ? 'عشاء' : currentLang === 'fr' ? 'Dîner' : currentLang === 'es' ? 'Cena' : 'Dinner' },
    { id: 'Pizza', label: currentLang === 'ar' ? 'بيتزا' : currentLang === 'fr' ? 'Pizza' : currentLang === 'es' ? 'Pizza' : 'Pizza' },
    { id: 'Tacos', label: currentLang === 'ar' ? 'تاكو' : currentLang === 'fr' ? 'Tacos' : currentLang === 'es' ? 'Tacos' : 'Tacos' },
    { id: 'Chicken', label: currentLang === 'ar' ? 'دجاج' : currentLang === 'fr' ? 'Poulet' : currentLang === 'es' ? 'Pollo' : 'Chicken' },
    { id: 'Salads', label: currentLang === 'ar' ? 'سلطات' : currentLang === 'fr' ? 'Salades' : currentLang === 'es' ? 'Ensaladas' : 'Salads' },
    { id: 'Sandwiches', label: currentLang === 'ar' ? 'سندويشات' : currentLang === 'fr' ? 'Sandwichs' : currentLang === 'es' ? 'Sándwiches' : 'Sandwiches' },
    { id: 'Meat Dishes', label: currentLang === 'ar' ? 'أطباق لحوم' : currentLang === 'fr' ? 'Plats de Viande' : currentLang === 'es' ? 'Platos de Carne' : 'Meat Dishes' },
    { id: 'Sausages', label: currentLang === 'ar' ? 'نقانق' : currentLang === 'fr' ? 'Saucisses' : currentLang === 'es' ? 'Salchichas' : 'Sausages' },
    { id: 'Pastries', label: currentLang === 'ar' ? 'مخبوزات' : currentLang === 'fr' ? 'Viennoiseries' : currentLang === 'es' ? 'Bollería' : 'Pastries' },
    { id: 'Cakes', label: currentLang === 'ar' ? 'كعك وحلويات' : currentLang === 'fr' ? 'Gâteaux' : currentLang === 'es' ? 'Tartas' : 'Cakes' },
    { id: 'Crepes', label: currentLang === 'ar' ? 'كريب' : currentLang === 'fr' ? 'Crêpes' : currentLang === 'es' ? 'Crepas' : 'Crepes' },
    { id: 'Drinks', label: currentLang === 'ar' ? 'مشروبات باردة' : currentLang === 'fr' ? 'Boissons' : currentLang === 'es' ? 'Bebidas' : 'Drinks' },
    { id: 'Coffee', label: currentLang === 'ar' ? 'قهوة' : currentLang === 'fr' ? 'Café' : currentLang === 'es' ? 'Café' : 'Coffee' },
  ], [currentLang, t]);

  // Handle slide controls for touch/scroll categories
  const scrollSlider = (direction: 'left' | 'right') => {
    if (sliderRef.current) {
      const scrollAmount = 200;
      sliderRef.current.scrollBy({
        left: direction === 'left' ? -scrollAmount : scrollAmount,
        behavior: 'smooth'
      });
    }
  };

  // Filter items matching current category + search query (case-insensitive for Latin, meaning match in Arabic too)
  const filteredItems = useMemo(() => {
    return MENU_ITEMS.filter((item) => {
      const matchesCategory = activeCategory === 'all' || item.category === activeCategory;
      
      const nameText = (item.name[currentLang] || '').toLowerCase();
      const descText = (item.description[currentLang] || '').toLowerCase();
      const searchLower = searchQuery.toLowerCase();

      // Check across ALL languages for robust search accessibility
      const matchesSearch = 
        nameText.includes(searchLower) || 
        descText.includes(searchLower) ||
        Object.values(item.name).some(n => n.toLowerCase().includes(searchLower)) ||
        Object.values(item.description).some(d => d.toLowerCase().includes(searchLower));

      return matchesCategory && matchesSearch;
    });
  }, [activeCategory, searchQuery, currentLang]);

  return (
    <section 
      id="menu" 
      className={`py-20 md:py-28 transition-colors duration-300 relative ${
        darkMode ? 'bg-luxury-charcoal text-white' : 'bg-white text-coffee-800'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.menuTitle}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.menuSub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Search and Category Filtering Section */}
        <div className="max-w-4xl mx-auto mb-12 flex flex-col gap-6">
          
          {/* Search Box */}
          <div className="relative w-full">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search size={18} className="text-gold-400" />
            </div>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder={t.menuSearchPlh}
              className={`w-full py-4 pl-12 pr-6 rounded-full text-xs font-semibold tracking-wide border outline-none focus:ring-2 focus:ring-gold-500/30 font-sans transition-all ${
                darkMode 
                  ? 'bg-luxury-dark border-gold-900/40 text-white placeholder-gray-500 focus:border-gold-500' 
                  : 'bg-luxury-light border-coffee-200/50 text-coffee-950 placeholder-coffee-400 focus:border-gold-400'
              }`}
            />
            {searchQuery && (
              <button 
                onClick={() => setSearchQuery('')}
                className="absolute inset-y-0 right-0 pr-4 flex items-center text-xs text-gray-400 hover:text-gold-500"
              >
                ✕
              </button>
            )}
          </div>

          {/* Categories Slider (UX Optimised for Mobile Swipe + Elegant Desktop Navigation) */}
          <div className="relative flex items-center group">
            <button 
              onClick={() => scrollSlider('left')}
              className={`absolute left-0 z-10 p-2 rounded-full border shadow-md cursor-pointer hidden md:block transition-all hover:scale-105 ${
                darkMode ? 'bg-luxury-dark border-gold-900/40 text-gold-400' : 'bg-white border-coffee-200/50 text-coffee-600'
              }`}
              aria-label="Scroll category left"
            >
              ‹
            </button>

            <div 
              ref={sliderRef}
              className="w-full flex gap-2.5 overflow-x-auto py-2.5 px-1 scrollbar-none snap-x snap-mandatory"
              style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
              {categories.map((cat) => (
                <button
                  key={cat.id}
                  onClick={() => setActiveCategory(cat.id)}
                  className={`px-5 py-2.5 rounded-full text-xs font-semibold tracking-wide whitespace-nowrap cursor-pointer transition-all snap-start ${
                    activeCategory === cat.id
                      ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-luxury-dark shadow-md shadow-gold-500/10 hover:scale-[1.02]'
                      : darkMode
                        ? 'bg-luxury-dark border border-gold-900/30 text-gray-300 hover:border-gold-400/40 hover:text-gold-400'
                        : 'bg-luxury-light border border-coffee-200/40 text-coffee-700 hover:border-coffee-400 hover:text-coffee-950'
                  }`}
                >
                  {cat.label}
                </button>
              ))}
            </div>

            <button 
              onClick={() => scrollSlider('right')}
              className={`absolute right-0 z-10 p-2 rounded-full border shadow-md cursor-pointer hidden md:block transition-all hover:scale-105 ${
                darkMode ? 'bg-luxury-dark border-gold-900/40 text-gold-400' : 'bg-white border-coffee-200/50 text-coffee-600'
              }`}
              aria-label="Scroll category right"
            >
              ›
            </button>
          </div>

        </div>

        {/* Product Cards Grid with stagger/fades look */}
        {filteredItems.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8 min-h-[400px]">
            {filteredItems.map((item) => (
              <div 
                key={item.id}
                className={`flex flex-col rounded-3xl overflow-hidden border cursor-pointer hover:shadow-2xl hover:-translate-y-1.5 transition-all duration-300 relative group ${
                  darkMode 
                    ? 'bg-luxury-dark border-gold-500/10' 
                    : 'bg-luxury-light/45 border-coffee-200/30'
                }`}
                id={`menu-card-${item.id}`}
              >
                {/* Special Ribbon Badge */}
                {item.isSpecial && (
                  <div className="absolute top-4 left-4 z-10 px-3 py-1 rounded-full bg-gold-500 border border-gold-300 shadow-md text-[9px] font-bold text-luxury-dark flex items-center gap-1 uppercase tracking-widest leading-none">
                    <Flame size={10} />
                    <span>CHEF'S SIGNATURE</span>
                  </div>
                )}

                {/* Card Picture */}
                <div className="w-full h-52 sm:h-56 overflow-hidden relative">
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent z-0"></div>
                  <img 
                    src={item.image} 
                    alt={item.name[currentLang]} 
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    referrerPolicy="no-referrer"
                  />
                  {/* Rating Badge Overlay */}
                  <div className="absolute bottom-4 right-4 z-10 flex items-center gap-1 px-2.5 py-1 rounded-full bg-luxury-dark/80 backdrop-blur-md text-[10px] text-white font-serif font-bold tracking-wide">
                    <Star size={11} className="text-gold-400 fill-gold-400" />
                    <span>{item.rating}</span>
                  </div>
                </div>

                {/* Card Content Body */}
                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    {/* Category Label */}
                    <span className="text-[10px] uppercase font-bold text-gold-500 tracking-widest block mb-2 font-mono">
                      {item.category}
                    </span>

                    {/* Symmetrical Title and Price */}
                    <div className="flex justify-between items-start gap-4 mb-2.5">
                      <h3 className="font-serif text-base sm:text-md font-bold text-coffee-950 dark:text-white leading-tight">
                        {item.name[currentLang]}
                      </h3>
                      <div className="flex items-baseline gap-0.5 font-serif font-extrabold text-gold-500 text-base sm:text-md shrink-0">
                        <span>{item.price}</span>
                        <span className="text-[11px] font-medium ml-0.5 tracking-wider">{t.menuPriceMAD}</span>
                      </div>
                    </div>

                    {/* Description text */}
                    <p className={`text-xs font-light leading-relaxed line-clamp-3 mb-4 ${
                      darkMode ? 'text-gray-300' : 'text-coffee-600'
                    }`}>
                      {item.description[currentLang]}
                    </p>
                  </div>

                  {/* Symmetrical Reservation Quick Trigger Button */}
                  <div className="pt-4 border-t border-gold-900/10 border-dashed flex items-center justify-between">
                    <span className="text-[10px] text-gold-500 font-bold uppercase tracking-widest flex items-center gap-1.5 font-serif">
                      <MessageSquare size={11} />
                      <span>{t.navHours.split(' ')[0]} 07:00 - 23:30</span>
                    </span>
                    <button 
                      onClick={(e) => {
                        e.stopPropagation();
                        const reserveEl = document.getElementById('reservation');
                        if (reserveEl) reserveEl.scrollIntoView({ behavior: 'smooth' });
                      }}
                      className={`text-[10px] uppercase font-bold tracking-widest py-1.5 px-3.5 rounded-full border cursor-pointer hover:bg-gold-500 hover:text-luxury-dark focus:ring-1 focus:ring-gold-500/30 transition-all ${
                        darkMode 
                          ? 'border-gold-500/20 text-gold-400 bg-gold-500/5' 
                          : 'border-coffee-300/40 text-coffee-800 bg-coffee-100/10'
                      }`}
                    >
                      {t.heroBtnBook.split(' ')[0]}
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          /* Empty / No Products found fallback */
          <div className="text-center py-20">
            <p className={`text-sm mb-4 ${darkMode ? 'text-gray-400' : 'text-coffee-500'}`}>
              Aucun plat ne correspond à vos critères de recherche.
            </p>
            <button 
              onClick={() => { setSearchQuery(''); setActiveCategory('all'); }}
              className="text-xs uppercase font-serif font-bold text-gold-400 hover:text-white transition-colors underline tracking-widest"
            >
              Réinitialiser la recherche
            </button>
          </div>
        )}

      </div>
    </section>
  );
}
