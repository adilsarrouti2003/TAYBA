import React from 'react';
import { Smile, Award, Sunset, Flower, Sun, ShoppingBag, Truck, Utensils, Users } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface WhyChooseUsProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function WhyChooseUs({ currentLang, darkMode }: WhyChooseUsProps) {
  const t = TRANSLATIONS[currentLang];

  const features = [
    {
      title: t.whyStaffTitle,
      desc: t.whyStaffDesc,
      icon: <Smile size={24} className="text-gold-400" />
    },
    {
      title: t.whyServiceTitle,
      desc: t.whyServiceDesc,
      icon: <Award size={24} className="text-gold-400" />
    },
    {
      title: t.whyAtmosphereTitle,
      desc: t.whyAtmosphereDesc,
      icon: <Sunset size={24} className="text-gold-400" />
    },
    {
      title: t.whyInteriorTitle,
      desc: t.whyInteriorDesc,
      icon: <Flower size={24} className="text-gold-400" />
    },
    {
      title: t.whyTerraceTitle,
      desc: t.whyTerraceDesc,
      icon: <Sun size={24} className="text-gold-400" />
    },
    {
      title: t.whyTakeawayTitle,
      desc: t.whyTakeawayDesc,
      icon: <ShoppingBag size={24} className="text-gold-400" />
    },
    {
      title: t.whyDeliveryTitle,
      desc: t.whyDeliveryDesc,
      icon: <Truck size={24} className="text-gold-400" />
    },
    {
      title: t.whyBrunchTitle,
      desc: t.whyBrunchDesc,
      icon: <Utensils size={24} className="text-gold-400" />
    },
    {
      title: t.whyFamilyTitle,
      desc: t.whyFamilyDesc,
      icon: <Users size={24} className="text-gold-400" />
    }
  ];

  return (
    <section 
      id="why-us" 
      className={`py-20 md:py-28 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-luxury-dark text-white' : 'bg-luxury-light text-coffee-800'
      }`}
    >
      {/* Background Decorative Gradient Radial */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-gold-500/5 rounded-full filter blur-[100px] pointer-events-none select-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.whyTitle}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.whySub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Bento Grid layout */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {features.map((feat, idx) => (
            <div
              key={idx}
              className={`p-6 md:p-8 rounded-3xl border group transition-all duration-300 hover:shadow-xl hover:border-gold-500/30 hover:-translate-y-1 relative cursor-pointer overflow-hidden ${
                darkMode 
                  ? 'bg-luxury-charcoal/60 border-gold-900/10' 
                  : 'bg-white border-coffee-200/20'
              }`}
              id={`why-card-${idx}`}
            >
              {/* Corner decorative light element */}
              <div className="absolute -top-12 -right-12 w-24 h-24 bg-gold-500/5 group-hover:bg-gold-500/10 rounded-full blur-xl transition-all"></div>

              {/* Header Box */}
              <div className="flex items-center gap-4 mb-4">
                <div className="w-12 h-12 rounded-2xl bg-gold-500/10 border border-gold-500/20 flex items-center justify-center shrink-0 group-hover:scale-110 group-hover:bg-gold-500/20 transition-all duration-300">
                  {feat.icon}
                </div>
                <h3 className="font-serif text-md sm:text-lg font-bold tracking-tight text-coffee-950 dark:text-white group-hover:text-gold-500 transition-colors">
                  {feat.title}
                </h3>
              </div>

              {/* Description Body */}
              <p className={`text-xs sm:text-sm font-light leading-relaxed ${
                darkMode ? 'text-gray-300' : 'text-coffee-600'
              }`}>
                {feat.desc}
              </p>

              {/* Symmetrical golden bottom border on hover */}
              <div className="absolute bottom-0 left-6 right-6 h-[2px] bg-gradient-to-r from-transparent via-gold-500/60 to-transparent scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
