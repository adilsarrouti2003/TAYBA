import React, { useState, useEffect } from 'react';
import { Sparkles } from 'lucide-react';
import { Language } from './types';

// Importing Premium Components
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import About from './components/About';
import Menu from './components/Menu';
import SpecialDishes from './components/SpecialDishes';
import Gallery from './components/Gallery';
import WhyChooseUs from './components/WhyChooseUs';
import Reviews from './components/Reviews';
import Reservation from './components/Reservation';
import FAQ from './components/FAQ';
import ContactLocation from './components/ContactLocation';
import Footer from './components/Footer';
import WhatsAppButton from './components/WhatsAppButton';

export default function App() {
  const [currentLang, setLang] = useState<Language>('ar');
  const [darkMode, setDarkMode] = useState<boolean>(false);
  const [loading, setLoading] = useState<boolean>(true);

  // Loading Screen Timer (Advanced Feature requested)
  useEffect(() => {
    const timer = setTimeout(() => {
      setLoading(false);
    }, 1500);
    return () => clearTimeout(timer);
  }, []);

  // Sync stateful body tag class lists to handle Light/Dark contexts nicely
  useEffect(() => {
    const root = window.document.documentElement;
    if (darkMode) {
      root.classList.add('dark');
      root.style.backgroundColor = '#0d0906';
    } else {
      root.classList.remove('dark');
      root.style.backgroundColor = '#faf8f5';
    }
  }, [darkMode]);

  const toggleDarkMode = () => {
    setDarkMode(!darkMode);
  };

  // Loading screen overlay
  if (loading) {
    return (
      <div className="fixed inset-0 z-50 bg-[#0d0906] flex flex-col items-center justify-center text-center select-none" id="loading-screen">
        <div className="relative mb-6">
          <div className="absolute -inset-4 rounded-full border border-gold-500/15 animate-spin"></div>
          <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-gold-600 to-gold-400 p-[1.5px] shadow-2xl flex items-center justify-center transform rotate-45">
            <div className="w-full h-full bg-[#0d0906] rounded-[13.5px] flex items-center justify-center transform -rotate-44 text-gold-400 font-serif text-2xl font-black">
              T
            </div>
          </div>
        </div>
        <h2 className="font-serif text-lg font-bold tracking-widest text-white uppercase mb-2">
          Taiba Hut
        </h2>
        <div className="w-12 h-[1px] bg-gold-500/30 mx-auto mb-4"></div>
        <div className="flex items-center justify-center gap-1.5 text-gold-400">
          <Sparkles size={11} className="animate-pulse" />
          <span className="text-[9px] uppercase tracking-[0.25em] font-mono font-semibold animate-pulse">
            Benslimane • Morocco
          </span>
        </div>
      </div>
    );
  }

  return (
    <div 
      className={`min-h-screen font-sans ${darkMode ? 'dark bg-luxury-dark text-white' : 'bg-luxury-light text-coffee-800'}`}
      dir={currentLang === 'ar' ? 'rtl' : 'ltr'}
      id="main-app-container"
    >
      {/* 1. Header Navigation and States Switches */}
      <Navbar 
        currentLang={currentLang} 
        setLang={setLang} 
        darkMode={darkMode} 
        toggleDarkMode={toggleDarkMode} 
      />

      {/* 2. Hero Billboard Segment */}
      <Hero currentLang={currentLang} />

      {/* 3. Story, Mission, Values & Statistics Segment */}
      <About currentLang={currentLang} darkMode={darkMode} />

      {/* 4. Categorized Food & Beverage Grid */}
      <Menu currentLang={currentLang} darkMode={darkMode} />

      {/* 5. Chef Selected Signature Carousel */}
      <SpecialDishes currentLang={currentLang} darkMode={darkMode} />

      {/* 6. Filterable Gallery with Lightbox popup inside */}
      <Gallery currentLang={currentLang} darkMode={darkMode} />

      {/* 7. Brand Values bento panel */}
      <WhyChooseUs currentLang={currentLang} darkMode={darkMode} />

      {/* 8. Testimonials slide */}
      <Reviews currentLang={currentLang} darkMode={darkMode} />

      {/* 9. Custom Validation Reservation Form */}
      <Reservation currentLang={currentLang} darkMode={darkMode} />

      {/* 10. Collapsible FAQs Accordion panel */}
      <FAQ currentLang={currentLang} darkMode={darkMode} />

      {/* 11. Coordinates, Contacts, Opening Hours, Map & Contact Form */}
      <ContactLocation currentLang={currentLang} darkMode={darkMode} />

      <div className="h-1 bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>

      {/* 12. Main Footer links with Secondary Switch and Newsletter signups */}
      <Footer 
        currentLang={currentLang} 
        setLang={setLang} 
        darkMode={darkMode} 
      />

      {/* 13. Floating WhatsApp Chat Widget */}
      <WhatsAppButton currentLang={currentLang} />
    </div>
  );
}
