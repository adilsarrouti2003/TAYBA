export type Language = 'ar' | 'en' | 'fr' | 'es';

export interface TranslationSet {
  navHome: string;
  navAbout: string;
  navMenu: string;
  navSpecials: string;
  navGallery: string;
  navWhyUs: string;
  navReviews: string;
  navHours: string;
  navReservation: string;
  navContact: string;
  navFAQ: string;
  
  heroSub: string;
  heroTitle: string;
  heroDesc: string;
  heroBtnMenu: string;
  heroBtnBook: string;
  heroBtnContact: string;
  scrollDown: string;

  aboutTitle: string;
  aboutSub: string;
  aboutStoryTitle: string;
  aboutStory: string;
  aboutMissionTitle: string;
  aboutMission: string;
  aboutValuesTitle: string;
  aboutValues: string;
  statExperience: string;
  statDishes: string;
  statStaff: string;
  statHappyCustomers: string;

  menuTitle: string;
  menuSub: string;
  menuSearchPlh: string;
  menuAll: string;
  menuPriceMAD: string;

  specialsTitle: string;
  specialsSub: string;
  specialsPrev: string;
  specialsNext: string;

  galleryTitle: string;
  gallerySub: string;
  galleryAll: string;
  galleryInterior: string;
  galleryExterior: string;
  galleryFood: string;
  galleryDrinks: string;

  whyTitle: string;
  whySub: string;
  whyStaffTitle: string;
  whyStaffDesc: string;
  whyServiceTitle: string;
  whyServiceDesc: string;
  whyAtmosphereTitle: string;
  whyAtmosphereDesc: string;
  whyInteriorTitle: string;
  whyInteriorDesc: string;
  whyTerraceTitle: string;
  whyTerraceDesc: string;
  whyTakeawayTitle: string;
  whyTakeawayDesc: string;
  whyDeliveryTitle: string;
  whyDeliveryDesc: string;
  whyBrunchTitle: string;
  whyBrunchDesc: string;
  whyFamilyTitle: string;
  whyFamilyDesc: string;

  reviewsTitle: string;
  reviewsSub: string;

  hoursTitle: string;
  hoursDays: string;
  hoursTime: string;

  locationTitle: string;
  locationSub: string;
  locationAddress: string;
  locationAddressVal: string;
  locationPhone: string;
  locationEmail: string;

  reserveTitle: string;
  reserveSub: string;
  reserveName: string;
  reservePhone: string;
  reserveEmail: string;
  reserveDate: string;
  reserveTime: string;
  reserveGuests: string;
  reserveMessage: string;
  reserveBtn: string;
  reserveSuccessTitle: string;
  reserveSuccessMsg: string;
  reserveValidationErr: string;

  faqTitle: string;
  faqSub: string;

  contactTitle: string;
  contactSub: string;
  contactName: string;
  contactEmail: string;
  contactSubject: string;
  contactMessage: string;
  contactBtn: string;
  contactSuccess: string;

  footerDesc: string;
  footerQuickLinks: string;
  footerNewsletter: string;
  footerNewsletterPlh: string;
  footerNewsletterBtn: string;
  footerRights: string;
}

export interface MenuItem {
  id: string;
  name: Record<Language, string>;
  description: Record<Language, string>;
  price: number;
  rating: number;
  category: string;
  image: string;
  isSpecial?: boolean;
}

export interface Review {
  id: string;
  name: Record<Language, string>;
  role: Record<Language, string>;
  comment: Record<Language, string>;
  rating: number;
  avatar: string;
}

export interface FAQItem {
  id: string;
  question: Record<Language, string>;
  answer: Record<Language, string>;
  category: 'booking' | 'hours' | 'delivery' | 'menu';
}

export interface GalleryItem {
  id: string;
  title: Record<Language, string>;
  category: 'interior' | 'exterior' | 'food' | 'drinks';
  image: string;
}
