import React from 'react';
import { Award, ShieldCheck, Heart, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface AboutProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function About({ currentLang, darkMode }: AboutProps) {
  const t = TRANSLATIONS[currentLang];

  const stats = [
    { label: t.statExperience, value: '8+', icon: <Award size={20} className="text-gold-400" /> },
    { label: t.statDishes, value: '45+', icon: <Sparkles size={20} className="text-gold-400" /> },
    { label: t.statStaff, value: '18+', icon: <Heart size={20} className="text-gold-400" /> },
    { label: t.statHappyCustomers, value: '9K+', icon: <ShieldCheck size={20} className="text-gold-400" /> }
  ];

  return (
    <section 
      id="about" 
      className={`py-20 md:py-28 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-luxury-dark text-white' : 'bg-luxury-light text-coffee-800'
      }`}
    >
      {/* Decorative Blur Spheres */}
      <div className="absolute top-1/3 left-0 w-72 h-72 bg-gold-500/5 rounded-full filter blur-[100px] pointer-events-none"></div>
      <div className="absolute bottom-1/3 right-0 w-80 h-80 bg-coffee-500/5 rounded-full filter blur-[120px] pointer-events-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16 md:mb-20">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.aboutTitle}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.aboutSub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Story Intro & Grid Details */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          
          {/* Left Column: Visual Grid Collage */}
          <div className="lg:col-span-6 grid grid-cols-12 gap-3 md:gap-4 relative">
            {/* Background geometric pattern */}
            <div className="absolute -inset-4 border border-gold-500/10 rounded-3xl pointer-events-none select-none z-0"></div>

            <div className="col-span-7 row-span-2 overflow-hidden rounded-2xl shadow-xl z-10 group cursor-pointer h-72 sm:h-96">
              <img 
                src="https://images.unsplash.com/photo-1556910103-1c02745aae4d?q=80&w=400&auto=format&fit=crop" 
                alt="Executive kitchen preparation" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="col-span-5 overflow-hidden rounded-2xl shadow-lg z-10 group cursor-pointer h-36 sm:h-44">
              <img 
                src="https://images.unsplash.com/photo-1509440159596-0249088772ff?q=80&w=400&auto=format&fit=crop" 
                alt="Bread bakery" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>

            <div className="col-span-5 overflow-hidden rounded-2xl shadow-lg z-10 group cursor-pointer h-40 sm:h-52">
              <img 
                src="https://images.unsplash.com/photo-1587049352846-4a222e784d38?q=80&w=400&auto=format&fit=crop" 
                alt="Benslimane mountain honey harvest" 
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500 ease-out"
                referrerPolicy="no-referrer"
              />
            </div>
            
            {/* Embedded Logo Plate */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-luxury-dark border border-gold-500/30 p-4 rounded-2xl shadow-2xl z-20 flex flex-col items-center justify-center text-center w-28 h-28 hidden sm:flex">
              <span className="font-serif text-gold-400 text-3xl font-extrabold leading-none">TH</span>
              <span className="text-[7.5px] uppercase tracking-widest text-white font-mono mt-1 font-semibold">EST. 2018</span>
            </div>
          </div>

          {/* Right Column: Culinary Details */}
          <div className="lg:col-span-6 flex flex-col justify-center">
            
            <h3 className="font-serif text-xl sm:text-2xl font-bold tracking-tight mb-5 text-gold-400">
              {t.aboutStoryTitle}
            </h3>

            <p className={`text-sm sm:text-base leading-relaxed font-light mb-8 ${
              darkMode ? 'text-gray-300' : 'text-coffee-700'
            }`}>
              {t.aboutStory}
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 mb-8">
              {/* Mission box */}
              <div id="about-mission" className={`p-5 rounded-2xl border border-gold-900/10 ${
                darkMode ? 'bg-luxury-charcoal/60 hover:bg-luxury-charcoal/80' : 'bg-white hover:bg-gold-50/20'
              } transition-all`}>
                <span className="text-xs uppercase font-serif font-bold text-gold-400 mb-2 block">{t.aboutMissionTitle}</span>
                <p className={`text-xs leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-coffee-600'
                }`}>{t.aboutMission}</p>
              </div>

              {/* Values box */}
              <div id="about-values" className={`p-5 rounded-2xl border border-gold-900/10 ${
                darkMode ? 'bg-luxury-charcoal/60 hover:bg-luxury-charcoal/80' : 'bg-white hover:bg-gold-50/20'
              } transition-all`}>
                <span className="text-xs uppercase font-serif font-bold text-gold-400 mb-2 block">{t.aboutValuesTitle}</span>
                <p className={`text-xs leading-relaxed ${
                  darkMode ? 'text-gray-300' : 'text-coffee-600'
                }`}>{t.aboutValues}</p>
              </div>
            </div>

            {/* Symmetrical Stats counters */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 pt-4 border-t border-gold-500/10">
              {stats.map((stat, idx) => (
                <div 
                  key={idx} 
                  className="flex flex-col items-center text-center p-3 relative group"
                  id={`stat-card-${idx}`}
                >
                  <div className="w-9 h-9 rounded-full bg-gold-500/10 flex items-center justify-center mb-2.5 group-hover:scale-110 transition-transform">
                    {stat.icon}
                  </div>
                  <span className="font-serif text-lg sm:text-fx-22 font-extrabold text-gold-400">
                    {stat.value}
                  </span>
                  <span className={`text-[10px] mt-1 font-medium tracking-wide leading-snug max-w-[90px] ${
                    darkMode ? 'text-gray-400' : 'text-coffee-500'
                  }`}>
                    {stat.label}
                  </span>
                </div>
              ))}
            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
