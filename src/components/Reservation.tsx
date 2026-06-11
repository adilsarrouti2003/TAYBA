import React, { useState } from 'react';
import { Calendar, User, Phone, Mail, Clock, AlignLeft, Users, CheckCircle, Sparkles } from 'lucide-react';
import { Language } from '../types';
import { TRANSLATIONS } from '../data';

interface ReservationProps {
  currentLang: Language;
  darkMode: boolean;
}

export default function Reservation({ currentLang, darkMode }: ReservationProps) {
  const [formData, setFormData] = useState({
    name: '',
    phone: '',
    email: '',
    date: '',
    time: '',
    guests: '2',
    message: ''
  });

  const [submitted, setSubmitted] = useState(false);
  const [error, setError] = useState(false);

  const t = TRANSLATIONS[currentLang];

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    setError(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Core validator
    const { name, phone, email, date, time } = formData;
    if (!name || !phone || !email || !date || !time) {
      setError(true);
      return;
    }

    setSubmitted(true);
    setError(false);
  };

  const resetForm = () => {
    setFormData({
      name: '',
      phone: '',
      email: '',
      date: '',
      time: '',
      guests: '2',
      message: ''
    });
    setSubmitted(false);
  };

  return (
    <section 
      id="reservation" 
      className={`py-20 md:py-28 transition-colors duration-300 relative ${
        darkMode ? 'bg-luxury-dark text-white' : 'bg-luxury-light text-coffee-800'
      }`}
    >
      {/* Decorative Traditional Geometric Lines */}
      <div className="absolute top-0 left-0 right-0 h-[1.5px] bg-gradient-to-r from-transparent via-gold-500/20 to-transparent"></div>
      
      <div className="max-w-4xl mx-auto px-4 sm:px-6 relative z-10">
        
        {/* Section Heading */}
        <div className="text-center max-w-2xl mx-auto mb-16">
          <span className="text-xs uppercase tracking-widest text-gold-500 font-semibold mb-2 block">
            {t.navReservation}
          </span>
          <h2 className="font-serif text-2xl sm:text-3.5xl md:text-4xl font-extrabold tracking-tight mb-4 uppercase">
            {t.reserveSub}
          </h2>
          <div className="w-16 h-[2px] bg-gradient-to-r from-transparent via-gold-500 to-transparent mx-auto"></div>
        </div>

        {/* Core Container Card */}
        <div className={`rounded-3xl border shadow-2xl overflow-hidden p-6 sm:p-10 md:p-12 relative ${
          darkMode ? 'bg-luxury-charcoal border-gold-500/15' : 'bg-white border-coffee-100'
        }`}>
          {/* Top golden strip */}
          <div className="absolute top-0 left-0 right-0 h-[4px] bg-gradient-to-r from-gold-600 via-gold-300 to-gold-400"></div>

          {/* Submitted/Completed Screen Overlay */}
          {submitted ? (
            <div className="text-center py-8 px-4 animate-fade-in flex flex-col items-center">
              <div className="w-16 h-16 rounded-full bg-gold-500/10 border border-gold-500/20 flex items-center justify-center text-gold-400 mb-6 animate-pulse">
                <CheckCircle size={32} />
              </div>

              <h3 className="font-serif text-xl sm:text-2xl font-bold mb-4 text-gold-400">
                {t.reserveSuccessTitle}
              </h3>

              <p className={`text-sm leading-relaxed font-light max-w-lg mb-8 ${
                darkMode ? 'text-gray-300' : 'text-coffee-600'
              }`}>
                {t.reserveSuccessMsg}
              </p>

              {/* Symmetrical Booking Summary Card */}
              <div className={`p-6 rounded-2xl text-left border mb-8 w-full max-w-md ${
                darkMode ? 'bg-luxury-dark border-gold-900/30' : 'bg-luxury-light border-coffee-100'
              } ${currentLang === 'ar' ? 'rtl:text-right text-right' : ''}`}>
                <span className="text-[10px] uppercase font-bold text-gold-500 tracking-wider block mb-4 border-b border-gold-900/10 pb-2">
                  Reservation Ticket
                </span>
                
                <div className="grid grid-cols-2 gap-y-3.5 text-xs">
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-gray-500 font-medium">NAME</span>
                    <span className="font-semibold text-coffee-950 dark:text-white mt-0.5">{formData.name}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-gray-500 font-medium font-sans">PHONE</span>
                    <span className="font-semibold text-coffee-950 dark:text-white mt-0.5" dir="ltr">{formData.phone}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-gray-500 font-medium">DATE</span>
                    <span className="font-semibold text-coffee-950 dark:text-white mt-0.5">{formData.date}</span>
                  </div>
                  <div className="flex flex-col">
                    <span className="text-[9px] uppercase text-gray-500 font-medium">TIME</span>
                    <span className="font-semibold text-coffee-950 dark:text-white mt-0.5">{formData.time}</span>
                  </div>
                  <div className="flex flex-col col-span-2">
                    <span className="text-[9px] uppercase text-gray-500 font-medium">GUESTS</span>
                    <span className="font-semibold text-gold-500 mt-0.5">{formData.guests} Persons</span>
                  </div>
                </div>
              </div>

              <button
                onClick={resetForm}
                className="px-6 py-2.5 rounded-full border border-gold-550 text-gold-500 text-xs font-bold hover:bg-gold-500 hover:text-luxury-dark transition-colors cursor-pointer"
                id="reset-booking-btn"
              >
                Book Another Table
              </button>

            </div>
          ) : (
            /* Interactive Booking Form */
            <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
              
              {/* Alert Feedback on Error */}
              {error && (
                <div className="p-4 rounded-xl border border-red-500/20 bg-red-500/5 text-red-500 text-xs font-semibold select-none flex items-center gap-2">
                  <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse"></span>
                  <span>{t.reserveValidationErr}</span>
                </div>
              )}

              {/* Grid 1: Name & Phone */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Name */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="name-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                    {t.reserveName} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-500">
                      <User size={15} />
                    </div>
                    <input
                      type="text"
                      id="name-inp"
                      name="name"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      placeholder={currentLang === 'ar' ? 'أدخل اسمك الكامل' : 'John Doe'}
                      className={`w-full py-3.5 pl-10 pr-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Phone */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="phone-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                    {t.reservePhone} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-500">
                      <Phone size={15} />
                    </div>
                    <input
                      type="tel"
                      id="phone-inp"
                      name="phone"
                      required
                      value={formData.phone}
                      onChange={handleInputChange}
                      placeholder="+212 600-000000"
                      className={`w-full py-3.5 pl-10 pr-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>
                </div>

              </div>

              {/* Grid 2: Email & Guests */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Email */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="email-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                    {t.reserveEmail} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-500">
                      <Mail size={15} />
                    </div>
                    <input
                      type="email"
                      id="email-inp"
                      name="email"
                      required
                      value={formData.email}
                      onChange={handleInputChange}
                      placeholder="client@mail.com"
                      className={`w-full py-3.5 pl-10 pr-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Number of Guests */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="guests-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                    {t.reserveGuests}
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-500">
                      <Users size={15} />
                    </div>
                    <select
                      id="guests-inp"
                      name="guests"
                      value={formData.guests}
                      onChange={handleInputChange}
                      className={`w-full py-4 pl-10 pr-8 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans cursor-pointer appearance-none ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    >
                      <option value="1">1 Person</option>
                      <option value="2">2 Persons</option>
                      <option value="3">3 Persons</option>
                      <option value="4">4 Persons</option>
                      <option value="5">5 Persons</option>
                      <option value="6">6+ Persons</option>
                    </select>
                    {/* Symmetrical dropdown arrow */}
                    <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-gold-500">
                      ▼
                    </div>
                  </div>
                </div>

              </div>

              {/* Grid 3: Date & Time */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                
                {/* Date */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="date-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                    {t.reserveDate} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-500">
                      <Calendar size={15} />
                    </div>
                    <input
                      type="date"
                      id="date-inp"
                      name="date"
                      required
                      value={formData.date}
                      onChange={handleInputChange}
                      className={`w-full py-3.5 pl-10 pr-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans cursor-pointer ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>
                </div>

                {/* Time */}
                <div className="flex flex-col gap-2">
                  <label htmlFor="time-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                    {t.reserveTime} <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <div className="absolute inset-y-0 left-0 pl-3.5 flex items-center pointer-events-none text-gold-500">
                      <Clock size={15} />
                    </div>
                    <input
                      type="time"
                      id="time-inp"
                      name="time"
                      required
                      value={formData.time}
                      onChange={handleInputChange}
                      min="07:00"
                      max="23:30"
                      className={`w-full py-3.5 pl-10 pr-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans cursor-pointer ${
                        darkMode 
                          ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                          : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                      }`}
                    />
                  </div>
                </div>

              </div>

              {/* Message Special Requests */}
              <div className="flex flex-col gap-2">
                <label htmlFor="message-inp" className="text-xs uppercase font-serif font-bold text-gold-500 tracking-wider">
                  {t.reserveMessage}
                </label>
                <div className="relative">
                  <div className="absolute top-3.5 left-3.5 pointer-events-none text-gold-500">
                    <AlignLeft size={15} />
                  </div>
                  <textarea
                    id="message-inp"
                    name="message"
                    rows={3}
                    value={formData.message}
                    onChange={handleInputChange}
                    placeholder={currentLang === 'ar' ? 'أدخل أي طلبات خاصة هنا...' : 'Gluten-free menu suggestions, romantic terrace table setup request, etc.'}
                    className={`w-full py-3.5 pl-10 pr-4 rounded-xl border outline-none text-xs focus:ring-1 focus:ring-gold-500/30 transition-all font-sans resize-none ${
                      darkMode 
                        ? 'bg-luxury-dark border-gold-900/30 text-white focus:border-gold-500' 
                        : 'bg-luxury-light border-coffee-200/40 text-coffee-950 focus:border-gold-400'
                    }`}
                  />
                </div>
              </div>

              {/* Submit Button */}
              <button
                type="submit"
                className="w-full mt-4 py-4 rounded-xl bg-gradient-to-r from-gold-600 to-gold-400 hover:from-gold-500 hover:to-gold-300 text-luxury-dark text-xs sm:text-sm font-extrabold uppercase tracking-widest shadow-lg hover:shadow-gold-500/20 active:scale-98 transition-all flex items-center justify-center gap-2 cursor-pointer"
                id="booking-form-submit-btn"
              >
                <Sparkles size={16} />
                <span>{t.reserveBtn}</span>
              </button>

            </form>
          )}

        </div>

      </div>
    </section>
  );
}
