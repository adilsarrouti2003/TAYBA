import React, { useState, useEffect } from 'react';
import { X, MessageCircle, Sparkles, Check } from 'lucide-react';
import { Language } from '../types';

interface WhatsAppButtonProps {
  currentLang: Language;
}

export default function WhatsAppButton({ currentLang }: WhatsAppButtonProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [showNotification, setShowNotification] = useState(false);

  // Phone number for Taiba Hut (in international Moroccan format)
  const whatsappNumber = '212654238519';

  // Customized texts for WhatsApp greeting popups
  const content = {
    ar: {
      agentName: 'خدمة العملاء - طيبة هت',
      status: 'متصل الآن',
      welcomeMsg: 'مرحباً بكم في طيبة هت بنسليمان! 🇲🇦 كيف يمكننا مساعدتك اليوم؟ يمكنك حجز طاولة، الاستفسار عن المنيو أو طلب التوصيل مباشرة.',
      btnText: 'بدء المحادثة على واتساب',
      tooltip: 'تواصل معنا مباشرة!',
      placeholderText: 'مرحباً طيبة هت، أود الاستفسار عن...',
      prefilledMsg: 'مرحباً طيبة هت، أود الاستفسار عن حجز طاولة أو طلب وجبة من المنيو الرقمي.'
    },
    en: {
      agentName: 'Concierge - Taiba Hut',
      status: 'Online Now',
      welcomeMsg: 'Welcome to Taiba Hut Benslimane! 🇲🇦 How can we assist you today? You can book a table, ask about our menu, or order delivery.',
      btnText: 'Start WhatsApp Chat',
      tooltip: 'Chat with us!',
      placeholderText: 'Hello Taiba Hut, I would like to...',
      prefilledMsg: 'Hello Taiba Hut, I would like to inquire about reserving a table or ordering from the digital menu.'
    },
    fr: {
      agentName: 'Concierge - Taiba Hut',
      status: 'En ligne',
      welcomeMsg: 'Bienvenue chez Taiba Hut Benslimane ! 🇲🇦 Comment pouvons-nous vous aider aujourd’hui ? Réservez votre table, demandez le menu ou commandez directement.',
      btnText: 'Démarrer la discussion',
      tooltip: 'Discutez avec nous !',
      placeholderText: 'Bonjour Taiba Hut, je souhaite...',
      prefilledMsg: 'Bonjour Taiba Hut, je souhaite me renseigner sur la réservation d’une table ou commander un repas.'
    },
    es: {
      agentName: 'Concierge - Taiba Hut',
      status: 'En línea',
      welcomeMsg: '¡Bienvenido a Taiba Hut Benslimane! 🇲🇦 ¿Cómo podemos ayudarte hoy? Reserva tu mesa, consulta el menú o solicita entrega a domicilio aquí.',
      btnText: 'Iniciar chat de WhatsApp',
      tooltip: '¡Escríbenos!',
      placeholderText: 'Hola Taiba Hut, me gustaría...',
      prefilledMsg: 'Hola Taiba Hut, me gustaría consultar sobre una reserva de mesa o pedir del menú digital.'
    }
  };

  const activeContent = content[currentLang] || content.en;

  // Delayed notification sound/badge trigger for optimal conversions
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowNotification(true);
    }, 4000);
    return () => clearTimeout(timer);
  }, []);

  const handleOpenWidget = () => {
    setIsOpen(!isOpen);
    setShowNotification(false);
  };

  const getWhatsAppLink = () => {
    const encodedText = encodeURIComponent(activeContent.prefilledMsg);
    return `https://wa.me/${whatsappNumber}?text=${encodedText}`;
  };

  return (
    <div 
      className={`fixed bottom-6 z-40 transition-all duration-300 flex flex-col items-end gap-3 font-sans ${
        currentLang === 'ar' ? 'left-6 items-start' : 'right-6 items-end'
      }`}
      id="whatsapp-widget-container"
    >
      
      {/* 1. Miniature Welcoming Chatbox Popup Panel */}
      {isOpen && (
        <div 
          className="w-[310px] sm:w-[340px] rounded-3xl overflow-hidden shadow-2xl border border-emerald-500/20 bg-white dark:bg-luxury-charcoal transition-all duration-300 animate-fade-in relative block"
          id="whatsapp-chatbox-panel"
        >
          {/* Header Area */}
          <div className="bg-emerald-600 text-white p-5 flex items-center justify-between relative">
            <div className="absolute top-0 left-0 right-0 h-[3px] bg-gradient-to-r from-emerald-400 via-green-300 to-emerald-500"></div>
            
            <div className="flex items-center gap-3">
              {/* Profile Avatar Spot */}
              <div className="relative">
                <div className="w-10 h-10 rounded-full border border-white/30 bg-white/10 flex items-center justify-center font-serif text-base font-bold text-gold-400">
                  T
                </div>
                {/* Active Indicator Pulse Ring */}
                <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-green-400 border-2 border-emerald-600 animate-pulse"></span>
              </div>

              <div>
                <h4 className="text-xs font-bold font-serif tracking-wide text-white">
                  {activeContent.agentName}
                </h4>
                <div className="flex items-center gap-1.5 text-[9px] text-emerald-100 font-mono mt-0.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-green-400"></span>
                  <span>{activeContent.status}</span>
                </div>
              </div>
            </div>

            <button 
              onClick={() => setIsOpen(false)}
              className="p-1.5 rounded-full bg-white/10 hover:bg-white/20 text-white/80 hover:text-white transition-all cursor-pointer"
              aria-label="Close WhatsApp chat"
              id="whatsapp-close-btn"
            >
              <X size={15} />
            </button>
          </div>

          {/* Chat Bubble Body area */}
          <div className="p-5 bg-gradient-to-b from-gray-50 to-white dark:from-luxury-dark dark:to-luxury-charcoal flex flex-col gap-4 text-xs">
            
            {/* System text representation */}
            <div className="bg-emerald-500/10 border border-emerald-500/15 p-4 rounded-2xl text-emerald-800 dark:text-emerald-300 leading-relaxed font-light">
              <p className="mb-2"><strong>Taiba Hut:</strong></p>
              {activeContent.welcomeMsg}
            </div>

            {/* Simulated customer static prefill message */}
            <div className="self-end bg-gray-100 dark:bg-luxury-dark text-gray-500 dark:text-gray-300 p-3 rounded-2xl rounded-tr-none px-4 max-w-[85%] border border-gray-200/20">
              <span className="text-[10px] block opacity-50 mb-1 font-mono uppercase">Pre-filled query</span>
              <p className="italic">"{activeContent.prefilledMsg}"</p>
            </div>

            {/* Actions start */}
            <a 
              href={getWhatsAppLink()} 
              target="_blank" 
              rel="noopener noreferrer"
              className="w-full py-3.5 px-4 rounded-xl bg-gradient-to-r from-emerald-600 to-green-500 hover:from-emerald-500 hover:to-green-400 text-white font-bold text-center flex items-center justify-center gap-2 shadow-lg hover:shadow-emerald-500/20 transition-all transform active:scale-98 cursor-pointer text-xs uppercase tracking-wider font-sans mt-1"
              id="whatsapp-launch-btn"
            >
              {/* Symmetrical SVG vector of original WhatsApp icon instead of generic icon */}
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-4.5 h-4.5 shrink-0 text-white fill-current">
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.1 1.451 4.8 1.452 5.4 0 9.8-4.4 9.8-9.8.0-2.6-1-5-2.9-6.9-1.9-1.9-4.3-2.9-6.9-2.9-5.4 0-9.8 4.4-9.8 9.8.0 1.9.5 3.7 1.4 5.3l-.9 3.4 3.5-.9zM17.5 14.8c-.3-.1-1.7-.8-2-1-.3-.1-.5-.1-.7.2-.2.3-.8 1-.9 1.2-.2.2-.4.2-.7.1-.3-.1-1.4-.5-2.7-1.7-1-.9-1.7-2-1.9-2.3-.2-.3.0-.5.1-.6.1-.1.3-.3.4-.5.1-.1.2-.3.3-.4.1-.2.0-.4-.1-.5-.1-.3-.7-1.7-.9-2.3-.3-.6-.6-.5-.9-.5h-.7c-.2.0-.6.1-.9.4-.3.3-1.1 1-1.1 2.5s1.1 3 1.2 3.2c.1.2 2.1 3.2 5.1 4.5.7.3 1.3.5 1.7.7.7.2 1.4.2 1.9.1.6-.1 1.7-.7 1.9-1.3.3-.6.3-1.2.2-1.3-.1-.3-.3-.4-.6-.5z"/>
              </svg>
              <span>{activeContent.btnText}</span>
            </a>

          </div>
        </div>
      )}

      {/* 2. Floating Hot Button and Pulsing Core Rings */}
      <div className="relative flex items-center justify-center">

        {/* Small badge alerting customer of active concierge wait state and conversation */}
        {showNotification && !isOpen && (
          <div 
            onClick={handleOpenWidget}
            className={`absolute bottom-full mb-3 p-3 py-2 text-[11px] rounded-2xl bg-emerald-600 text-white font-medium shadow-2xl transition-all duration-300 animate-bounce cursor-pointer whitespace-nowrap z-50 flex items-center gap-1.5 border border-emerald-400/20 ${
              currentLang === 'ar' ? 'translate-x-4' : '-translate-x-4'
            }`}
            id="whatsapp-notification-badge"
          >
            <Sparkles size={11} className="text-gold-300 animate-pulse" />
            <span>{activeContent.tooltip}</span>
            <span className="w-1.5 h-1.5 rounded-full bg-red-500 animate-ping"></span>
          </div>
        )}

        {/* Pulsating background rings */}
        <div className="absolute -inset-2.5 rounded-full bg-emerald-500/10 animate-ping select-none pointer-events-none"></div>
        <div className="absolute -inset-1.5 rounded-full bg-emerald-500/20 animate-pulse select-none pointer-events-none"></div>

        <button
          onClick={handleOpenWidget}
          className={`w-14 h-14 rounded-full bg-gradient-to-br from-emerald-600 to-green-500 text-white hover:from-emerald-500 hover:to-green-400 flex items-center justify-center shadow-2xl transition-all hover:scale-105 active:scale-95 cursor-pointer border border-emerald-400/20 group relative ${
            isOpen ? 'rotate-[360deg] bg-gradient-to-br from-red-650 to-red-500' : ''
          }`}
          aria-label="Open Whatsapp messenger chat"
          id="whatsapp-floating-trigger"
        >
          {isOpen ? (
            <X size={22} className="text-white" />
          ) : (
            <>
              {/* WhatsApp custom vector icon */}
              <svg viewBox="0 0 24 24" fill="currentColor" className="w-6.5 h-6.5 text-white fill-current group-hover:scale-110 transition-transform duration-200">
                <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L0 24l6.335-1.662c1.746.953 3.71 1.458 5.704 1.459h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
              </svg>

              {/* Red notification badge dot count "1" to look extremely authentic and conversational */}
              <span className="absolute -top-1 -right-1 w-5 h-5 bg-red-500 rounded-full border border-white text-[9px] font-bold font-mono text-white flex items-center justify-center animate-pulse">
                1
              </span>
            </>
          )}
        </button>

      </div>

    </div>
  );
}
