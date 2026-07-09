import i18next from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ar: {
    translation: {
      appName: 'بوصال',
      contactUs: 'تواصل معنا الآن',
      hero: {
        eyebrow: 'نبني أحلامك',
        heading: 'عقارات في السعودية: مثالية للسكن والاستثمار',
        explore: 'استعرض جميع عقاراتنا',
        catalog: 'تحميل الكتالوج',
      },
      navbar: {
  Home: "الرئيسية",
  Properties: "العقارات",
  Gallery: "المعرض",
  Contact: "اتصل بنا",
},
      marquee: 'بدفعة أولى من 10% • بدون فوائد • خطة تقسيط 5 سنوات •',
      portfolio: {
        title: 'استكشف مجموعة عقاراتنا',
        apartments: 'شقق',
        villas: 'فلل',
        forRent: 'للإيجار',
        card1: 'أبراج بوصال السكنية',
        card2: 'شقق بإطلالة على الرياض',
      },
      galleryMap: {
        cardTitle: 'أبراج بوصال السكنية',
        findOnMap: 'ابحث على الخريطة',
        cta1: 'لا تفوّت العروض الحصرية!',
        cta2: 'تابعنا على مواقع التواصل الاجتماعي',
      },
      about: {
        text: 'في بوصال العقارية، نقدم أكثر من خدمة عقارية؛ نقدم تجربة استثنائية مصممة لتلبية احتياجاتك وتجاوز توقعاتك.',
        team: 'تعرف على فريقنا المحترف',
        stat1Num: '70+',
        stat1Label: 'صفقة ناجحة شهرياً',
        stat2Num: '68%',
        stat2Label: 'نسبة رضا العملاء',
        stat3Num: '350',
        stat3Label: 'عقاراً مميزاً جاهزاً للاختيار',
        consultTitle: 'عرض خاص',
        consultBody: 'احجز استشارتك مع خبرائنا',
        tagline: 'نصلك بعقارك المستقبلي بذكاء',
      },
      process: {
        title: 'مسارك نحو التملك الذكي',
        step1: 'دفعة أولى 10%',
        step2: 'تقسيط 5 سنوات، بدون فوائد',
        step3: 'دخل إيجاري ~15%',
      },
      whyUs: {
        title: 'لماذا تتفوق السعودية؟',
        diversityTitle: 'التنوع',
        diversityBody: 'بيئة عقارية متنامية تجمع مستثمرين من مختلف أنحاء العالم.',
        safetyTitle: 'الأمان',
        safetyBody: 'تصنّف المملكة من بين الدول الأكثر أماناً على مستوى العالم.',
        currencyTitle: 'عملة مستقرة',
        currencyBody: 'الريال السعودي مرتبط بالدولار منذ عقود، بثبات تام.',
        visaTitle: 'فرص الإقامة',
        visaBody: 'الاستثمار العقاري يفتح آفاقاً للحصول على إقامة مميزة.',
      },

villaPage: {
 
  title: "الفلل الفاخرة",
"header": {
      "collection": "مجموعة العقارات",
      "description": "اكتشف مجموعة من الفلل الفاخرة التي تم اختيارها بعناية لتوفر أعلى مستويات الراحة، والتصميم الأنيق، والمواقع المميزة في مختلف أنحاء المملكة العربية السعودية.",
      "availableListings_one": "يوجد {{count}} عقار متاح",
      "availableListings_other": "يوجد 2 عقارات متاحة"
    },
  labels: {
    price: "السعر",
    area: "المساحة",
    location: "الموقع",
    bedrooms: "غرف النوم",
    bathrooms: "الحمامات",
  },

  villas: [
    {
      name: "فيلا النخيل الفاخرة",
      price: "850,000 دولار",
      area: "420 م²",
      location: "الرياض",
      bedrooms: "5",
      bathrooms: "4",
    },
    {
      name: "فيلا عائلية حديثة",
      price: "620,000 دولار",
      area: "350 م²",
      location: "جدة",
      bedrooms: "4",
      bathrooms: "3",
    },
  ],
},
waterfrontPage: {
  back: "العودة للرئيسية",
  title: "منازل الواجهة المائية",
"header": {
      "collection": "مجموعة العقارات",
      "description": "اكتشف مجموعة من الفلل الفاخرة التي تم اختيارها بعناية لتوفر أعلى مستويات الراحة، والتصميم الأنيق، والمواقع المميزة في مختلف أنحاء المملكة العربية السعودية.",
      "availableListings_one": "يوجد {{count}} عقار متاح",
      "availableListings_other": "يوجد 2 عقارات متاحة"
    },
  labels: {
    price: "السعر",
    area: "المساحة",
    location: "الموقع",
    bedrooms: "غرف النوم",
    bathrooms: "الحمامات",
  },

  homes: [
    {
      name: "إقامة الساحل الأزرق",
      price: "1,250,000 دولار",
      area: "520 م²",
      location: "واجهة جدة البحرية",
      bedrooms: "5",
      bathrooms: "4",
    },
    {
      name: "فيلا بإطلالة بحرية",
      price: "980,000 دولار",
      area: "430 م²",
      location: "ساحل البحر الأحمر",
      bedrooms: "4",
      bathrooms: "3",
    },
  ],
},
      types: {
        title: 'استكشف تنوع عقاراتنا وجد ما يناسبك',
        catalog: 'تحميل الكتالوج',
        villas: 'فلل فاخرة',
        penthouses: 'شقق بنتهاوس',
        apartments: 'شقق',
        beachfront: 'عقارات ساحلية',
        golf: 'مساكن على الملاعب',
        commercial: 'مساحات تجارية',
        townhouses: 'تاون هاوس',
        waterfront: 'منازل على الواجهة المائية',
        holiday: 'منازل العطلات',
        investment: 'فرص استثمارية',
        eco: 'عقارات صديقة للبيئة',
        desert: 'ملاذات صحراوية',
      },
      faq: {
        title: 'الأسئلة الشائعة',
        intro: 'في بوصال، نقدم أكثر من خدمة عقارية؛ نقدم تجربة مصممة خصيصاً لتلبية احتياجاتك وتجاوز توقعاتك.',
        q1: 'ما هي خيارات الدفع المتاحة لشراء عقار؟',
        q2: 'هل يمكن لغير السعوديين شراء عقار؟',
        q3: 'ما هي إجراءات الحصول على إقامة عبر الاستثمار العقاري؟',
        q4: 'هل توجد تكاليف إضافية مرتبطة بامتلاك العقار؟',
        q5: 'هل تقدمون خدمات إدارة العقارات المستأجرة؟',
        q6: 'هل يمكنكم المساعدة في تمويل العقار لغير المقيمين؟',
      },
      footer: {
  rights: "جميع الحقوق محفوظة لشركة بوصال العقارية",

  company: "الشركة",
  properties: "أنواع العقارات",
  contact: "تواصل معنا",

  home: "الرئيسية",
  propertiesLink: "العقارات",
  gallery: "المعرض",
  contactLink: "اتصل بنا",

  villas: "الفلل",
  apartments: "الشقق",
  penthouses: "البنتهاوس",
  waterfront: "منازل الواجهة المائية",

  description:
    "مجموعة مختارة من العقارات الفاخرة في المملكة العربية السعودية، تشمل الفلل، والبنتهاوس، والمنازل المطلة على الواجهة المائية.",

  address: "الرياض، المملكة العربية السعودية",

  privacy: "سياسة الخصوصية",
  terms: "شروط الاستخدام",
},
    },
  },
  en: {
    translation: {
      appName: 'Bussal',
      contactUs: 'Contact Us Now',
      hero: {
        eyebrow: 'Building Your Dreams',
        heading: 'Real Estate in Saudi Arabia: Ideal for Living and Investing',
        explore: 'Explore All Our Properties',
        catalog: 'Catalog Download',
      },
      navbar: {
  Home: "Home",
  Properties: "Properties",
  Gallery: "Gallery",
  Contact: "Contact",
},
villaPage: {
  back: "Back to Home",
  title: "Luxury Villas",
 "header": {
      "collection": "Property Collection",
      "description": "Discover a collection of luxury villas carefully selected to provide exceptional comfort, elegant design, and premium locations across Saudi Arabia.",
      "availableListings_one": "{{count}} Listing available",
      "availableListings_other": "{{count}} Listings available"
    },
  labels: {
    price: "Price",
    area: "Area",
    location: "Location",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
  },

  villas: [
    {
      name: "Luxury Palm Villa",
      price: "$850,000",
      area: "420 m²",
      location: "Riyadh",
      bedrooms: "5",
      bathrooms: "4",
    },
    {
      name: "Modern Family Villa",
      price: "$620,000",
      area: "350 m²",
      location: "Jeddah",
      bedrooms: "4",
      bathrooms: "3",
    },
  ],
},


waterfrontPage: {
  back: " Back to Home",
  title: "Waterfront Homes",
 "header": {
      "collection": "Property Collection",
      "description": "Discover a collection of luxury villas carefully selected to provide exceptional comfort, elegant design, and premium locations across Saudi Arabia.",
      "availableListings_one": "{{count}} Listing available",
      "availableListings_other": "{{count}} Listings available"
    },
  labels: {
    price: "Price",
    area: "Area",
    location: "Location",
    bedrooms: "Bedrooms",
    bathrooms: "Bathrooms",
  },

  homes: [
    {
      name: "Blue Coast Residence",
      price: "$1,250,000",
      area: "520 m²",
      location: "Jeddah Waterfront",
      bedrooms: "5",
      bathrooms: "4",
    },
    {
      name: "Ocean View Villa",
      price: "$980,000",
      area: "430 m²",
      location: "Red Sea Coast",
      bedrooms: "4",
      bathrooms: "3",
    },
  ],
},



marquee: 'with an initial payment from 10% • interest-free • 5-year installment plan •',
      portfolio: {
        title: 'Explore Our Property Portfolio',
        apartments: 'Apartments',
        villas: 'Villas',
        forRent: 'For Rent',
        card1: 'Bussal Residential Towers',
        card2: 'Riyadh Skyline Apartments',
      },
      galleryMap: {
        cardTitle: 'Bussal Residential Towers',
        findOnMap: 'Find On The Map',
        cta1: "Don't Miss Out on Hot Deals!",
        cta2: 'Follow Us on Social Media',
      },
      about: {
        text: 'At Bussal Real Estate, we offer more than just real estate services; we provide an unparalleled experience tailored to meet your needs and exceed your expectations.',
        team: 'Meet Our Professional Team',
        stat1Num: '70+',
        stat1Label: 'Successful Transactions Monthly',
        stat2Num: '68%',
        stat2Label: 'Customer Satisfaction Rate',
        stat3Num: '350',
        stat3Label: 'Exquisite Properties Ready for Your Selection',
        consultTitle: 'Special Offer',
        consultBody: 'Get The Consultation With Our Expert',
        tagline: 'We intelligently connect you to your future property',
      },
      process: {
        title: 'Path to Smart Ownership',
        step1: '10% Initial Payment',
        step2: '5 years installment, 0% overpayment',
        step3: 'Rental income ~15%',
      },
      whyUs: {
        title: 'Why Saudi Arabia Stands Unrivalled?',
        diversityTitle: 'Diversity',
        diversityBody: 'A growing real estate market that brings together investors from around the world.',
        safetyTitle: 'Safety',
        safetyBody: 'The Kingdom consistently ranks among the safest countries worldwide.',
        currencyTitle: 'Stable Currency',
        currencyBody: "The Saudi Riyal's exchange rate has been firmly pegged to the dollar for decades.",
        visaTitle: 'Residency Opportunities',
        visaBody: 'Real estate investment opens pathways to premium residency status.',
      },
      types: {
        title: 'Explore Our Diverse Range of Property Types and Find Your Perfect Match',
        catalog: 'Catalog Download',
        villas: 'Luxury Villas',
        penthouses: 'Penthouse Suites',
        apartments: 'Apartments',
        beachfront: 'Beachfront Properties',
        golf: 'Golf Course Residences',
        commercial: 'Commercial Spaces',
        townhouses: 'Townhouses',
        waterfront: 'Waterfront Homes',
        holiday: 'Holiday Homes',
        investment: 'Investment',
        eco: 'Eco-friendly Properties',
        desert: 'Desert Retreats',
      },
      faq: {
        title: 'Questions',
        intro: 'At Bussal, we offer more than just real estate services; we provide an experience tailored to meet your needs and exceed your expectations.',
        q1: 'What are the payment options available for purchasing a property?',
        q2: 'Can foreign nationals buy property in Saudi Arabia?',
        q3: 'What is the process for obtaining residency through property investment?',
        q4: 'Are there any additional costs associated with property ownership?',
        q5: 'Do you offer property management services for rental properties?',
        q6: 'Can you assist with property financing for non-resident buyers?',
      },
      footer: {
  rights: "All rights reserved to Bussal Real Estate",

  company: "Company",
  properties: "Property Types",
  contact: "Get in Touch",

  home: "Home",
  propertiesLink: "Properties",
  gallery: "Gallery",
  contactLink: "Contact",

  villas: "Villas",
  apartments: "Apartments",
  penthouses: "Penthouses",
  waterfront: "Waterfront Homes",

  description:
    "Curated luxury properties across Saudi Arabia — villas, penthouses, and waterfront homes built for a different standard of living.",

  address: "Riyadh, Saudi Arabia",

  privacy: "Privacy Policy",
  terms: "Terms of Service",
},

    },
  },
};

i18next.use(initReactI18next).init({
  resources,
  lng: 'ar',
  fallbackLng: 'en',
  interpolation: { escapeValue: false },
});

export function setLanguage(lang: 'ar' | 'en') {
  i18next.changeLanguage(lang);
  document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';
  document.documentElement.lang = lang;
}

export default i18next;
