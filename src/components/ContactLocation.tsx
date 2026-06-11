import React, { useState } from 'react';
import { Phone, MapPin, Mail, Clock, Send, Instagram, Facebook, Twitter, Map, CheckCircle2 } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface ContactLocationProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function ContactLocation({ currentLang, darkMode }: ContactLocationProps) {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    subject: '',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const t = TRANSLATIONS[currentLang];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(false);
  };

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const { name, email, subject, message } = formData;
    if (!name || !email || !subject || !message) {
      setError(true);
      return;
    }
    setSubmitted(true);
    setError(false);
  };

  const resetForm = () => {
    setFormData({ name: '', email: '', subject: '', message: '' });
    setSubmitted(false);
  };

  return (
    <section 
      id="contact" 
      className={`py-20 md:py-28 transition-colors duration-300 relative overflow-hidden ${
        darkMode ? 'bg-luxury-dark text-white' : 'bg-luxury-light text-coffee-800'
      }`}
    >
      {/* Upper Divider */}
      <div className="absolute top-0 left-0 right-0 h-[1px] bg-gradient-to-r from-transparent via-gold-500/10 to-transparent"></div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.navContact}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.contactSub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Core Layout Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          
          {/* Left Column: Coordinates details & Opening hours & Interactive map */}
          <div className="lg:col-span-6 flex flex-col gap-8">
            
            {/* Opening Hours & Quick Info Cards */}
            <div className={`p-6 md:p-8 rounded-3xl border shadow-xl relative ${
              darkMode ? 'bg-luxury-charcoal border-gold-500/10' : 'bg-white border-coffee-100'
            }`}>
              <span className="text-[10px] uppercase font-bold text-gold-500 font-mono tracking-widest block mb-4">
                {t.navHours}
              </span>
              <div className="flex items-start gap-4 mb-2">
                <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                  <Clock size={16} className="text-gold-400" />
                </div>
                <div>
                  <h4 className="font-serif text-sm font-bold text-coffee-950 dark:text-white">
                    {t.hoursDays}
                  </h4>
                  <p className="text-xs text-gold-500 font-bold mt-1 tracking-wide">
                    {t.hoursTime}
                  </p>
                </div>
              </div>
            </div>

            {/* Address, Phone and Email Cards */}
            <div className={`p-6 md:p-8 rounded-3xl border shadow-xl relative ${
              darkMode ? 'bg-luxury-charcoal border-gold-500/10' : 'bg-white border-coffee-100'
            }`}>
              <span className="text-[10px] uppercase font-bold text-gold-500 font-mono tracking-widest block mb-6">
                Restaurant Hotline
              </span>

              <div className="flex flex-col gap-5">
                {/* Address */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                    <MapPin size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-coffee-950 dark:text-white leading-none">
                      {t.locationAddress}
                    </h4>
                    <p className="text-xs text-gray-400 dark:text-gray-300 mt-2 font-light">
                      {t.locationAddressVal}
                    </p>
                  </div>
                </div>

                {/* Phone */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Phone size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-coffee-950 dark:text-white leading-none">
                      {t.locationPhone}
                    </h4>
                    <p className="text-xs text-gold-500 font-bold mt-2 font-mono" dir="ltr">
                      +212 5232-91919
                    </p>
                  </div>
                </div>

                {/* WhatsApp Chat */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/10 border border-emerald-500/20 flex items-center justify-center shrink-0">
                    <svg viewBox="0 0 24 24" fill="currentColor" className="w-4 h-4 text-emerald-500 fill-current">
                      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-coffee-950 dark:text-white leading-none">
                      {currentLang === 'ar' ? 'دردشة واتساب الفورية' : currentLang === 'fr' ? 'WhatsApp Direct' : currentLang === 'es' ? 'WhatsApp Directo' : 'WhatsApp Concierge'}
                    </h4>
                    <p className="text-xs mt-2 font-mono">
                      <a 
                        href={`https://wa.me/212654238519?text=${encodeURIComponent(currentLang === 'ar' ? 'مرحباً طيبة هت، أود الاستفسار عن حجز طاولة أو طلب وجبة.' : 'Hello Taiba Hut, I would like to inquire about reserving a table or ordering.')}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-500 hover:text-emerald-400 font-semibold hover:underline flex items-center gap-1.5"
                      >
                        <span>+212 654-238519</span>
                        <span className="text-[9px] uppercase tracking-widest bg-emerald-500/10 dark:bg-emerald-500/20 px-1.5 py-0.5 rounded font-sans font-bold">Chat</span>
                      </a>
                    </p>
                  </div>
                </div>

                {/* Email */}
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-gold-500/10 flex items-center justify-center shrink-0">
                    <Mail size={16} className="text-gold-400" />
                  </div>
                  <div>
                    <h4 className="font-serif text-sm font-bold text-coffee-950 dark:text-white leading-none">
                      {t.locationEmail}
                    </h4>
                    <p className="text-xs text-gray-400 dark:text-gray-300 mt-2 font-light select-all">
                      contact@taibahut.com
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Media Row */}
              <div className="mt-8 pt-6 border-t border-gold-900/10 flex items-center gap-3">
                <a 
                  href="https://instagram.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-gold-900/10 text-gold-400 hover:bg-gold-500 hover:text-luxury-dark transition-all cursor-pointer"
                  aria-label="Instagram handle"
                >
                  <Instagram size={16} />
                </a>
                <a 
                  href="https://facebook.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-gold-900/10 text-gold-400 hover:bg-gold-500 hover:text-luxury-dark transition-all cursor-pointer"
                  aria-label="Facebook handle"
                >
                  <Facebook size={16} />
                </a>
                <a 
                  href="https://twitter.com" 
                  target="_blank" 
                  rel="noreferrer" 
                  className="w-9 h-9 rounded-xl flex items-center justify-center border border-gold-900/10 text-gold-400 hover:bg-gold-500 hover:text-luxury-dark transition-all cursor-pointer"
                  aria-label="Twitter handle"
                >
                  <Twitter size={16} />
                </a>
              </div>
            </div>

            {/* Section 9: Bespoke Interactive Map Placeholder (Custom styled in SVG coordinates) */}
            <div className={`rounded-3xl border shadow-xl p-4 overflow-hidden relative group/map ${
              darkMode ? 'bg-luxury-charcoal border-gold-500/10' : 'bg-white border-coffee-100'
            }`}>
              {/* Overlay with direct route triggers */}
              <div className="absolute inset-0 bg-transparent group-hover/map:bg-luxury-dark/30 z-10 flex items-center justify-center opacity-0 group-hover/map:opacity-100 transition-all duration-300">
                <a 
                  href="https://www.google.com/maps/search/?api=1&query=33.6146,-7.1523" 
                  target="_blank" 
                  rel="noreferrer"
                  className="px-5 py-2.5 rounded-full bg-gold-550 text-luxury-dark text-xs font-bold tracking-wider uppercase shadow-xl flex items-center gap-1.5 cursor-pointer transform scale-95 group-hover/map:scale-100 transition-all"
                >
                  <Map size={14} />
                  <span>Get GPS Directions</span>
                </a>
              </div>

              <div className="h-44 sm:h-52 w-full rounded-2xl bg-[#0e0a07] relative flex items-center justify-center text-center overflow-hidden border border-gold-900/20 select-none">
                {/* Traditional geometric black background for map simulation */}
                <div className="absolute inset-0 opacity-15">
                  <div className="w-full h-full border border-dashed border-gold-500 rounded-full scale-[1.25] rotate-12"></div>
                  <div className="w-full h-full border border-dashed border-gold-500 rounded-full scale-[0.75] -rotate-45"></div>
                  {/* Street map markings logic mock grid */}
                  <div className="absolute top-1/2 left-0 right-0 h-[1.5px] bg-gold-400 rotate-12"></div>
                  <div className="absolute top-1/3 left-0 right-0 h-[1.5px] bg-gold-400 -rotate-12"></div>
                  <div className="absolute left-1/3 top-0 bottom-0 w-[1.5px] bg-gold-400 rotate-45"></div>
                  <div className="absolute left-2/3 top-0 bottom-0 w-[1.5px] bg-gold-400 -rotate-45"></div>
                </div>

                {/* Sylvan Benslimane oak-tree nodes indicators */}
                <span className="absolute text-[8px] text-emerald-500/40 uppercase tracking-widest top-4 left-6">Oak forest</span>
                <span className="absolute text-[8px] text-gray-500/40 uppercase tracking-widest bottom-6 right-8 font-mono">33°36'53"N 7°09'08"W</span>

                {/* Restaurant glow point */}
                <div className="relative z-0">
                  <div className="absolute -inset-4 rounded-full bg-gold-400/20 animate-ping"></div>
                  <div className="absolute -inset-8 rounded-full bg-gold-400/5 animate-pulse"></div>
                  <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-gold-600 to-gold-400 p-[1.5px] shadow-2xl flex items-center justify-center transform rotate-45">
                    <div className="w-full h-full bg-[#0e0a07] rounded-[13px] flex items-center justify-center transform -rotate-45">
                      <MapPin size={18} className="text-gold-400" />
                    </div>
                  </div>
                </div>

                <div className="absolute bottom-4 left-4 right-4 z-10 flex items-center justify-between text-left">
                  <div className="text-left py-1">
                    <span className="text-[10px] text-gold-400 font-extrabold uppercase tracking-widest block font-serif leading-none">TAIBA HUT</span>
                    <span className="text-[8px] text-gray-400 block mt-1">Benslimane, Marruecos</span>
                  </div>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column: Symmetrical contact form UI */}
          <div className="lg:col-span-6">
            
            <div className={`p-6 sm:p-10 md:p-12 p-6 rounded-3xl border shadow-2xl relative ${
              darkMode ? 'bg-luxury-charcoal border-gold-500/15' : 'bg-white border-coffee-100'
            }`}>
              {/* Top trim bar */}
              <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400"></div>

              {submitted ? (
                /* Success feedback */
                <div className="text-center py-10 animate-fade-in flex flex-col items-center">
                  <div className="w-14 h-14 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6">
                    <CheckCircle2 size={28} />
                  </div>
                  <h3 className="font-serif text-lg sm:text-xl font-bold mb-4 text-gold-400 leading-snug">
                    {t.contactSuccess.split('!')[0]}!
                  </h3>
                  <p className={`text-xs leading-relaxed font-light max-w-sm mb-8 ${
                    darkMode ? 'text-gray-300' : 'text-coffee-600'
                  }`}>
                    {t.contactSuccess.split('!')[1] || t.contactSuccess}
                  </p>
                  <button
                    onClick={resetForm}
                    className="px-6 py-2 rounded-full border border-gold-550 text-gold-500 text-xs font-bold hover:bg-gold-500 hover:text-luxury-dark transition-all cursor-pointer"
                  >
                    Send Another message
                  </button>
                </div>
              ) : (
                /* Interactive Contact Form fields */
                <form onSubmit={handleContactSubmit} className="flex flex-col gap-5" noValidate>
                  
                  {error && (
                    <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 text-xs font-semibold select-none">
                      ⚠️ Please check that all mandatory fields are filled out properly.
                    </div>
                  )}

                  {/* Name field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-name" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                      {t.contactName} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-name"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={currentLang === 'ar' ? 'أدخل اسمك الكريم' : 'John Doe'}
                      className={`w-full py-3.5 px-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>

                  {/* Email field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-email" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                      {t.contactEmail} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="email"
                      id="contact-email"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="client@mail.com"
                      className={`w-full py-3.5 px-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>

                  {/* Subject field */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-sub" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                      {t.contactSubject} <span className="text-red-500">*</span>
                    </label>
                    <input
                      type="text"
                      id="contact-sub"
                      name="subject"
                      required
                      value={formData.subject}
                      onChange={handleInputChange}
                      placeholder={currentLang === 'ar' ? 'موضوع رسالتكم الكريمة' : 'Inquiries / Catering events / Feedbacks'}
                      className={`w-full py-3.5 px-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>

                  {/* Message body */}
                  <div className="flex flex-col gap-1.5">
                    <label htmlFor="contact-msg" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                      {t.contactMessage} <span className="text-red-500">*</span>
                    </label>
                    <textarea
                      id="contact-msg"
                      name="message"
                      rows={4}
                      required
                      value={formData.message}
                      onChange={handleInputChange}
                      placeholder={currentLang === 'ar' ? 'نص تعليقكم الكريم هنا...' : 'Write message details here...'}
                      className={`w-full py-3.5 px-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans resize-none ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>

                  {/* Transmit Button */}
                  <button
                    type="submit"
                    className="w-full mt-2 py-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark text-xs sm:text-sm font-extrabold uppercase tracking-widest shadow-lg hover:shadow-gold-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                    id="contact-submit-btn"
                  >
                    <Send size={15} />
                    <span>{t.contactBtn}</span>
                  </button>

                </form>
              )}

            </div>

          </div>

        </div>

      </div>
    </section>
  );
}
