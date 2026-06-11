import React, { useState, useMemo } from 'react';
import { X, ChevronLeft, ChevronRight, Eye, Camera, Sparkles, SlidersHorizontal } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS, GALLERY_ITEMS } from '../data';
import { REAL_GALLERY_ITEMS } from '../realGalleryData';

interface GalleryProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Gallery({ currentLang, darkMode }: GalleryProps) {
  // Switch between 'real' (uploaded photos) and 'curated' (illustrations/stock)
  const [albumType, setAlbumType] = useState<'real' | 'curated'>('real');
  const [activeCategory, setActiveCategory] = useState<string>('all');
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  
  // Pagination limit for the 35 real photos to optimize browser page loading and presentation
  const [visibleCount, setVisibleCount] = useState<number>(12);

  const t = TRANSLATIONS[currentLang];

  // Dedicated localized texts for our albums switcher
  const tabTranslations = {
    ar: {
      realAlbumTitle: 'ألبوم طيبة هت الحقيقي 📸',
      realAlbumDesc: 'صور حية ومنتجة ملتقطة واقعياً من أروقة وجلسات وأطباق مطعمنا الفخم ببنسليمان',
      curatedTitle: 'معرض الأطباق والمنيو 🍽️',
      curatedDesc: 'باقة من اللقطات الفاخرة التي تستعرض تفاصيل أطباقنا ومشروباتنا المميزة',
      showMore: 'عرض المزيد من الصور الواقعية',
      showLess: 'عرض أقل',
      cameraBadge: 'الواقع الموثق',
      curatedBadge: 'أطباق فاخرة',
      filterPlaceholder: 'تصفية حسب التصنيف'
    },
    en: {
      realAlbumTitle: 'Genuine Album 📸',
      realAlbumDesc: 'Real-life captures taken directly from the wooden lounges, gardens, and gourmet plates inside Taiba Hut Benslimane',
      curatedTitle: 'Menu Showcase 🍽️',
      curatedDesc: 'A beautifully styled curated selection of our signature recipes and barista arts',
      showMore: 'Load More Live Clicks',
      showLess: 'Show Less',
      cameraBadge: 'Authentic Clicks',
      curatedBadge: 'Specialties',
      filterPlaceholder: 'Select category'
    },
    fr: {
      realAlbumTitle: 'Album Réel 📸',
      realAlbumDesc: 'De vraies prises de vue capturées en direct de nos espaces boisés, terrasses et plats à Benslimane',
      curatedTitle: 'Présentation Menu 🍽️',
      curatedDesc: 'Sélection illustrée représentative du grand art d’excellence de nos recettes emblématiques',
      showMore: 'Voir plus de photos réelles',
      showLess: 'Voir moins',
      cameraBadge: 'Photos Réelles',
      curatedBadge: 'Spécialités',
      filterPlaceholder: 'Catégorie de filtre'
    },
    es: {
      realAlbumTitle: 'Álbum Real 📸',
      realAlbumDesc: 'Flashes de fotos auténticas tomadas en nuestros salones de roble, jardines y platos de Benslimane',
      curatedTitle: 'Muestra de Menú 🍽️',
      curatedDesc: 'Selección ilustrada selecta para festejar el diseño y el color de nuestra cocina artesanal',
      showMore: 'Ver más fotos reales',
      showLess: 'Ver menos',
      cameraBadge: 'Flashes Reales',
      curatedBadge: 'Especiales',
      filterPlaceholder: 'Filtrar categoría'
    }
  };

  const activeTabTexts = tabTranslations[currentLang] || tabTranslations.en;

  const categories = [
    { id: 'all', label: t.galleryAll },
    { id: 'interior', label: t.galleryInterior },
    { id: 'exterior', label: t.galleryExterior },
    { id: 'food', label: t.galleryFood },
    { id: 'drinks', label: t.galleryDrinks }
  ];

  // Retrieve the appropriate item list based on toggle
  const activeSourceItems = useMemo(() => {
    return albumType === 'real' ? REAL_GALLERY_ITEMS : GALLERY_ITEMS;
  }, [albumType]);

  // Filter gallery images
  const filteredGallery = useMemo(() => {
    return activeSourceItems.filter((item) => activeCategory === 'all' || item.category === activeCategory);
  }, [activeSourceItems, activeCategory]);

  // Paginated subarray to render
  const paginatedGallery = useMemo(() => {
    if (albumType === 'real') {
      return filteredGallery.slice(0, visibleCount);
    }
    return filteredGallery; // Curated only has 8 items, no need for pagination
  }, [filteredGallery, albumType, visibleCount]);

  const openLightbox = (id: string) => {
    const idx = filteredGallery.findIndex(item => item.id === id);
    if (idx !== -1) {
      setLightboxIndex(idx);
    }
  };

  const closeLightbox = () => {
    setLightboxIndex(null);
  };

  const handleNext = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filteredGallery.length);
    }
  };

  const handlePrev = (e: React.MouseEvent) => {
    e.stopPropagation();
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filteredGallery.length) % filteredGallery.length);
    }
  };

  const handleToggleAlbum = (type: 'real' | 'curated') => {
    setAlbumType(type);
    setActiveCategory('all');
    setVisibleCount(12); // Reset count on toggle
    setLightboxIndex(null);
  };

  return (
    <section 
      id="gallery" 
      className={`py-20 md:py-28 transition-colors duration-300 relative ${
        darkMode ? 'bg-luxury-charcoal text-white' : 'bg-white text-coffee-800'
      }`}
    >
      {/* Decorative ambient elements */}
      <div className="absolute top-0 left-0 w-64 h-64 bg-gold-400/5 dark:bg-gold-500/2 rounded-full blur-3xl pointer-events-none select-none"></div>
      <div className="absolute bottom-0 right-0 w-80 h-80 bg-gold-400/5 dark:bg-gold-500/2 rounded-full blur-3xl pointer-events-none select-none"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        
        {/* Section Heading */}
        <div className="text-center max-w-2.5xl mx-auto mb-14" id="gallery-heading-area">
          <div className="flex items-center justify-center gap-2 mb-3">
            <span className="h-[1px] w-8 bg-gold-500/50"></span>
            <span className="text-xs uppercase tracking-widest text-gold-500 font-bold block">
              {t.navGallery}
            </span>
            <span className="h-[1px] w-8 bg-gold-500/50"></span>
          </div>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl font-extrabold tracking-tight mb-4 uppercase">
            {t.gallerySub}
          </h2>
          <div className="w-16 h-[2.5px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* 1. Luxurious Portfolio Album Selector Switcher Panel */}
        <div 
          className="max-w-3xl mx-auto mb-12 p-2 rounded-3xl border border-gold-500/10 dark:border-gold-500/5 bg-luxury-light/40 dark:bg-luxury-dark/40 backdrop-blur-sm grid grid-cols-1 sm:grid-cols-2 gap-2"
          id="gallery-portfolio-switcher"
        >
          {/* Option A: Original Real Photos Album (Selected by Default) */}
          <button
            onClick={() => handleToggleAlbum('real')}
            className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-350 cursor-pointer relative group overflow-hidden ${
              albumType === 'real'
                ? 'bg-gradient-to-br from-gold-600 to-gold-450 text-luxury-dark shadow-2xl scale-[1.01]'
                : 'hover:bg-gold-500/5'
            }`}
            aria-label="View genuine restaurant live photos"
            id="btn-switch-real-album"
          >
            {/* Symmetrical sparkles ring overlay */}
            {albumType === 'real' && (
              <span className="absolute top-2 right-2 flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-white"></span>
              </span>
            )}
            
            <div className="flex items-center gap-2 font-serif font-bold text-sm sm:text-base leading-none">
              <Camera size={18} className={albumType === 'real' ? 'text-luxury-dark' : 'text-gold-500'} />
              <span>{activeTabTexts.realAlbumTitle}</span>
            </div>
            <p className={`text-[10px] mt-2 max-w-[90%] font-light leading-relaxed truncate-3 ${
              albumType === 'real' ? 'text-luxury-dark/80' : 'text-gray-400 dark:text-gray-400'
            }`}>
              {activeTabTexts.realAlbumDesc}
            </p>
          </button>

          {/* Option B: Curated Illustrative/Illustrating Category Showcase */}
          <button
            onClick={() => handleToggleAlbum('curated')}
            className={`p-4 rounded-2xl flex flex-col items-center justify-center text-center transition-all duration-350 cursor-pointer relative group overflow-hidden ${
              albumType === 'curated'
                ? 'bg-gradient-to-br from-gold-600 to-gold-450 text-luxury-dark shadow-2xl scale-[1.01]'
                : 'hover:bg-gold-500/5'
            }`}
            aria-label="View standard illustrative gallery"
            id="btn-switch-curated-album"
          >
            <div className="flex items-center gap-2 font-serif font-bold text-sm sm:text-base leading-none">
              <Sparkles size={16} className={albumType === 'curated' ? 'text-luxury-dark' : 'text-gold-500'} />
              <span>{activeTabTexts.curatedTitle}</span>
            </div>
            <p className={`text-[10px] mt-2 max-w-[90%] font-light leading-relaxed truncate-3 ${
              albumType === 'curated' ? 'text-luxury-dark/80' : 'text-gray-400 dark:text-gray-400'
            }`}>
              {activeTabTexts.curatedDesc}
            </p>
          </button>
        </div>

        {/* Sub-Header labeling matching user selection */}
        <div className="flex items-center justify-between border-b border-gold-500/10 pb-4 mb-8">
          <div className="flex items-center gap-2">
            <SlidersHorizontal size={14} className="text-gold-500" />
            <h3 className="font-serif text-sm font-bold uppercase tracking-wider text-gold-500">
              {albumType === 'real' ? activeTabTexts.cameraBadge : activeTabTexts.curatedBadge} ({filteredGallery.length})
            </h3>
          </div>
          
          <span className="text-[10px] font-mono opacity-50 uppercase tracking-widest hidden sm:block">
            TAIBA HUT BENSLIMANE • ALBUM
          </span>
        </div>

        {/* 2. Interactive Category Filter Bar */}
        <div className="flex flex-wrap justify-center gap-2 mb-10" id="gallery-categories-filter">
          {categories.map((cat) => {
            // Check count of items in this category for immediate visual helper
            const count = activeSourceItems.filter(item => cat.id === 'all' || item.category === cat.id).length;
            
            return (
              <button
                key={cat.id}
                onClick={() => { setActiveCategory(cat.id); setLightboxIndex(null); }}
                className={`px-4 sm:px-5 py-2.5 rounded-full text-xs font-semibold uppercase tracking-wider cursor-pointer transition-all flex items-center gap-1.5 ${
                  activeCategory === cat.id
                    ? 'bg-gradient-to-r from-gold-600 to-gold-400 text-luxury-dark shadow-md'
                    : darkMode 
                      ? 'bg-luxury-dark border border-gold-900/40 text-gray-300 hover:border-gold-500/30 hover:text-gold-400' 
                      : 'bg-luxury-light border border-coffee-200/50 text-coffee-600 hover:border-coffee-400 hover:text-coffee-950'
                }`}
              >
                <span>{cat.label}</span>
                <span className={`text-[9px] font-mono px-1.5 py-0.5 rounded-full ${
                  activeCategory === cat.id 
                    ? 'bg-luxury-dark-muted/20 text-luxury-dark font-extrabold'
                    : 'bg-gold-500/10 text-gold-500'
                }`}>
                  {count}
                </span>
              </button>
            );
          })}
        </div>

        {/* 3. Smooth Grid Display of Images */}
        {filteredGallery.length === 0 ? (
          <div className="py-20 text-center text-gray-400 border border-dashed border-gray-500/20 rounded-3xl bg-neutral-50 dark:bg-luxury-dark/20">
            <p className="font-serif italic text-base">
              {currentLang === 'ar' ? 'لا توجد صور متوفرة في هذا القسم حالياً.' : 'No items found in this category.'}
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-5" id="gallery-items-grid">
            {paginatedGallery.map((item) => (
              <div
                key={item.id}
                onClick={() => openLightbox(item.id)}
                className={`group overflow-hidden rounded-2xl border aspect-square cursor-pointer relative shadow-lg hover:shadow-2xl transition-all duration-300 ${
                  darkMode ? 'border-gold-500/10 bg-luxury-dark' : 'border-coffee-100/30 bg-gray-50'
                }`}
                id={`gallery-thumb-${item.id}`}
              >
                {/* Visual Camera/Artistic icon badge for Authentic Album */}
                {albumType === 'real' && (
                  <span className="absolute top-3 left-3 z-[15] bg-black/75 backdrop-blur-sm text-[8px] font-bold text-gold-400 font-sans tracking-widest px-2 py-1 rounded-lg border border-gold-500/20 flex items-center gap-1">
                    <Camera size={9} />
                    <span>LIVE</span>
                  </span>
                )}

                {/* Lightbox Trigger Overlay & Image zoom effect on hover */}
                <div className="absolute inset-0 bg-luxury-dark/45 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10 flex items-center justify-center">
                  <div className="w-11 h-11 rounded-full bg-gold-500/90 flex items-center justify-center text-luxury-dark scale-90 group-hover:scale-100 transition-transform duration-300 shadow-lg">
                    <Eye size={18} />
                  </div>
                </div>

                <img 
                  src={item.image} 
                  alt={item.title[currentLang]} 
                  className="w-full h-full object-cover select-none scale-[1.01] group-hover:scale-105 transition-transform duration-500 ease-out"
                  referrerPolicy="no-referrer"
                  loading="lazy"
                />

                {/* Symmetrical descriptive details plate on Hover */}
                <div className="absolute bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-black/85 via-black/40 to-transparent z-15 transform translate-y-3 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <span className="text-[9px] uppercase font-mono font-bold text-gold-400 tracking-wider">
                    {item.category}
                  </span>
                  <p className="text-white text-xs font-serif font-bold truncate mt-1 leading-snug">
                    {item.title[currentLang]}
                  </p>
                </div>
              </div>
            ))}
          </div>
        )}

        {/* 4. Smooth expansion pagination button (Real Album only) */}
        {albumType === 'real' && filteredGallery.length > visibleCount && (
          <div className="text-center mt-12 mb-4" id="gallery-pagination-button-box">
            <button
              onClick={() => setVisibleCount((prev) => prev + 12)}
              className="px-8 py-4 rounded-xl border-2 border-gold-500/20 hover:border-gold-500/60 bg-transparent text-gold-500 font-bold uppercase tracking-wider text-xs hover:bg-gold-500/5 duration-250 cursor-pointer transform active:scale-97 hover:shadow-lg transition-all"
              id="gallery-btn-load-more"
            >
              {activeTabTexts.showMore}
            </button>
          </div>
        )}

        {/* Collapse button once fully expanded */}
        {albumType === 'real' && filteredGallery.length <= visibleCount && filteredGallery.length > 12 && (
          <div className="text-center mt-12 mb-4" id="gallery-pagination-collapse-box">
            <button
              onClick={() => setVisibleCount(12)}
              className="px-8 py-4 rounded-xl border-2 border-gold-500/20 hover:border-gold-500/60 bg-transparent text-gold-500 font-bold uppercase tracking-wider text-xs hover:bg-gold-500/5 duration-250 cursor-pointer transform active:scale-97 transition-all"
              id="gallery-btn-show-less"
            >
              {activeTabTexts.showLess}
            </button>
          </div>
        )}

        {/* 5. Lux Lightbox Carousel Overlay Overlay */}
        {lightboxIndex !== null && filteredGallery[lightboxIndex] && (
          <div 
            className="fixed inset-0 z-[100] bg-black/98 backdrop-blur-xl flex flex-col justify-between p-4 sm:p-8 select-none animate-fade-in"
            onClick={closeLightbox}
            id="gallery-lightbox"
          >
            {/* Top Bar Navigation */}
            <div className="flex justify-between items-center w-full z-10 max-w-6xl mx-auto pt-2">
              <div className="flex flex-col text-left">
                <span className="text-[9px] font-mono font-bold text-gold-400 uppercase tracking-widest leading-none">
                  TAIBA HUT • {filteredGallery[lightboxIndex].category}
                </span>
                <span className="text-white font-serif text-sm sm:text-lg font-extrabold mt-1.5 leading-snug">
                  {filteredGallery[lightboxIndex].title[currentLang]}
                </span>
              </div>
              
              <button
                onClick={closeLightbox}
                className="w-11 h-11 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center transition-all cursor-pointer border border-white/5 shadow-lg active:scale-90"
                aria-label="Close Lightbox"
                id="lightbox-close-btn"
              >
                <X size={18} />
              </button>
            </div>

            {/* Core Cinematic Large Image Showcase Frame */}
            <div 
              className="relative flex-1 flex items-center justify-center py-6 w-full max-w-5xl mx-auto"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Previous trigger */}
              <button
                onClick={handlePrev}
                className="absolute left-1 sm:left-[-60px] z-25 w-12 h-12 rounded-full bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all cursor-pointer border border-white/10 shadow-xl"
                aria-label="Previous image"
                id="lightbox-prev-btn"
              >
                <ChevronLeft size={24} className={currentLang === 'ar' ? 'rotate-180' : ''} />
              </button>

              {/* Central Frame viewport */}
              <div className="h-full max-h-[72vh] w-full max-w-[85vw] flex items-center justify-center rounded-3xl overflow-hidden border border-gold-900/10 shadow-2xl bg-luxury-dark/30 backdrop-blur-md">
                <img
                  src={filteredGallery[lightboxIndex].image}
                  alt={filteredGallery[lightboxIndex].title[currentLang]}
                  className="max-h-full max-w-full object-contain pointer-events-none select-none duration-500 animate-fade-in"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Next trigger */}
              <button
                onClick={handleNext}
                className="absolute right-1 sm:right-[-60px] z-25 w-12 h-12 rounded-full bg-white/5 hover:bg-white/15 text-white flex items-center justify-center transition-all cursor-pointer border border-white/10 shadow-xl"
                aria-label="Next image"
                id="lightbox-next-btn"
              >
                <ChevronRight size={24} className={currentLang === 'ar' ? 'rotate-180' : ''} />
              </button>
            </div>

            {/* Bottom symmetrical label count */}
            <div className="text-center font-mono text-xs text-gray-400 tracking-widest pb-2">
              {lightboxIndex + 1} / {filteredGallery.length}
            </div>
          </div>
        )}

      </div>
    </section>
  );
}
