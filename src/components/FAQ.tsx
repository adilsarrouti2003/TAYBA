import React, { useState, useMemo } from 'react';
import { HelpCircle, ChevronDown, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, FAQ_ITEMS } from '../data';

interface FAQProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function FAQ({ currentLang, darkMode }: FAQProps) {
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [expandedFAQ, setExpandedFAQ] = useState<string | null>(null);

  const t = TRANSLATIONS[currentLang];

  const categories = [
    { id: 'all', label: t.galleryAll },
    { id: 'booking', label: currentLang === 'ar' ? 'الحجوزات' : currentLang === 'fr' ? 'Réservations' : currentLang === 'es' ? 'Reservas' : 'Booking' },
    { id: 'hours', label: currentLang === 'ar' ? 'أوقات العمل' : currentLang === 'fr' ? 'Horaires' : currentLang === 'es' ? 'Horarios' : 'Hours' },
    { id: 'delivery', label: currentLang === 'ar' ? 'التوصيل' : currentLang === 'fr' ? 'Livraison' : currentLang === 'es' ? 'Envío' : 'Delivery' },
    { id: 'menu', label: currentLang === 'ar' ? 'قائمة المأكولات' : currentLang === 'fr' ? 'Menu' : currentLang === 'es' ? 'Menú' : 'Menu' },
  ];

  const filteredFAQs = useMemo(() => {
    return FAQ_ITEMS.filter((item) => activeCategory === 'all' || item.category === activeCategory);
  }, [activeCategory]);

  const toggleFAQ = (id: string) => {
    setExpandedFAQ(expandedFAQ === id ? null : id);
  };

  return (
    <section 
      id="faq" 
      className={`py-20 md:py-28 transition-colors duration-300 relative ${
        darkMode ? 'bg-luxury-charcoal text-white' : 'bg-white text-coffee-800'
      }`}
    >
      <div className="max-w-4xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.navFAQ}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.faqSub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Categories Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => { setActiveCategory(cat.id); setExpandedFAQ(null); }}
              className={`px-4.5 py-1.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all ${
                activeCategory === cat.id
                  ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-luxury-dark shadow-md'
                  : darkMode 
                    ? 'bg-luxury-dark border border-gold-900/40 text-gray-300 hover:border-gold-500/30 hover:text-gold-400' 
                    : 'bg-luxury-light border border-coffee-200/50 text-coffee-600 hover:border-coffee-400 hover:text-coffee-950'
              }`}
            >
              {cat.label}
            </button>
          ))}
        </div>

        {/* Symmetrical FAQ accordions list */}
        <div className="flex flex-col gap-4">
          {filteredFAQs.map((faq) => {
            const isExpanded = expandedFAQ === faq.id;
            return (
              <div
                key={faq.id}
                className={`rounded-2xl border transition-all duration-300 cursor-pointer overflow-hidden ${
                  isExpanded
                    ? darkMode ? 'bg-luxury-dark border-gold-500/30 shadow-lg' : 'bg-gold-50/20 border-gold-400 shadow-md'
                    : darkMode ? 'bg-luxury-charcoal border-gold-900/10 hover:border-gold-500/20' : 'bg-luxury-light border-coffee-200/20 hover:border-coffee-300/60'
                }`}
                onClick={() => toggleFAQ(faq.id)}
                id={`faq-item-${faq.id}`}
              >
                {/* Trigger Question Row */}
                <div className="flex items-center justify-between p-5 md:p-6 gap-4 select-none">
                  <div className="flex items-center gap-3.5">
                    <HelpCircle size={18} className="text-gold-400 shrink-0" />
                    <h3 className="font-serif text-xs sm:text-sm font-bold tracking-tight text-coffee-950 dark:text-white pr-2">
                      {faq.question[currentLang]}
                    </h3>
                  </div>
                  <div className={`w-8 h-8 rounded-full flex items-center justify-center transition-all ${
                    isExpanded 
                      ? 'bg-gold-500 text-luxury-dark rotate-180' 
                      : darkMode ? 'bg-luxury-dark text-gold-400' : 'bg-white text-coffee-600'
                  }`}>
                    <ChevronDown size={14} />
                  </div>
                </div>

                {/* Answers collapsible panel */}
                <div className={`transition-all duration-300 ease-in-out ${
                  isExpanded ? 'max-h-52 opacity-100 border-t border-gold-900/10' : 'max-h-0 opacity-0'
                }`}>
                  <p className={`p-5 md:p-6 text-xs sm:text-sm font-light leading-relaxed ${
                    darkMode ? 'text-gray-300' : 'text-coffee-600'
                  }`}>
                    {faq.answer[currentLang]}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
