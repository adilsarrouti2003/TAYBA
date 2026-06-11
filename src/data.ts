import { TranslationSet, MenuItem, Review, FAQItem, GalleryItem } from './types';

export const TRANSLATIONS: Record<'ar' | 'en' | 'fr' | 'es', TranslationSet> = {
  ar: {
    navHome: 'الرئيسية',
    navAbout: 'من نحن',
    navMenu: 'القائمة',
    navSpecials: 'أطباق خاصة',
    navGallery: 'المعرض',
    navWhyUs: 'لماذا نحن',
    navReviews: 'آراء العملاء',
    navHours: 'أوقات العمل',
    navReservation: 'حجز طاولة',
    navContact: 'اتصل بنا',
    navFAQ: 'الأسئلة الشائعة',

    heroSub: 'مرحباً بكم في طيبة هت',
    heroTitle: 'فخامة المعاصرة وأصالة الضيافة في قلب بنسليمان',
    heroDesc: 'تذوق أشهى المأكولات المحضرة بأجود المكونات المحلية الطازجة، وسط أجواء دافئة ومميزة تليق بكم وبعائلاتكم.',
    heroBtnMenu: 'استكشف القائمة',
    heroBtnBook: 'حجز طاولة',
    heroBtnContact: 'تواصل معنا',
    scrollDown: 'اكتشف المزيد',

    aboutTitle: 'قصتنا الطيبة',
    aboutSub: 'عن مطعم ومقهى طيبة هت',
    aboutStoryTitle: 'شغف بالتميز وجودة نتوارثها',
    aboutStory: 'تأسس "طيبة هت" في بنسليمان ليكون واحة للذواقة الذين يبحثون عن تجربة طعام راقية تجمع بين اللمسات المغربية الأصيلة والمطبخ العالمي الحديث. نحرص على جلب خيرات مزارع بنسليمان الخضراء وإعداد أطباقنا بحب وعناية فائقة لتنال إعجاب كل زوارنا.',
    aboutMissionTitle: 'رسالتنا',
    aboutMission: 'تقديم تجربة ضيافة استثنائية ونكهات لا تُنسى من خلال الالتزام المطلق بالطهي الحرفي، والمكونات النقية، والخدمة الراقية الصادقة التي تجعل كل ضيف يشعر بأنه في بيته الثاني.',
    aboutValuesTitle: 'قيمنا',
    aboutValues: 'الكرم الأصيل، الطزاجة اليومية المطلقة، النظافة والتعقيم الفائق، والرغبة المستمرة في التطوير والابتكار لإثراء ثقافة المقهى والمطعم العصري.',
    statExperience: 'سنوات من العطاء',
    statDishes: 'طبقاً مميزاً',
    statStaff: 'طاقم عمل محترف',
    statHappyCustomers: 'عميل سعيد',

    menuTitle: 'رحلة في النكهات',
    menuSub: 'تصفح قائمة طعامنا الفاخرة',
    menuSearchPlh: 'ابحث عن طبقك المفضل...',
    menuAll: 'الكل',
    menuPriceMAD: 'درهم',

    specialsTitle: 'الإبداعات الخاصة',
    specialsSub: 'أطباق حصرية موصى بها من الشيف',
    specialsPrev: 'السابق',
    specialsNext: 'التالي',

    galleryTitle: 'معرض الصور الفاخر',
    gallerySub: 'لمحات من الأجواء الساحرة والروائع المطهوة',
    galleryAll: 'الكل',
    galleryInterior: 'الجلسات الداخلية',
    galleryExterior: 'المرتاد الخارجي والحديقة',
    galleryFood: 'الأطباق الرئيسية',
    galleryDrinks: 'القهوة والمشروبات',

    whyTitle: 'لماذا طيبة هت؟',
    whySub: 'سر التجربة الاستثنائية التي نقدمها لكم',
    whyStaffTitle: 'طاقم عمل ودود',
    whyStaffDesc: 'فريق عمل محترف يستقبلكم بابتسامة دافئة ويسعى جاهداً لجعل زيارتكم ذكرى دافئة لا تُنسى.',
    whyServiceTitle: 'خدمة استثنائية',
    whyServiceDesc: 'نهتم بأدق التفاصيل لتقديم الخدمة بأعلى معايير الرقي والسرعة والدقة.',
    whyAtmosphereTitle: 'أجواء مريحة وهادئة',
    whyAtmosphereDesc: 'مزيج يزاوج بين الموسيقى الهادئة، والروائح العذبة، والإضاءة الدافئة لراحة نفسية مطلقة.',
    whyInteriorTitle: 'تصميم داخلي مذهل',
    whyInteriorDesc: 'هندسة معمارية عصرية بلمسات خشبية دافئة ونباتات خضراء لتجربة بصرية فريدة.',
    whyTerraceTitle: 'شرفة خارجية رائعة',
    whyTerraceDesc: 'استمتع بالهواء النقي العليل لمدينة بنسليمان في شرفتنا الخارجية الأنيقة والمشمسة.',
    whyTakeawayTitle: 'خدمة الوجبات الجاهزة',
    whyTakeawayDesc: 'تعبئة وتغليف أنيق وصحي لتستمتع بوجباتنا الطازجة والمقرمشة أينما كنت.',
    whyDeliveryTitle: 'توصيل سريع للمنازل',
    whyDeliveryDesc: 'نصل إليك في جميع أنحاء بنسليمان بوجبات ساخنة وكأنها خرجت للتو من المطبخ.',
    whyBrunchTitle: 'وجبات برانش ممتازة',
    whyBrunchDesc: 'قائمة خاصة تجمع بين الفطور المتأخر والغداء الخفيف لنهاية أسبوع مميزة جداً.',
    whyFamilyTitle: 'مناسب جداً للعائلات',
    whyFamilyDesc: 'مساحات واسعة ومريحة مهيأة ومثالية لجمعات العائلة واجتماعات الأصدقاء الدافئة.',

    reviewsTitle: 'شهادات نعتز بها',
    reviewsSub: 'ماذا يقول عشاق ومتذوقو "طيبة هت"',

    hoursTitle: 'أوقات استقبالكم',
    hoursDays: 'طيلة أيام الأسبوع (الإثنين - الأحد)',
    hoursTime: 'من الساعة 07:00 صباحاً وحتى 11:30 ليلاً',

    locationTitle: 'موقعنا الجغرافي',
    locationSub: 'تفضل بزيارتنا في قلب بنسليمان الساحرة',
    locationAddress: 'العنوان الرسمي',
    locationAddressVal: 'مطعم ومقهى طيبة هت، وسط المدينة، حي السلام، بنسليمان، المغرب',
    locationPhone: 'رقم الهاتف المسؤول',
    locationEmail: 'البريد الإلكتروني',

    reserveTitle: 'حجز طاولتكم',
    reserveSub: 'احجز مكانكم المفضل مسبقاً بكل سهولة وسرعة',
    reserveName: 'الاسم الكامل',
    reservePhone: 'رقم الهاتف المحمول',
    reserveEmail: 'البريد الإلكتروني',
    reserveDate: 'تاريخ الحجز',
    reserveTime: 'وقت الوصول',
    reserveGuests: 'عدد الضيوف الأفراد',
    reserveMessage: 'طلبات خاصة أو ملاحظات (اختياري)',
    reserveBtn: 'تأكيد الحجز الفاخر الآن',
    reserveSuccessTitle: 'تم إرسال طلب الحجز بنجاح!',
    reserveSuccessMsg: 'شكراً لكم. سنتواصل معكم عبر الهاتف أو البريد الإلكتروني خلال بضع دقائق لتأكيد حجزكم المفضل وطاولتكم.',
    reserveValidationErr: 'يرجى ملء جميع الحقول المطلوبة بشكل صحيح للتأكيد.',

    faqTitle: 'الأسئلة الشائعة',
    faqSub: 'كل ما ترغب بمعرفته حول تجربة "طيبة هت"',

    contactTitle: 'تواصل مباشر مع الإدارة',
    contactSub: 'نرحب بجميع اقتراحاتكم، ملاحظاتكم واستفساراتكم في أي وقت',
    contactName: 'الاسم الكامل',
    contactEmail: 'البريد الإلكتروني',
    contactSubject: 'موضوع الرسالة',
    contactMessage: 'نص رسالتكم الكريمة',
    contactBtn: 'إرسال الرسالة الآن',
    contactSuccess: 'شكراً جزيلاً! تم إرسال رسالتكم بنجاح وسيتواصل معكم فريق الإدارة في أقرب وقت ممكن.',

    footerDesc: 'الوجهة culinary الأرقى في بنسليمان، يجمع بين كرم الضيافة وأشهى الوجبات العالمية الطازجة لمتعة حواسك.',
    footerQuickLinks: 'روابط هامة وسريعة',
    footerNewsletter: 'النشرة البريدية الحصرية',
    footerNewsletterPlh: 'أدخل بريدك الإلكتروني هنا...',
    footerNewsletterBtn: 'رصد',
    footerRights: 'جميع الحقوق محفوظة لمطعم ومقهى طيبة هت © 2026. تصميم بريميوم راقٍ.'
  },
  en: {
    navHome: 'Home',
    navAbout: 'About',
    navMenu: 'Menu',
    navSpecials: 'Specials',
    navGallery: 'Gallery',
    navWhyUs: 'Why Us',
    navReviews: 'Reviews',
    navHours: 'Hours',
    navReservation: 'Reservation',
    navContact: 'Contact',
    navFAQ: 'FAQs',

    heroSub: 'Welcome To Taiba Hut',
    heroTitle: 'Contemporary Luxury & Authentic Hospitality in Benslimane',
    heroDesc: 'Savor the most exquisite culinary masterpieces crafted with the finest fresh local ingredients in a warm, sophisticated ambiance tailored for you and your family.',
    heroBtnMenu: 'Explore Our Menu',
    heroBtnBook: 'Book a Table',
    heroBtnContact: 'Contact Us',
    scrollDown: 'Discover More',

    aboutTitle: 'Our Story',
    aboutSub: 'About Taiba Hut Restaurant & Café',
    aboutStoryTitle: 'A Passion for Culinary Perfection & Noble Hospitality',
    aboutStory: '"Taiba Hut" was established in Benslimane as a sanctuary for gastronomes seeking an exceptional dining experience that harmoniously blends genuine Moroccan steps with modern global cuisine. We carefully fetch the natural bounties of Benslimane\'s lush ecological farms, prepping each dish with utmost affection and craftsmanship.',
    aboutMissionTitle: 'Our Mission',
    aboutMission: 'To provide extraordinary hospitality and memories through uncompromising culinary standards, ultra-pure ingredients, and an elegant, authentic service that makes every patron feel truly at home.',
    aboutValuesTitle: 'Our Values',
    aboutValues: 'Generous hospitality, daily fresh sourcing, strict hygiene protocols, and an endless drive for innovation that enriches the contemporary café and restaurant culture.',
    statExperience: 'Years of Devotion',
    statDishes: 'Exquisite Dishes',
    statStaff: 'Culinary Specialists',
    statHappyCustomers: 'Delighted Lovers',

    menuTitle: 'Epicurean Journey',
    menuSub: 'Browse Our Selected Masterpiece Menu',
    menuSearchPlh: 'Search for your favorite dish...',
    menuAll: 'All',
    menuPriceMAD: 'MAD',

    specialsTitle: 'Symphony of Specials',
    specialsSub: 'Exclusive Recommendations Directly from the Master Chef',
    specialsPrev: 'Previous',
    specialsNext: 'Next',

    galleryTitle: 'Luxe Visual Gallery',
    gallerySub: 'A Glimpse of the Enchanting Ambiance and Handcrafted Creations',
    galleryAll: 'All',
    galleryInterior: 'Elegant Indoor',
    galleryExterior: 'Sunny Terrace & Garden',
    galleryFood: 'Gourmet Culinary',
    galleryDrinks: 'Craft Coffee & Drinks',

    whyTitle: 'Why Choose Us?',
    whySub: 'The Secrets Behind Our Unparalleled Dining Experience',
    whyStaffTitle: 'Friendly Professional Staff',
    whyStaffDesc: 'Our polite specialists welcome you with genuine warmth, seeking to turn your visit into a glowing, pleasant memory.',
    whyServiceTitle: 'Exceptional Fine Service',
    whyServiceDesc: 'Every detail of your stay is curated meticulously with promptness, accuracy, and five-star elegance.',
    whyAtmosphereTitle: 'Cozy Restful Atmosphere',
    whyAtmosphereDesc: 'A delicate fusion of soft acoustic melodies, lovely aromas, and warm lighting ensuring absolute mental peace.',
    whyInteriorTitle: 'Stunning Modern Design',
    whyInteriorDesc: 'Contemporary architecture paired with luxurious warm oak textures and natural botanicals for a striking visual feast.',
    whyTerraceTitle: 'Stunning Outdoor Terrace',
    whyTerraceDesc: 'Savor the brisk, clean pine and oak forest breeze of Benslimane on our sun-splashed chic terrace.',
    whyTakeawayTitle: 'Premium Takeaway Service',
    whyTakeawayDesc: 'Carefully wrapped using ecological, high-grade materials to keep your delicacies structurally fresh on the go.',
    whyDeliveryTitle: 'Ultra-Fast Home Delivery',
    whyDeliveryDesc: 'Freshly boxed meals arriving at your doorstep in Benslimane hot, crispy, and thoroughly sealed.',
    whyBrunchTitle: 'Signature Brunch Delights',
    whyBrunchDesc: 'Exquisite weekend selections bridging premium tardy breakfasts and lightweight elegant lunches.',
    whyFamilyTitle: 'Perfectly Family Friendly',
    whyFamilyDesc: 'Vast, comfortable table arrangements designed for memorable family gatherings and lovely social events.',

    reviewsTitle: 'Honorable Testimonials',
    reviewsSub: 'What Our Esteemed Patrons Share About Taiba Hut',

    hoursTitle: 'When to Visit Us',
    hoursDays: 'Every Single Day (Monday - Sunday)',
    hoursTime: 'From 07:00 AM to 11:30 PM',

    locationTitle: 'Our Location',
    locationSub: 'Come Visit Us in the Heart of Sylvan Benslimane',
    locationAddress: 'Official Address',
    locationAddressVal: 'Taiba Hut Restaurant & Café, City Center, Al Salam District, Benslimane, Morocco',
    locationPhone: 'Hotline Contact',
    locationEmail: 'Corporate Email',

    reserveTitle: 'Elegant Reservation',
    reserveSub: 'Pre-book Your Preferred Table Instantly in Seconds',
    reserveName: 'Full Name',
    reservePhone: 'Mobile Phone Number',
    reserveEmail: 'Email Address',
    reserveDate: 'Reservation Date',
    reserveTime: 'Arrival Time',
    reserveGuests: 'Number of Guests',
    reserveMessage: 'Special Requests / Notes (Optional)',
    reserveBtn: 'Confirm My Luxury Reservation Now',
    reserveSuccessTitle: 'Reservation Successfully Submitted!',
    reserveSuccessMsg: 'Thank you enormously. Our concierge will contact you by telephone or email to confirm your preferred table booking within minutes.',
    reserveValidationErr: 'Please fill out all required fields properly to secure your booking.',

    faqTitle: 'Frequently Asked Questions',
    faqSub: 'Everything You Need to Know About the Taiba Hut Standard',

    contactTitle: 'Direct Executive Contact',
    contactSub: 'We warmly welcome all your valuable suggestions, feedback, and inquiries',
    contactName: 'Full Name',
    contactEmail: 'Email Address',
    contactSubject: 'Subject Theme',
    contactMessage: 'Your Noble Message Text',
    contactBtn: 'Transmit Message Now',
    contactSuccess: 'Perfect! Your message has reached our executive team and we will respond to you shortly.',

    footerDesc: 'Benslimane\'s most prominent culinary destination, uniting legendary Moroccan hospitality and high-end world gastronomy.',
    footerQuickLinks: 'Key Navigation Map',
    footerNewsletter: 'The Inner Circle Newsletter',
    footerNewsletterPlh: 'Gravel your email address here...',
    footerNewsletterBtn: 'Join',
    footerRights: 'All Rights Reserved. Taiba Hut Restaurant & Café © 2026. Handcrafted Premium Masterpiece.'
  },
  fr: {
    navHome: 'Accueil',
    navAbout: 'À Propos',
    navMenu: 'Menu',
    navSpecials: 'Spécialités',
    navGallery: 'Galerie',
    navWhyUs: 'Pourquoi Nous',
    navReviews: 'Avis',
    navHours: 'Horaires',
    navReservation: 'Réservation',
    navContact: 'Contact',
    navFAQ: 'FAQs',

    heroSub: 'Bienvenue chez Taiba Hut',
    heroTitle: 'Luxe Contemporain et Hospitalité Authentique à Benslimane',
    heroDesc: 'Savourez les créations culinaires les plus exquises élaborées à partir des meilleurs produits locaux frais, dans une atmosphère chaleureuse au design d\'exception.',
    heroBtnMenu: 'Découvrir le Menu',
    heroBtnBook: 'Réserver une Table',
    heroBtnContact: 'Nous Contacter',
    scrollDown: 'Découvrir Plus',

    aboutTitle: 'Notre Histoire',
    aboutSub: 'À Propos de Taiba Hut Restaurant & Café',
    aboutStoryTitle: 'Une passion absolue pour l\'art culinaire et la noblesse d\'accueil',
    aboutStory: '« Taiba Hut » a été créé à Benslimane pour offrir une oasis dâ€™exception aux gastronomes en quête de raffinement culinaire, mariant des accents marocains authentiques à une cuisine internationale moderne. Nous sélectionnons rigoureusement les produits issus des superbes fermes écologiques de Benslimane.',
    aboutMissionTitle: 'Notre Mission',
    aboutMission: 'Créer une expérience de restauration divine caractérisée par une rigueur culinaire, des saveurs intenses et un service attentif d\'une grande distinction.',
    aboutValuesTitle: 'Nos Valeurs',
    aboutValues: 'Accueil chaleureux, fraîcheur absolue garantie, rigueur d\'hygiène drastique et passion infinie pour l\'art moderne du café et de la table.',
    statExperience: 'Années de Dévouement',
    statDishes: 'Plats Uniques',
    statStaff: 'Experts Culinaires',
    statHappyCustomers: 'Clients Comblés',

    menuTitle: 'Voyage Sensoriel',
    menuSub: 'Parcourez Nos Menus de Prestige Sélectionnés',
    menuSearchPlh: 'Rechercher votre plat favori...',
    menuAll: 'Tous',
    menuPriceMAD: 'DH',

    specialsTitle: 'Les Chef-d\'Œuvres',
    specialsSub: 'Recommandations Élite directement conçues par notre Chef',
    specialsPrev: 'Précédent',
    specialsNext: 'Suivant',

    galleryTitle: 'Galerie de Prestige',
    gallerySub: 'Un aperçu de notre magnifique atmosphère et de nos délices signés',
    galleryAll: 'Tout',
    galleryInterior: 'Salons Intérieurs',
    galleryExterior: 'Terrasse & Jardin',
    galleryFood: 'Haute Gastronomie',
    galleryDrinks: 'Café de Spécialité & Boissons',

    whyTitle: 'Pourquoi Nous Choisir ?',
    whySub: 'Le Secret Direct d\'un Moment d\'Exception dans nos Murs',
    whyStaffTitle: 'Personnel Chaleureux & Professionnel',
    whyStaffDesc: 'Des spécialistes attentifs vous accueillent avec affection, s\'assurant que votre visite soit un ravissement.',
    whyServiceTitle: 'Service Cinq Étoiles',
    whyServiceDesc: 'Chaque détail de votre dégustation est orchestré avec soin, rapidité et élégance.',
    whyAtmosphereTitle: 'Ambiance Feutrée & Sereine',
    whyAtmosphereDesc: 'Une harmonie parfaite de musique délicate, de senteurs agréables et de lumières tamisées.',
    whyInteriorTitle: 'Design Contemporain Sublime',
    whyInteriorDesc: 'Architecture haut de gamme mêlée à des textures de chêne naturel et des verdures fraîches.',
    whyTerraceTitle: 'Superbe Terrasse Extérieure',
    whyTerraceDesc: 'Profitez de la fraîcheur boisée de l\'air de Benslimane sur notre terrasse chic et ensoleillée.',
    whyTakeawayTitle: 'Service Emporter Premium',
    whyTakeawayDesc: 'Des coffrets élégants et respectueux de la nature conservant la fraîcheur thermique optimale de vos mets.',
    whyDeliveryTitle: 'Livraison Express à Domicile',
    whyDeliveryDesc: 'Vos plats cuisinés livrés scellés, chauds et croustillants partout dans Benslimane.',
    whyBrunchTitle: 'Le Brunch Signature',
    whyBrunchDesc: 'Des accords exquis du week-end mêlant petits-déjeuners gourmands et déjeuners légers raffinés.',
    whyFamilyTitle: 'Esprit Famille Chaleureux',
    whyFamilyDesc: 'De l\'espace généreux conçu pour les repas de famille précieux et les rencontres joviales entre amis.',

    reviewsTitle: 'Témoignages Honorifiques',
    reviewsSub: 'Ce que Notre Clientèle d\'Élite Dit de Taiba Hut',

    hoursTitle: 'Nos Horaires d\'Ouverture',
    hoursDays: 'Chaque Jour de la Semaine (Lundi - Dimanche)',
    hoursTime: 'De 07:00 du matin à 23:30 du soir',

    locationTitle: 'Notre Emplacement',
    locationSub: 'Rendez-nous Visite au Cœur de la Ville Verte de Benslimane',
    locationAddress: 'Adresse Officielle',
    locationAddressVal: 'Taiba Hut Restaurant & Café, Centre-Ville, Quartier Al Salam, Benslimane, Maroc',
    locationPhone: 'Ligne Principale',
    locationEmail: 'E-mail de Direction',

    reserveTitle: 'Réservation Distinguée',
    reserveSub: 'Réservez Votre Table de Prédilection en Quelques Instantanés',
    reserveName: 'Nom Complet',
    reservePhone: 'Numéro de Téléphone',
    reserveEmail: 'Adresse E-mail',
    reserveDate: 'Date Souhaitée',
    reserveTime: 'Heure d\'Arrivée',
    reserveGuests: 'Nombre d\'Invités',
    reserveMessage: 'Requêtes Particulières (Optionnel)',
    reserveBtn: 'Confirmer Ma Réservation d\'Exception',
    reserveSuccessTitle: 'Demande de Réservation Transmise !',
    reserveSuccessMsg: 'Merci infiniment. Notre service de conciergerie vous contactera par téléphone ou e-mail pour finaliser votre table sous quelques minutes.',
    reserveValidationErr: 'Veuillez remplir correctement les champs nécessaires pour enregistrer votre table.',

    faqTitle: 'Questions Fréquentes',
    faqSub: 'Tout ce qu\'il Faut Savoir pour Apprécier le Standard Taiba Hut',

    contactTitle: 'Contact Exécutif Direct',
    contactSub: 'Nous accueillons avec joie vos suggestions, remarques et demandes de partenariat',
    contactName: 'Nom Complet',
    contactEmail: 'Adresse E-mail',
    contactSubject: 'Sujet du Message',
    contactMessage: 'Votre Message Honorable',
    contactBtn: 'Envoyer le Message',
    contactSuccess: 'Votre message a bien été transmis. Notre équipe directoriale vous répondra dans les plus brefs délais.',

    footerDesc: 'La destination gastronomique phare de Benslimane, alliant la générosité de l\'accueil marocain et une cuisine moderne élégante.',
    footerQuickLinks: 'Plan de Navigation',
    footerNewsletter: 'Le Club Privé Newsletter',
    footerNewsletterPlh: 'Inscrivez votre adresse e-mail...',
    footerNewsletterBtn: 'S\'abonner',
    footerRights: 'Tous Droits Réservés. Taiba Hut Restaurant & Café © 2026. Réalisé avec un soin d\'élite.'
  },
  es: {
    navHome: 'Inicio',
    navAbout: 'Nosotros',
    navMenu: 'Menú',
    navSpecials: 'Especiales',
    navGallery: 'Galería',
    navWhyUs: 'Por Qué',
    navReviews: 'Opiniones',
    navHours: 'Horarios',
    navReservation: 'Reservas',
    navContact: 'Contacto',
    navFAQ: 'Preguntas',

    heroSub: 'Bienvenidos a Taiba Hut',
    heroTitle: 'Lujo Contemporáneo y Hospitalidad Genuina en Benslimane',
    heroDesc: 'Disfrute de obras maestras culinarias elaboradas con ingredientes locales frescos y selectos, dentro de un ambiente elegante y sofisticado ideal para usted y los suyos.',
    heroBtnMenu: 'Ver el Menú',
    heroBtnBook: 'Reservas de Mesa',
    heroBtnContact: 'Contacto',
    scrollDown: 'Descubre Más',

    aboutTitle: 'Nuestra Historia',
    aboutSub: 'Sobre Taiba Hut Restaurant & Café',
    aboutStoryTitle: 'Una Pasión por la Ofrenda Culinaria Perfecta y la Distinción',
    aboutStory: '"Taiba Hut" nace en Benslimane para brindar una experiencia gastronómica sin igual a comensales refinados, uniendo toques marroquíes honestos y alta cocina internacional de vanguardia. Cuidamos al extremo la procedencia de las granjas ecológicas de Benslimane.',
    aboutMissionTitle: 'Nuestra Misión',
    aboutMission: 'Asegurar una hospitalidad y un sabor superlativos mediante un estricto rigor gastronómico, materias primas puras y un servicio cortés del más alto calibre.',
    aboutValuesTitle: 'Valores',
    aboutValues: 'Generosidad pura, abastecimiento diario de productos frescos, impecable rigor sanitario y un empuje diario para elevar la cultura del café y de la mesa.',
    statExperience: 'Años de Entrega',
    statDishes: 'Platos de Autor',
    statStaff: 'Especialistas Culinarios',
    statHappyCustomers: 'Clientes Satisfechos',

    menuTitle: 'Viaje Epicúreo',
    menuSub: 'Examine Nuestra Carta de Delicias Seleccionadas',
    menuSearchPlh: 'Buscar mi plato predilecto...',
    menuAll: 'Todos',
    menuPriceMAD: 'MAD',

    specialsTitle: 'Sinfonía De Especiales',
    specialsSub: 'Las Platos Recomendados Creados Directamente por el Chef Ejecutivo',
    specialsPrev: 'Anterior',
    specialsNext: 'Siguiente',

    galleryTitle: 'Galería de Lujo',
    gallerySub: 'Instantáneas de Nuestra Hermosa Atmósfera y Platos Exquisitos',
    galleryAll: 'Todo',
    galleryInterior: 'Salas Interiores',
    galleryExterior: 'Terraza y Jardín Soleados',
    galleryFood: 'Gastronomía de Autor',
    galleryDrinks: 'Café de Especialidad',

    whyTitle: '¿Por Qué Elegirnos?',
    whySub: 'Los Secretos Detrás de Nuestro Destacado Sello Gastronómico',
    whyStaffTitle: 'Equipo Atento y Profesional',
    whyStaffDesc: 'Nuestros anfitriones le brindan una cordial bienvenida, asegurandole una estancia idílica de principio a fin.',
    whyServiceTitle: 'Servicio Cinco Estrellas',
    whyServiceDesc: 'Cada detalle de su servicio es atendido con máxima rapidez, cordialidad y pulcritud absoluta.',
    whyAtmosphereTitle: 'Ambiente Acogedor e Íntimo',
    whyAtmosphereDesc: 'Fusión de música acústica relajante, finos aromas campestres e iluminación cálida para su pleno bienestar.',
    whyInteriorTitle: 'Impecable Diseño de Interiores',
    whyInteriorDesc: 'Arquitectura vanguardista combinada con texturas rústicas de roble y plantas naturales exuberantes.',
    whyTerraceTitle: 'Espectacular Terraza Exterior',
    whyTerraceDesc: 'Disfrute de la brisa pura de los hermosos bosques de Benslimane en nuestra terraza soleada.',
    whyTakeawayTitle: 'Para Llevar de Premium',
    whyTakeawayDesc: 'Empaquetado ecológico e higiénico de primera que mantiene sus platos en óptimo estado de frescura.',
    whyDeliveryTitle: 'Entrega Veloz a Domicilio',
    whyDeliveryDesc: 'Cajas térmicas selladas que llevan sus platos crujientes y humeantes a todo Benslimane.',
    whyBrunchTitle: 'El Brunch Distinguido',
    whyBrunchDesc: 'Propuestas de fin de semana que fusionan desayunos gourmet tardíos con almuerzos ligeros de alta gama.',
    whyFamilyTitle: 'Excelente Opción Familiar',
    whyFamilyDesc: 'Amplas e íntimas mesas perfectas para comidas de fin de semana y tertulias familiares inolvidables.',

    reviewsTitle: 'Reseñas de Honor',
    reviewsSub: 'Lo que Nuestros Distinguidos Clientes Comparten de Taiba Hut',

    hoursTitle: 'Horarios de Bienvenida',
    hoursDays: 'Todos los Días de la Semana (Lunes - Domingo)',
    hoursTime: 'De 07:00 AM a 11:30 PM',

    locationTitle: 'Ubicación Premium',
    locationSub: 'Visítenos en el Corazón de la Sostenible y Verde Benslimane',
    locationAddress: 'Dirección Oficial',
    locationAddressVal: 'Taiba Hut Restaurant & Café, Centro de la Ciudad, Calle Al Salam, Benslimane, Marruecos',
    locationPhone: 'Línea Directa',
    locationEmail: 'Correo de la Dirección',

    reserveTitle: 'Reserva una Mesa',
    reserveSub: 'Asegure su Mesa Preferida de Forma Instantánea en Segundos',
    reserveName: 'Nombre Completo',
    reservePhone: 'Teléfono Móvil',
    reserveEmail: 'Correo Electrónico',
    reserveDate: 'Fecha Elegida',
    reserveTime: 'Hora de Llegada',
    reserveGuests: 'Número de Comensales',
    reserveMessage: 'Requerimientos Especiales (Opcional)',
    reserveBtn: 'Confirmar Mi Reserva Noblemente',
    reserveSuccessTitle: '¡Solicitud de Reserva Registrada!',
    reserveSuccessMsg: 'Muchísimas Gracias. Nuestro equipo de recepción le contactará por móvil o correo para certificar su reserva en pocos minutos.',
    reserveValidationErr: 'Por favor complete todos los datos para apartar su mesa correctamente.',

    faqTitle: 'Preguntas Frecuentes',
    faqSub: 'Toda Información Clave para Gozar de Nuestra Propuesta',

    contactTitle: 'Contacto Corporativo Directo',
    contactSub: 'Estamos a su entera disposición para cualquier propuesta, queja o sugerencia constructiva',
    contactName: 'Nombre Completo',
    contactEmail: 'Correo Electrónico',
    contactSubject: 'Asunto Central',
    contactMessage: 'Texto de su Mensaje',
    contactBtn: 'Enviar Comunicación Ahora',
    contactSuccess: '¡Estupendo! Su mensaje ha sido depositado y será respondido por nuestra gerencia a la brevedad.',

    footerDesc: 'El destino culinario más sofisticado de Benslimane, que entrelaza la calidez marroquí y la alta cocina global contemporánea.',
    footerQuickLinks: 'Navegación del Sitio',
    footerNewsletter: 'Suscripción al Círculo Privado',
    footerNewsletterPlh: 'Escriba su correo aquí...',
    footerNewsletterBtn: 'Unirme',
    footerRights: 'Todos los Derechos Reservados. Taiba Hut Restaurant & Café © 2026. Un Emblema de Lujo.'
  }
};

export const MENU_ITEMS: MenuItem[] = [
  // 1. Pizza (Category: Pizza)
  {
    id: 'pizza-1',
    name: {
      ar: 'بيتزا الكمأة البرية والبوراتا',
      en: 'Truffle & Creamy Burrata Pizza',
      fr: 'Pizza Truffe & Burrata Crémeuse',
      es: 'Pizza de Trufa y Burrata Cremosa'
    },
    description: {
      ar: 'عجينة مخمرة ببطء لمدّة 48 ساعة، تعلوها بوراتا طازجة، كمأة برية سوداء، وزيت زيتون بكر من بنسليمان.',
      en: 'Slow-fermented 48-hour sourdough base, topped with fresh burrata, wild black truffle shavings, and Benslimane olive oil.',
      fr: 'Pâte au levain fermentée 48h, burrata extra fraîche, éclats de truffe noire sauvage et filet d’huile d’olive bio.',
      es: 'Base de masa madre de 48 horas, burrata fresca, lascas de trufa negra silvestre y aceite de oliva local de Benslimane.'
    },
    price: 90,
    rating: 4.9,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?q=80&w=600&auto=format&fit=crop'
  },
  {
    id: 'pizza-2',
    name: {
      ar: 'بيتزا دجاج السنديان المدخن',
      en: 'Smoked Oak Chicken Pizza',
      fr: 'Pizza Poulet Fumé au Bois de Chêne',
      es: 'Pizza de Pollo Ahumado en Encina'
    },
    description: {
      ar: 'شرائح الدجاج المتبلة بالأعشاب الطازجة، الفلفل المشوي، الموزاريلا المذابة، وصلصة الباربكيو الخاصة.',
      en: 'Herb-marinated thin chicken breast, roasted bell peppers, fresh hand-torn mozzarella, and house craft BBQ drizzle.',
      fr: 'Blancs de poulet infusés aux herbes de montagne, poivrons rôtis, mozzarella filante et filet BBQ maison.',
      es: 'Pechuga de pollo marinada con hierbas locales, pimientos asados, mozzarella fresca y salsa barbacoa de la casa.'
    },
    price: 85,
    rating: 4.8,
    category: 'Pizza',
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?q=80&w=600&auto=format&fit=crop'
  },

  // 2. Tacos (Category: Tacos)
  {
    id: 'tacos-1',
    name: {
      ar: 'تاكو اللحم البقري المغربي الفاخر',
      en: 'Gourmet Slow-Braised Moroccan Beef Tacos',
      fr: 'Tacos Gourmet de Bœuf Braisé à la Marocaine',
      es: 'Tacos Gourmet de Ternera Braseada al Estilo Marroquí'
    },
    description: {
      ar: 'ثلاث قطع من أوراق التاكو الطرية محشوة بلحم بقري مطبوخ ببطء مع التوابل المغربية الفاخرة، البصل المكرمل وجبنة فيتا.',
      en: 'Three soft wheat tortillas loaded with 8-hour slow-cooked shredded beef, caramelized onions, fresh coriander, and local feta accent.',
      fr: 'Trio de tortillas de blé garnies dâ€™un effiloché de bœuf confit 8h aux épices nobles, oignons caramélisés et coriandre frite.',
      es: 'Trío de tortillas de trigo rellenas de ternera desmechada a fuego lento de 8 horas, cebollas caramelizadas y un toque de feta.'
    },
    price: 75,
    rating: 4.9,
    category: 'Tacos',
    image: 'https://images.unsplash.com/photo-1551504734-5ee1c4a1479b?q=80&w=600&auto=format&fit=crop',
    isSpecial: true
  },

  // 3. Chicken (Category: Chicken)
  {
    id: 'chicken-1',
    name: {
      ar: 'دجاج مغربي من مزارع الغابة بلدي',
      en: 'Free-Range Forest Herb Roast Chicken',
      fr: 'Coquelet Fermier Rôti aux Herbes de Benslimane',
      es: 'Pollo de Corral Rostizado con Hierbas del Bosque'
    },
    description: {
      ar: 'نصف دجاجة برية متبلة بخلطة الأعشاب الحصرية من غابة بنسليمان، تقدم مشوية مع خضروات موسمية وليمون مخلل.',
      en: 'Half free-range country chicken slow-roasted with forest thyme, rosemary and lemon, served alongside farm roasted vegetables.',
      fr: 'Demi-coquelet fermier rôti lentement au romarin sauvage, ail confit et olives vertes fraîches, garni de légumes de saison.',
      es: 'Medio pollo de campo asado a la leña con tomillo y romero del bosque, servido con hortalizas de temporada seleccionadas.'
    },
    price: 95,
    rating: 4.9,
    category: 'Chicken',
    image: 'https://images.unsplash.com/photo-1598515214211-89d3c73ae83b?q=80&w=600&auto=format&fit=crop',
    isSpecial: true
  },

  // 4. Salads (Category: Salads)
  {
    id: 'salad-1',
    name: {
      ar: 'سلطة الأفوكادو وجبن الماعز العضوي',
      en: 'Avocado, Walnut & Organic Goat Cheese Salad',
      fr: 'Salade d’Avocat, Noix & Chèvre Frais Bio',
      es: 'Ensalada de Aguacate, Nueces y Queso de Cabra Bio'
    },
    description: {
      ar: 'مزيج من أوراق الجرجير، الأفوكادو الطازج، الجوز المحمص، جبن ماعز بلدي من جبال بنسليمان، وصلصة الرمان العضوي.',
      en: 'Baby arugula leaves, ripe avocado, toasted walnuts, organic goat cheese rounds, drizzled with an organic pomegranate vinaigrette.',
      fr: 'Jeunes feuilles de roquette, avocats fondants, noix grillées, ronds de chèvre de bergeries locales et réduction fine de grenade.',
      es: 'Hojas tiernas de rúcula, aguacate maduro, nueces tostadas, rulos de queso de cabra artesano y vinagreta de granada.'
    },
    price: 60,
    rating: 4.7,
    category: 'Salads',
    image: 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?q=80&w=600&auto=format&fit=crop'
  },

  // 5. Sandwiches (Category: Sandwiches)
  {
    id: 'sandwich-1',
    name: {
      ar: 'كلوب ساندوتش الديك الرومي الفاخر',
      en: 'Le Club de Taiba Hut Premium',
      fr: 'Club Sandwich Club Prestige au Dinde Fumé',
      es: 'Club Sándwich Premium de Pavo'
    },
    description: {
      ar: 'شرائح خبز الحبوب المحمصة، دجاج مشوي، صدر ديك رومي مدخن، بيض بلدي، طماطم مقرمشة ومايونيز بالثوم والأعشاب.',
      en: 'Three layers of toasted artisanal whole wheat, grilled chicken, premium smoked turkey ham, local organic egg, fresh tomatoes, and garlic-herb aioli.',
      fr: 'Pain de campagne artisanal toasté, blancs grillés, émincé de dinde fumée, œuf bio, tomates fraîches et filet de mayonnaise cajun.',
      es: 'Tres capas de pan artesanal tostado, pollo a la plancha, pavo ahumado premium, huevo de corral, tomates frescos y alioli.'
    },
    price: 70,
    rating: 4.8,
    category: 'Sandwiches',
    image: 'https://images.unsplash.com/photo-1567137459523-eff8d61dd796?q=80&w=600&auto=format&fit=crop'
  },

  // 6. Meat Dishes (Category: Meat Dishes)
  {
    id: 'meat-1',
    name: {
      ar: 'ريش لحم غنم مشوية على الفحم',
      en: 'Oak-Charcoal Grilled Lamb Chops',
      fr: 'Côtelettes d’Agneau Grillées au Charbon de Bois',
      es: 'Chuletas de Cordero a la Brasa de Encina'
    },
    description: {
      ar: 'قطع من لحم الغنم البلدي الطري المشوي على الفحم، متبلة بالملح الصخري، الكامون والزعتر الجبلي، تقدم مع بطاطس مقرمشة.',
      en: 'Prime cuts of tender local mountain lamb chops grilled over oak-coals, spiked with rock salt and mountain herbs, served with skin-on rustic wedges.',
      fr: 'Côtelette d’agneau tendre grillée au feu de bois, assaisonnée de gros sel et de thym sauvage, servie avec frites rustiques croustillantes.',
      es: 'Cortes seleccionados de cordero local asados al carbón, sazonados con sal gorda y tomillo de monte, servidos con gajos rústicos.'
    },
    price: 100,
    rating: 4.95,
    category: 'Meat Dishes',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=600&auto=format&fit=crop',
    isSpecial: true
  },

  // 7. Pastries (Category: Pastries)
  {
    id: 'pastry-1',
    name: {
      ar: 'كرواسون الزبدة الفرنسية الفاخر باللوز',
      en: 'AOP French Butter Almond Croissant',
      fr: 'Croissant aux Amandes Pur Beurre AOP',
      es: 'Cruasán de Mantequilla Francesa AOP con Almendras'
    },
    description: {
      ar: 'عجينة مورقة هشة زبدية تحضر يومياً في مخبزنا، غنية بعجينة اللوز اللذيذة واللوز المقرمش المحمص.',
      en: 'Flaky multi-layered pastry rolled with premium AOP butter, filled with sweet almond frangipane, topped with sliced toasted almonds.',
      fr: 'Pâte feuilletée croustillante, beurre français de baratte AOP, garnie d’une crème d’amandes onctueuse et saupoudrée d’amandes effilées.',
      es: 'Masa de hojaldre crujiente y aireada con mantequilla pura, rellena de crema de almendras y cubierta de almendras tostadas.'
    },
    price: 50,
    rating: 4.85,
    category: 'Pastries',
    image: 'https://images.unsplash.com/photo-1555507036-ab1f4038808a?q=80&w=600&auto=format&fit=crop'
  },

  // 8. Cakes (Category: Cakes)
  {
    id: 'cake-1',
    name: {
      ar: 'كعكة الشوكولاتة والكراميل المملح',
      en: 'Warm Salted Caramel Fondant Cake',
      fr: 'Gâteau Coulant Chocolat Noir & Caramel Salé',
      es: 'Tarta de Chocolate Belga y Caramelo Salado'
    },
    description: {
      ar: 'كعكة دافئة من الشوكولاتة البلجيكية الغنية بنسبة 70%، تحتوي على قلب سائل من الكراميل المملح، تقدم مع آيس كريم فانيليا.',
      en: 'Rich 70% dark Belgian chocolate warm cake with a molten lava core of salted cream caramel, paired with premium vanilla bean gelato.',
      fr: 'Moelleux artisanal au chocolat belge noir intense, cœur coulant au caramel d’Isigny, accompagné d’une boule de glace vanille Bourbon.',
      es: 'Pastel tibio de chocolate negro belga con núcleo fluido de caramelo salado, acompañado de helado de vainilla en rama.'
    },
    price: 65,
    rating: 4.9,
    category: 'Cakes',
    image: 'https://images.unsplash.com/photo-1578985545062-69928b1d9587?q=80&w=600&auto=format&fit=crop'
  },

  // 9. Crepes (Category: Crepes)
  {
    id: 'crepe-1',
    name: {
      ar: 'كريب عسل بنسليمان العضوي والموز',
      en: 'Benslimane Forest Honey & Fig Crepe',
      fr: 'Crêpe Fine au Miel de Thym de Benslimane & Bananes',
      es: 'Crepa con Miel de Tomillo de Benslimane y Plátano'
    },
    description: {
      ar: 'كريب رقيق من الدقيق الفرنسي يحضر على اللحظة، يعلوه عسل السدر والنحل الحر العضوي المستخلص من غابات بنسليمان والمورق الطازج.',
      en: 'Exquisite paper-thin crepe folded to order, topped with golden wild forest thyme honey from regional apiaries, and fresh banana slices.',
      fr: 'Fine crêpe d’antan, nappée d’un miel de forêt brut récolté dans les collines de Benslimane, tranches de bananes et éclats de noix.',
      es: 'Fina crepa artesanal elaborada al momento, rociada con miel dorada de los bosques de Benslimane y rodajas de plátano.'
    },
    price: 55,
    rating: 4.8,
    category: 'Crepes',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=600&auto=format&fit=crop'
  },

  // 10. Sausages (Category: Sausages)
  {
    id: 'sausage-1',
    name: {
      ar: 'نقانق ريفية مشوية بالأعشاب',
      en: 'Gourmet Wood-Fired Herb Sausages',
      fr: 'Saucisses Artisanales Grillées aux Herbes du Bois',
      es: 'Salchichas de Campo Asadas con Hierbas Aromáticas'
    },
    description: {
      ar: 'نقانق لحم بقري بلدية معدة بالطريقة الحرفية مع توابل ممتازة، تقدم مشوية على الفحم مع خردل ديجون والخضار المخللة.',
      en: 'Coarse-ground local spiced beef sausages crafted by master butchers, charred on oak fire, served with whole-grain Dijon mustard.',
      fr: 'Saucisses de bœuf de pays hachées grossièrement aux herbes forestières, dorées au feu de bois, moutarde fine de Dijon.',
      es: 'Salchichas artesanas de ternera picada a mano con tomillo y romero, asadas en parrilla de encina, servidas con mostaza Dijon.'
    },
    price: 65,
    rating: 4.65,
    category: 'Sausages',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=600&auto=format&fit=crop'
  },

  // 11. Breakfast (Category: Breakfast)
  {
    id: 'breakfast-1',
    name: {
      ar: 'فطور طيبة البلدي الفاخر',
      en: 'Taiba Royal Country Breakfast',
      fr: 'Petit-Déjeuner Royal Beldi Taiba',
      es: 'Desayuno Real Marroquí Beldi Taiba'
    },
    description: {
      ar: 'فطور متكامل يشمل بيض بلدي مطبوخ في طاجين فخاري، زيت زيتون بكر، عسل حر، سمن بري، المسمن الطازج، خبز الفرن البلدي، كرتون أملو، مع ابريق الشاي بالنعناع.',
      en: 'Ultimate Moroccan breakfast feast: organic tagine eggs, extra virgin olive oil, wild mountain honey, artisan amlou almond dip, fresh msemen pancakes, baked flatbread, and hot mint tea.',
      fr: 'Le festin du matin : œufs bio en tajine de terre cuite, huile d’olive extra, miel de thym sauvage, amlou artisanal d’argan, crêpes msemen dorées, pain de campagne chaud et thé à la menthe.',
      es: 'Magnífico banquete matutino: huevos ecológicos en tajine de barro, aceite de oliva virgen, miel de tomillo silvestre, amlou artesanal, crepas msemen, pan caliente y té de menta.'
    },
    price: 70,
    rating: 4.98,
    category: 'Breakfast',
    image: 'https://images.unsplash.com/photo-1525351484163-7529414344d8?q=80&w=600&auto=format&fit=crop',
    isSpecial: true
  },

  // 12. Lunch (Category: Lunch)
  {
    id: 'lunch-1',
    name: {
      ar: 'طاجين لحم الغنم ببرقوق بنسليمان',
      en: 'Benslimane Slow-Cooked Lamb Tagine',
      fr: 'Tajine d’Agneau aux Pruneaux de Benslimane',
      es: 'Tajine de Cordero con Ciruelas de Benslimane'
    },
    description: {
      ar: 'قطع من كتف الغنم البلدي تطهى ببطء لعدة ساعات في طاجين فخاري مع المرق المكرمل، يعلوها البرقوق المنقوع في القرفة واللوز المحمص.',
      en: 'Local prime lamb shoulder pieces simmered for 4 hours with sweet caramelized jus, soft poached cinnamon plums, and crisp slivered almonds.',
      fr: 'Tranches d’épaule d’agneau mitonnées de longues heures aux oignons confits, sésame grillé et pruneaux parfumés à la cannelle.',
      es: 'Trozos de paletilla de cordero cocinados a fuego lento durante 4 horas con cebollas confitadas, ciruelas a la canela y almendras doradas.'
    },
    price: 98,
    rating: 4.96,
    category: 'Lunch',
    image: 'https://images.unsplash.com/photo-1541518763669-27fef04b14ea?q=80&w=600&auto=format&fit=crop',
    isSpecial: true
  },

  // 13. Dinner (Category: Dinner)
  {
    id: 'dinner-1',
    name: {
      ar: 'باستا القمر البولونيز الحرفية',
      en: 'Luxury Artisanal Bolognese Paccheri',
      fr: 'Paccheri Maison au Ragoût de Bœuf & parmesan',
      es: 'Paccheri de Ternera Braseada al Queso Parmesano'
    },
    description: {
      ar: 'مكرونة فاخرة محضرة يدوياً، مطهوة ببطء مع رغوة صلصة الطماطم الصقلية ولحم العجل البقري المفروم وبشر بارميجيانو ريجانو.',
      en: 'Handmade wide pasta tossed in rich slow-simmered bolognese reduction of farm veal, organic herbs, topped with aged Parmigiano shavings.',
      fr: 'Pâtes larges artisanales enveloppées d’un ragoût de veau réconfortant mijoté au chianti, basilic frais et éclats de vieux Parmigiano.',
      es: 'Pasta ancha artesana salteada con ragú de ternera cocinado a fuego lento con hierbas, cubierto de lascas de parmesano curado.'
    },
    price: 85,
    rating: 4.88,
    category: 'Dinner',
    image: 'https://images.unsplash.com/photo-1563379091339-03b21ab4a4f8?q=80&w=600&auto=format&fit=crop'
  },

  // 14. Drinks (Category: Drinks)
  {
    id: 'drink-1',
    name: {
      ar: 'موهيتو النعناع والليمون البري',
      en: 'Fresh Forest-Mint & Lime Mojito',
      fr: 'Mojito Glacé à la Menthe & Citron Vert',
      es: 'Mojito Helado de Menta Silvestre y Lima'
    },
    description: {
      ar: 'شراب منعش وبارد يحضر من النعناع البلدي المزروع محلياً، عصير الليمون المنعش، الصودا الفوارة، ورقائق الثلج الفاخرة.',
      en: 'Ultra-cooling fizzy tall cocktail of muddled local peppermint leaves, fresh squeezed Key limes, sparkling water, and shaved crystalline ice.',
      fr: 'Cocktail rafraîchissant mêlant de jeunes feuilles de menthe broyées, jus frais de citron vert bio de saison, trait de soda et glace pilée.',
      es: 'Cóctel refrescante elaborado con hojas frescas de menta local prensadas, zumo exprimidor de lima bio, soda y hielo picado.'
    },
    price: 50,
    rating: 4.75,
    category: 'Drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=600&auto=format&fit=crop'
  },

  // 15. Coffee (Category: Coffee)
  {
    id: 'coffee-1',
    name: {
      ar: 'سبانيش لاتي بالهيل والعسل الدافئ',
      en: 'Premium Saffron & Honey Spanish Latte',
      fr: 'Spanish Latte Signature au Miel & Safran',
      es: 'Latte Español de la Casa con Azafrán y Miel'
    },
    description: {
      ar: 'إسبريسو غني مضغوط من حبوب أرابيكا الفاخرة 100%، يمزج مع حليب كريمي دافئ، عسل عضوي ولمسة فاخرة من خيوط الزعفران الحر.',
      en: 'Rich double espresso of specialty Arabica beans blended with micro-foamed sweet milk, organic regional honey, and a touch of saffron threads.',
      fr: 'Double espresso pure origine arabica, émulsion crémeuse de lait condensé, miel bio de Benslimane et pointe de safran pur du Taliouine.',
      es: 'Doble espresso de granos arabica selectos emulsionado con leche evaporada, miel de Benslimane y un toque de azafrán puro.'
    },
    price: 50,
    rating: 4.97,
    category: 'Coffee',
    image: 'https://images.unsplash.com/photo-1541167760496-1628856ab772?q=80&w=600&auto=format&fit=crop',
    isSpecial: true
  }
];

export const GALLERY_ITEMS: GalleryItem[] = [
  {
    id: 'gal-1',
    title: {
      ar: 'الصالون الداخلي الدافئ واللمسات الفاخرة',
      en: 'The Cozy Indoor Saloon with Luxurious Touches',
      fr: 'Le Salon Intérieur Chaleureux aux Détails de Prestige',
      es: 'La Elegante Sala Interior con Detalles de Madera'
    },
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1554118811-1e0d58224f24?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-2',
    title: {
      ar: 'الشرفة الخارجية المحاطة بأشجار الصنوبر والزهور',
      en: 'The Scenic Outdoor Terrace Framed with Pine & Flowers',
      fr: 'Notre Terrasse Extérieure Bordée de Pins et de Fleurs',
      es: 'Nuestra Terraza Exterior rodeada de Flores y Pinos'
    },
    category: 'exterior',
    image: 'https://images.unsplash.com/photo-1533777857889-4be7c70b33f7?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-3',
    title: {
      ar: 'طهي كتف الخروف ببطء على طريقة طهاة طيبة',
      en: 'Handcrafted Lamb Crown Cooking',
      fr: 'Tajine d’Agneau Traditionnel Cuit Doucement',
      es: 'Tajine Tradicional de Cordero al Fuego Lento'
    },
    category: 'food',
    image: 'https://images.unsplash.com/photo-1544025162-d76694265947?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-4',
    title: {
      ar: 'إسبريسو طيبة الطازج المحضر بحرفية عالية',
      en: 'Artisanal Double Espresso Pouring',
      fr: 'Extraction de Notre Espresso d’Origine Unique',
      es: 'Extracción de Nuestro Exclusivo Café Espresso'
    },
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-5',
    title: {
      ar: 'مدخل المطعم الأنيق والحديقة الخارجية المصغرة',
      en: 'The Elegant Entrance and Garden Walkway',
      fr: 'Entrée d’Exception et Allée Paysagère Verte',
      es: 'Lujoso Recibidor Principal y Sendero Ajardinado'
    },
    category: 'exterior',
    image: 'https://images.unsplash.com/photo-1481833761820-27da097f5644?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-6',
    title: {
      ar: 'علبة الكريب طيبة الذهبية المحضرة أمام الزائر',
      en: 'Symphony Sweet Gold Crepe Prepped in Front of Guests',
      fr: 'Symphonie Sucrée de Notre Crêpe au Chocolat Belge',
      es: 'Sinfonía Dulce de Nuestra Crepa de Chocolate Belga'
    },
    category: 'food',
    image: 'https://images.unsplash.com/photo-1519676867240-f03562e64548?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-7',
    title: {
      ar: 'ركن البار ورائحة القمح والشعير الطازج والقهوة المتطايرة',
      en: 'The Specialty Bar Coated in Warm Lighting',
      fr: 'La Zone Bar à Café Infusée de Lumière Chaude',
      es: 'La Barra de Café Barnizada en Luces Cálidas'
    },
    category: 'interior',
    image: 'https://images.unsplash.com/photo-1445116572660-236099ec97a0?q=80&w=800&auto=format&fit=crop'
  },
  {
    id: 'gal-8',
    title: {
      ar: 'كوكتيل الفواكه الاستوائية البارد بنكهة البابايا',
      en: 'Tropical Cooling Infusions With Papaya Zest',
      fr: 'Infusions Glacées Tropicales Accompagnées de Zestes',
      es: 'Infusiones Heladas Tropicales con Ralladuras de Lima'
    },
    category: 'drinks',
    image: 'https://images.unsplash.com/photo-1513558161293-cdaf765ed2fd?q=80&w=800&auto=format&fit=crop'
  }
];

export const REVIEWS: Review[] = [
  {
    id: 'rev-1',
    name: {
      ar: 'أنس المدني',
      en: 'Anas El Madani',
      fr: 'Anas El Madani',
      es: 'Anas El Madani'
    },
    role: {
      ar: 'ناقد طعام ومقيم معتمد',
      en: 'Certified Culinary Critic',
      fr: 'Critique Gastronomique Certifié',
      es: 'Crítico Gastronómico Certificado'
    },
    comment: {
      ar: 'مكان رائع بأتم معنى الكلمة. قمت بتجربة فطور طيبة الملكي وكان تجربة مغربية أصيلة من الطراز الرفيع. معاملة طاقم العمل ممتازة وجو بنسليمان العليل يعطي رونقاً آخراً للشرفة الخارجية. أوصي به بشدة!',
      en: 'An absolutely outstanding culinary temple in Benslimane. The Royal Beldi breakfast is incredibly generous, super fresh, and served with true Moroccan warmth. High-class service and a gorgeous garden vibe.',
      fr: 'Un temple de la gastronomie d’exception à Benslimane. Le petit-déjeuner Royal Beldi est une pure merveille de fraîcheur, servi avec le grand sourire marocain. Terrasse majestueuse arborée.',
      es: 'Un templo absoluto del buen comer en Benslimane. El desayuno Real Marroquí es increíblemente generoso, selecto y servido con pura cordialidad. Una terraza preciosa y arbolada.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'rev-2',
    name: {
      ar: 'ماريا فرانسوا',
      en: 'Marie Françoise',
      fr: 'Marie Françoise',
      es: 'Marie Françoise'
    },
    role: {
      ar: 'سائحة فرنسية مهتمة بالسفر والطبيعة',
      en: 'French Travel Blogger',
      fr: 'Blogueuse Voyage Française',
      es: 'Bloguera de Viajes Francesa'
    },
    comment: {
      ar: 'أفضل مقهى ومطعم زرته في بنسليمان. النظافة رائعة، الديكورات راقية وهادئة جداً. طلبت بيتزا البوراتا بالكمأة وكانت عجيبتاً وطرية جداً. قهوة الماشي سريعة ولذيذة. تجربة فريدة!',
      en: 'Simply the finest restaurant-café in the green province. Exceptional cleanliness, warm wooden architecture, and the Truffle Burrata Pizza was on par with Napoli gourmet pizzerias! Highly professional.',
      fr: 'Tout simplement le meilleur restaurant-café de la région verte. Propreté royale, architecture boisée chaleureuse, et la Pizza Truffe Burrata rivalise avec de grandes adresses napolitaines. Fabuleux.',
      es: 'Sencillamente el mejor restaurante-café de la provincia verde. Limpieza impecable, arquitectura de roble acogedora y la Pizza de Trufa y Burrata es fantástica. Altamente recomendable.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?q=80&w=150&auto=format&fit=crop'
  },
  {
    id: 'rev-3',
    name: {
      ar: 'أحمد السغروشني',
      en: 'Ahmed Seghrouchni',
      fr: 'Ahmed Seghrouchni',
      es: 'Ahmed Seghrouchni'
    },
    role: {
      ar: 'مهندس ورائد أعمال محلي',
      en: 'Local Tech Architect & Entrepreneur',
      fr: 'Architecte en Technologie & Client Fidèle',
      es: 'Arquitecto Tecnológico e Inversor Local'
    },
    comment: {
      ar: 'مطعمي العائلي المفضل في بنسليمان. نهرب إليه في نهاية الأسبوع حيث الهدوء والجو الأخاذ. طاجين لحم الغنم بالبرقوق لا يعلى عليه ومستوى الخدمة دائماً ثابت في قمة الرقي. دمت فخراً لبنسليمان.',
      en: 'Our favorite family destination in Benslimane. We love visiting on weekends for the unmatched forest breeze. The Lamb Tagine with regional plums is a masterpiece of slow-cooking. Essential stop!',
      fr: 'Notre destination de famille absolue. Nous adorons l’air pur forestier en weekend. Le Tajine d’Agneau aux pruneaux est un délice divin de mijotage lent. La perfection de bout en bout.',
      es: 'Nuestro destino familiar por excelencia. Nos encanta la brisa pura del bosque los fines de semana. El Tajine de Cordero con cirullas es un hito de cocción lenta impecable.'
    },
    rating: 5,
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?q=80&w=150&auto=format&fit=crop'
  }
];

export const FAQ_ITEMS: FAQItem[] = [
  {
    id: 'faq-1',
    category: 'booking',
    question: {
      ar: 'هل الحجز الإلكتروني المسبق ضروري في طيبة هت؟',
      en: 'Is advance table booking mandatory at Taiba Hut?',
      fr: 'Est-il obligatoire de réserver une table à l’avance chez Taiba Hut ?',
      es: '¿Es obligatorio reservar mesa por adelantado en Taiba Hut?'
    },
    answer: {
      ar: 'الحجز المسبق ليس إجبارياً، حيث نسعد دائماً باستقبالكم وتوفير الطاولة فور وصولكم. ولكن في نهايات الأسابيع والعطل الوطنية، نوصي بالحجز مسبقاً عبر موقعنا لضمان توفير طاولتكم المفضلة المطلة على الحديقة.',
      en: 'Advance booking is not mandatory, we are always eager to welcome walk-ins. However, for weekends, holidays, and high-season dinners, we strongly recommend booking in advance via our website to secure your preferred terrace table.',
      fr: 'La réservation n’est pas obligatoire, nous vous accueillons avec plaisir. Cependant, pour les weekends et les dîners de haute saison, nous vous suggérons de réserver en ligne afin de garantir votre table favorite côté terrasse.',
      es: 'La reserva no es obligatoria, siempre será bienvenido de forma espontánea. Sin embargo, para fines de semana o veladas concurridas, le recomendamos reservar online para asegurar su rincón preferido en la terraza.'
    }
  },
  {
    id: 'faq-2',
    category: 'hours',
    question: {
      ar: 'ما هي مواعيد العمل والإغلاق الرسمية بمطعم طيبة هت؟',
      en: 'What are the official opening and closing hours of Taiba Hut?',
      fr: 'Quelles sont les heures d’ouverture et de fermeture de Taiba Hut ?',
      es: '¿Cuáles son los horarios oficiales de apertura y cierre de Taiba Hut?'
    },
    answer: {
      ar: 'نحن مفتوحون لخدمتكم طيلة أيام الأسبوع (من الإثنين إلى الأحد) دون انقطاع، من الساعة 07:00 صباحاً لاستقبالكم بالفطور الساخن، وحتى الساعة 11:30 ليلاً حيث نغلق أبواب المطبخ.',
      en: 'We are delighted to serve you seven days a week (Monday to Sunday) without interruption, starting at 07:00 AM for warm, premium breakfast, and locking our kitchen doors at 11:30 PM.',
      fr: 'Nous sommes ouverts pour vous servir sept jours sur sept (du lundi au dimanche) de 07h00 du matin pour un petit-déjeuner faste, jusqu’à 23h30 pour la fermeture finale de notre cuisine.',
      es: 'Con sumo gusto le atendemos los siete días de la semana (de lunes a domingo) de 07:00 AM para deliciosos desayunos, hasta las 11:30 PM para el cierre de servicios.'
    }
  },
  {
    id: 'faq-3',
    category: 'delivery',
    question: {
      ar: 'هل تتوفر لديكم خدمة التوصيل المنزلي، وما هي المناطق المشمولة بمدينة بنسليمان؟',
      en: 'Do you offer home delivery, and which areas in Benslimane do you cover?',
      fr: 'Proposez-vous la livraison à domicile et quelles zones de Benslimane couvrez-vous ?',
      es: '¿Ofrecen servicio de reparto a domicilio y qué zonas de Benslimane abarcan?'
    },
    answer: {
      ar: 'نعم، نوفر خدمة التوصيل المنزلي السريع بشتى أحياء مدينة بنسليمان (حي السلام، لالة مريم، الفرح، النرجس، وسط المدينة والمناطق المحيطة بها). نقوم بالتغليف الصحي الفاخر لضمان وصول المأكولات بحالة ممتازة وساخنة.',
      en: 'Yes! We offer ultra-fast home delivery across all neighborhoods of Benslimane (Salam, Lalla Maryem, El Farah, El Narjiss, City Center, and closest surroundings). All orders are sealed in thermal containers to keep them pristine.',
      fr: 'Oui, nous proposons un service de livraison express sur l’ensemble des quartiers de Benslimane. Nos emballages thermiques maintiennent vos saveurs rigoureusement chaudes et croustillantes.',
      es: '¡Sí! Brindamos reparto a domicilio exprés en todos los barrios de Benslimane. Nuestros pedidos viajan sellados en cajas térmicas de primera calidad para conservar su calor y textura crujiente.'
    }
  },
  {
    id: 'faq-4',
    category: 'menu',
    question: {
      ar: 'هل توجد خيارات طعام مخصصة للأطفال وللنباتيين في قائمتكم الموقرة؟',
      en: 'Are there specific kid-friendly or vegetarian dishes on your menu?',
      fr: 'Proposez-vous des options adaptées aux enfants et aux végétariens ?',
      es: '¿Se contemplan platos especiales para niños y alternativas vegetarianas?'
    },
    answer: {
      ar: 'بكل تأكيد! نحن نوفر باقة رائعة من السلطات الطازجة والبيتزا والمعكرونة الإيطالية الخالية من اللحوم للنباتيين، إلى جانب وجبات برغر مصغرة، بطاطس مقرمشة وكرواسون بحجم ملائم يحبها الأطفال ويفضلونها.',
      en: 'Absolutely. We offer a gorgeous selection of fresh green salads, wood-fired vegetarian pizzas, and meatless artisanal pasta, alongside kid-friendly portions of slider-size mini burgers, toasted croissants, and sweet crepes they adore.',
      fr: 'Absolument ! Notre menu comprend de somptueuses salades bio, des pizzas au feu de bois végétariennes et des pâtes faites maison sans viande, ainsi qu’une sélection de mini-portions et crêpes sucrées plébiscitées par les enfants.',
      es: '¡Por supuesto! Nuestra carta cuenta con ensaladas frescas, pizzas vegetarianas al horno de leña y pasta artesana sin carne, así como porciones adaptadas para niños con minihamburguesas y crepas dulces.'
    }
  }
];
