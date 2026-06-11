import React, { useState, useEffect } from 'react';
import { Star, Quote, ChevronLeft, ChevronRight } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, REVIEWS } from '../data';

interface ReviewsProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Reviews({ currentLang, darkMode }: ReviewsProps) {
  const [activeIdx, setActiveIdx] = useState(0);

  const t = TRANSLATIONS[currentLang];

  const handleNext = () => {
    setActiveIdx((prev) => (prev + 1) % REVIEWS.length);
  };

  const handlePrev = () => {
    setActiveIdx((prev) => (prev - 1 + REVIEWS.length) % REVIEWS.length);
  };

  const currentReview = REVIEWS[activeIdx];

  return (
    <section 
      id="reviews" 
      className={`py-20 md:py-28 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-luxury-charcoal text-white' : 'bg-white text-coffee-800'
      }`}
    >
      {/* Quote Art Decorative Background */}
      <div className="absolute top-12 left-12 opacity-[0.03] select-none pointer-events-none hidden lg:block">
        <Quote size={240} className="text-gold-500" />
      </div>

      <div className="max-w-5xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.reviewsTitle}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.reviewsSub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Carousel Testimonial Panel */}
        {currentReview && (
          <div className="relative text-center max-w-3xl mx-auto min-h-[300px] flex flex-col justify-between">
            
            {/* Quote Icon Accent */}
            <div className="flex justify-center mb-6">
              <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-500">
                <Quote size={22} className="fill-transparent" />
              </div>
            </div>

            {/* Main Quote Commentary */}
            <p className="font-serif text-base sm:text-lg md:text-xl font-medium italic tracking-wide leading-relaxed mb-8 max-w-2xl mx-auto text-coffee-950 dark:text-gray-100">
              "{currentReview.comment[currentLang]}"
            </p>

            {/* Author Avatar & Specs */}
            <div className="flex flex-col items-center">
              
              <div className="w-16 h-16 rounded-full overflow-hidden border-2 border-gold-500 p-0.5 shadow-xl mb-3 hover:scale-105 transition-transform duration-300">
                <img 
                  src={currentReview.avatar} 
                  alt={currentReview.name[currentLang]} 
                  className="w-full h-full object-cover rounded-full"
                  referrerPolicy="no-referrer"
                />
              </div>

              <h3 className="font-serif text-base font-bold text-coffee-950 dark:text-white leading-tight">
                {currentReview.name[currentLang]}
              </h3>

              <span className="text-[10px] uppercase font-bold text-gold-500 tracking-widest font-mono mt-1">
                {currentReview.role[currentLang]}
              </span>

              {/* Stars rendering */}
              <div className="flex justify-center gap-0.5 mt-3">
                {[...Array(currentReview.rating)].map((_, i) => (
                  <Star key={i} size={14} className="text-gold-400 fill-gold-400" />
                ))}
              </div>

            </div>

            {/* Slider Switch Pages Controls */}
            <div className="flex justify-center items-center gap-6 mt-10">
              <button
                onClick={handlePrev}
                className={`w-10 h-10 rounded-full border cursor-pointer hover:border-gold-550 flex items-center justify-center transition-all ${
                  darkMode ? 'border-gold-900/20 text-gold-400 hover:bg-gold-500/5' : 'border-coffee-200 text-coffee-700 hover:bg-coffee-100/50'
                }`}
                aria-label="Previous review"
                id="reviews-prev-btn"
              >
                <ChevronLeft size={16} className={currentLang === 'ar' ? 'rotate-180' : ''} />
              </button>

              {/* Dynamic indices bullets */}
              <div className="flex gap-2">
                {REVIEWS.map((_, index) => (
                  <button
                    key={index}
                    onClick={() => setActiveIdx(index)}
                    className={`h-1.5 transition-all duration-300 rounded-full cursor-pointer ${
                      activeIdx === index 
                        ? 'w-6 bg-gold-500' 
                        : 'w-1.5 bg-gold-500/30 hover:bg-gold-500/50'
                    }`}
                    aria-label={`Go to slide ${index + 1}`}
                  />
                ))}
              </div>

              <button
                onClick={handleNext}
                className={`w-10 h-10 rounded-full border cursor-pointer hover:border-gold-550 flex items-center justify-center transition-all ${
                  darkMode ? 'border-gold-900/20 text-gold-400 hover:bg-gold-500/5' : 'border-coffee-200 text-coffee-700 hover:bg-coffee-100/50'
                }`}
                aria-label="Next review"
                id="reviews-next-btn"
              >
                <ChevronRight size={16} className={currentLang === 'ar' ? 'rotate-180' : ''} />
              </button>
            </div>

          </div>
        )}

      </div>
    </section>
  );
}
