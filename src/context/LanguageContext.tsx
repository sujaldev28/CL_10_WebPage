"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

type Language = "hi" | "en";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

// Define translation dictionary
const translations: Record<Language, Record<string, string>> = {
  hi: {
    // Navbar
    navHome: "मुख्य",
    navAbout: "हमारे बारे में",
    navProducts: "उत्पाद",
    navFeatures: "विशेषताएँ",
    navGallery: "गैलरी",
    navContact: "संपर्क करें",
    navBtnLang: "English",
    brandName: "जय एकलिंग",
    brandSub: "गिर गौकृपा केंद्र",

    // Hero
    heroBadge: "100% शुद्ध एवं जैविक गौशाला",
    heroHeading: "जय एकलिंग गिर गौकृपा केंद्र",
    heroSubheading: "शुद्ध गीर गाय के A2 उत्पाद – सीधे गौशाला से आपके घर तक",
    heroBadgePure: "100% शुद्ध",
    heroBadgeNatural: "प्राकृतिक",
    heroBadgeBilona: "पारंपरिक बिलोना विधि",
    heroOrderBtn: "WhatsApp पर ऑर्डर करें",
    heroLocationBtn: "लोकेशन देखें",
    heroAboutBtn: "हमारे बारे में",

    // About
    aboutSub: "हमारा उद्देश्य",
    aboutTitle: "हमारे बारे में",
    aboutBadge: "गौसेवा सर्वोपरि",
    aboutBadgeSub: "प्राकृतिक एवं सात्विक",
    aboutWelcome: "जय एकलिंग गिर गौकृपा केंद्र में आपका स्वागत है।",
    aboutP1: "हम गीर गाय के शुद्ध एवं प्राकृतिक उत्पाद उपलब्ध कराते हैं। हमारा उद्देश्य हर परिवार तक शुद्ध, पौष्टिक और भरोसेमंद डेयरी उत्पाद पहुँचाना है।",
    aboutP2: "गुणवत्ता, स्वच्छता और ग्राहक संतुष्टि हमारी पहली प्राथमिकता है। हम गायों के खान-पान, स्वास्थ्य और दूध दुहने की पूरी प्रक्रिया में स्वच्छता के कड़े मानकों का पालन करते हैं।",
    aboutCard1Title: "१००% शुद्धता",
    aboutCard1Desc: "कोई मिलावट नहीं, पूर्ण प्राकृतिक रूप से तैयार",
    aboutCard2Title: "परम स्वच्छता",
    aboutCard2Desc: "सुरक्षित पैकिंग व स्वच्छ वितरण प्रक्रिया",
    aboutCard3Title: "सीधे गौशाला से",
    aboutCard3Desc: "ताज़े उत्पाद सीधे आपके द्वार पर उपलब्ध",

    // Products
    productsSub: "सीधे गौशाला से",
    productsTitle: "हमारे सर्वोत्तम A2 उत्पाद",
    productsDesc: "गायों की पूर्ण सेवा और पारंपरिक तरीकों का उपयोग कर तैयार किए गए हमारे सात्विक उत्पाद, जो आपकी सेहत का ध्यान रखते हैं।",
    productBadgePopular: "सर्वाधिक लोकप्रिय",
    productBadgeDaily: "ताजा दैनिक",
    productBadgeDigest: "प्राकृतिक सुपाच्य",
    productBadgeQuality: "गुणवत्ता प्रमाणित",
    productBadgeNatural: "100% प्राकृतिक",
    productGheeName: "गीर गाय का A2 बिलोना घी",
    productGheeDesc: "पारंपरिक वैदिक बिलोना (मंथन) विधि से मिट्टी के बर्तन में पकाया गया अत्यंत पौष्टिक, दानेदार और सुगंधित घी।",
    productMilkName: "ताज़ा गीर गाय का दूध",
    productMilkDesc: "गायों को स्वच्छ वातावरण में पाला जाता है। प्रोटीन, कैल्शियम और प्राकृतिक मिठास से भरपूर शुद्ध ताज़ा A2 दूध।",
    productButtermilkName: "ठंडी छाछ",
    productButtermilkDesc: "गर्मियों का प्राकृतिक उपहार। ताज़ा दही से मथी हुई, जीरा और मसालों के मेल से बनी सुपाच्य ठंडी छाछ।",
    productCurdName: "ताज़ा दही",
    productCurdDesc: "गीर गाय के शुद्ध दूध से जमाया गया गाढ़ा, मलाईदार और प्रोबायोटिक्स से भरपूर पाचन के लिए उत्तम ताज़ा दही।",
    productHoneyName: "देसी शहद",
    productHoneyDesc: "गौशाला के प्राकृतिक और स्वच्छ परिवेश के पास स्थित फूलों से तैयार पूर्णतः प्राकृतिक, बिना किसी मिलावट का शुद्ध शहद।",
    productOrderBtn: "WhatsApp ऑर्डर करें",

    // Features
    featuresSub: "विशेषताएँ",
    featuresTitle: "हम क्यों हैं विशेष?",
    featuresCard1Title: "A2 प्रमाणित उत्पाद",
    featuresCard1Desc: "गीर गाय का दूध A2 बीटा-केसीन प्रोटीन से भरपूर होता है, जो आसानी से पचता है और प्रतिरक्षा प्रणाली को मजबूत करता है।",
    featuresCard2Title: "पारंपरिक बिलोना विधि",
    featuresCard2Desc: "हमारा घी पारंपरिक दही-मंथन (बिलोना) विधि द्वारा तैयार किया जाता है, जिससे घी के सभी प्राकृतिक गुण और औषधीय लाभ सुरक्षित रहते हैं।",
    featuresCard3Title: "गायों के लिए सात्विक आहार",
    featuresCard3Desc: "हमारी गायों को सूखा व हरा चारा, आयुर्वेदिक जड़ी-बूटियाँ और पोषण से भरपूर प्राकृतिक आहार दिया जाता है, जिससे दूध की गुणवत्ता उत्तम रहती है।",
    featuresCard4Title: "कठोर स्वच्छता मानक",
    featuresCard4Desc: "दूध दुहने से लेकर पैकेजिंग और होम डिलीवरी तक, हम हर स्तर पर कड़े स्वच्छता और गुणवत्ता मानकों का पालन करते हैं।",
    featuresCard5Title: "ताज़े उत्पाद",
    featuresCard5Desc: "हमारे उत्पाद बासी स्टॉक में नहीं रखे जाते। नियमित रूप से ताज़ा दूध, छाछ और दही आपकी सेवा में उपलब्ध कराया जाता है।",
    featuresCard6Title: "WhatsApp पर आसान ऑर्डर",
    featuresCard6Desc: "कॉल या जटिल वेबसाइटों की आवश्यकता नहीं। केवल एक सिंगल क्लिक पर सीधे WhatsApp संदेश भेजकर अपनी डिलीवरी सुनिश्चित करें।",

    // Customer Trust
    trustSub: "विश्वसनीयता",
    trustTitle: "ग्राहकों का अटूट विश्वास",
    trustItem1Title: "प्राकृतिक उत्पाद",
    trustItem1Desc: "बिना किसी मिलावट के शुद्ध और जैविक तरीके से निर्मित",
    trustItem2Title: "रोज़ाना ताज़ा",
    trustItem2Desc: "प्रतिदिन सुबह-शाम ताज़ा दूध व डेयरी उत्पाद उपलब्ध",
    trustItem3Title: "पारंपरिक बिलोना",
    trustItem3Desc: "हाथ से मथने की वैदिक बिलोना विधि से घी का निर्माण",
    trustItem4Title: "स्वच्छ पैकेजिंग",
    trustItem4Desc: "कड़े सुरक्षा व स्वच्छता मानकों के साथ सुरक्षित पैकिंग",
    trustItem5Title: "सीधे गौशाला से",
    trustItem5Desc: "बीच में कोई बिचौलिया नहीं, सीधे हमारे खेत से आपके घर तक",
    trustTestimonial1Name: "रमेश शर्मा",
    trustTestimonial1Quote: "यहाँ का A2 बिलोना घी लाजवाब है! इसकी सौंधी खुशबू और दानेदार बनावट मेरे बचपन की याद दिलाती है जब घर पर दादी घी बनाती थीं। पूर्णतः शुद्ध और सात्विक।",
    trustTestimonial2Name: "सुनीता चौधरी",
    trustTestimonial2Quote: "हमारे बच्चे पहले पैकेट का दूध पीने में आनाकानी करते थे, लेकिन अब वे बड़े चाव से 'जय एकलिंग गौकृपा' का दूध पीते हैं। इसकी प्राकृतिक मिठास और ताज़गी बेहतरीन है।",
    trustTestimonial3Name: "विकास कुमार",
    trustTestimonial3Quote: "दही और ठंडी छाछ की गुणवत्ता सबसे बेहतरीन है। पैकिंग पूरी तरह से स्वच्छ और सीलबंद होती है। WhatsApp पर ऑर्डर करना बहुत ही आसान है, तुरंत रिप्लाई मिल जाता है।",

    // Gallery
    gallerySub: "गौशाला की झलकियाँ",
    galleryTitle: "फोटो गैलरी",
    galleryDesc: "हमारी गौशाला के जीवंत चित्र, जहाँ गायों को एक प्राकृतिक, तनावमुक्त और वात्सल्यपूर्ण माहौल में रखा जाता है।",
    galleryTag: "गौकृपा झलक",
    galleryPhoto1Title: "A2 बिलोना घी",
    galleryPhoto1Alt: "शुद्ध दानेदार गीर गाय का A2 बिलोना घी",
    galleryPhoto2Title: "ताज़ा A2 दूध",
    galleryPhoto2Alt: "कैल्शियम और पोषक तत्वों से भरपूर ताज़ा A2 दूध",
    galleryPhoto3Title: "पारंपरिक बिलोना मंथन",
    galleryPhoto3Alt: "मिट्टी के बर्तन और लकड़ी के मंथन से घी बनाने की पारंपरिक विधि",
    galleryPhoto4Title: "गीर गाय चराई",
    galleryPhoto4Alt: "गौशाला के हरे-भरे मैदानों में चरती हुई सुंदर गीर गाय",
    galleryPhoto5Title: "देसी जंगली शहद",
    galleryPhoto5Alt: "जैविक और प्राकृतिक फूलों के रस से तैयार देसी शहद",
    galleryPhoto6Title: "ताज़ा मलाईदार दही",
    galleryPhoto6Alt: "मिट्टी के कुल्हड़ में जमाया गया गाढ़ा और मलाईदार सात्विक दही",
    galleryLightboxClose: "बंद करें",
    galleryLightboxPrev: "पिछला",
    galleryLightboxNext: "अगला",

    // CTA
    ctaSub: "स्वास्थ्य ही संपदा है",
    ctaTitle: "आज ही शुद्ध गीर गाय के A2 उत्पाद अपने घर मंगवाइए।",
    ctaDesc: "हमारे सभी उत्पाद सात्विक, ताज़े और पूर्णतः शुद्ध हैं। सीधे हमारी गौशाला चित्तौड़गढ़ से आपके परिवार की उत्तम सेहत के लिए।",
    ctaBtn: "WhatsApp पर ऑर्डर करें",

    // Contact
    contactSub: "संपर्क सूत्र",
    contactTitle: "हमसे संपर्क करें",
    contactDesc: "हमारे ताज़ा A2 डेयरी उत्पादों को प्राप्त करने अथवा गौशाला भ्रमण हेतु किसी भी समय बेझिझक हमसे संपर्क करें।",
    contactIntro: "हम आपके और आपके परिवार के स्वास्थ्य को सुदृढ़ बनाने के लिए प्रतिबद्ध हैं। तुरंत ऑर्डर करने या जानकारी के लिए नीचे दिए गए माध्यमों से जुड़ें।",
    contactAddressTitle: "गौशाला का पता",
    contactAddressText: "गणपति फर्टिलाइजर के पास, सिंहपुर–कपासन, चित्तौड़गढ़ रोड, राजस्थान",
    contactPhoneTitle: "WhatsApp नंबर",
    contactEmailTitle: "ईमेल पता",
    contactBtnChat: "WhatsApp चैट",
    contactBtnEmail: "ईमेल भेजें",
    contactBtnMap: "गूगल मैप्स पर देखें (दिशा-निर्देश)",
    contactMapTitle: "गौशाला का नक्शा",
    contactMapSubtitle: "जय एकलिंग गौशाला",
    contactMapDetails: "गणपति फर्टिलाइजर के पास",
    contactMapGetDirections: "दिशा निर्देश प्राप्त करें",

    // Footer
    footerBrandDesc: "हमारा उद्देश्य हर परिवार तक शुद्ध, पौष्टिक और भरोसेमंद डेयरी उत्पाद पहुँचाना है। गुणवत्ता और स्वच्छता हमारी पहचान है।",
    footerQuickLinks: "त्वरित संपर्क",
    footerContactDetails: "संपर्क विवरण",
    footerCopyright: "जय एकलिंग गिर गौकृपा केंद्र. सर्वाधिकार सुरक्षित।",
    footerSlogan: "Designed for health and longevity.",
  },
  en: {
    // Navbar
    navHome: "Home",
    navAbout: "About Us",
    navProducts: "Products",
    navFeatures: "Features",
    navGallery: "Gallery",
    navContact: "Contact",
    navBtnLang: "हिंदी",
    brandName: "Jai Ekling",
    brandSub: "Gir Goukripa Kendra",

    // Hero
    heroBadge: "100% Pure & Organic Gaushala",
    heroHeading: "Jai Ekling Gir Goukripa Kendra",
    heroSubheading: "Pure Gir Cow A2 Products – Straight from the Gaushala to Your Home",
    heroBadgePure: "100% Pure",
    heroBadgeNatural: "Natural",
    heroBadgeBilona: "Traditional Bilona",
    heroOrderBtn: "Order on WhatsApp",
    heroLocationBtn: "View Location",
    heroAboutBtn: "About Us",

    // About
    aboutSub: "Our Purpose",
    aboutTitle: "About Us",
    aboutBadge: "Gauseva First",
    aboutBadgeSub: "Natural & Pure",
    aboutWelcome: "Welcome to Jai Ekling Gir Goukripa Kendra.",
    aboutP1: "We provide pure and natural products from Gir cows. Our aim is to deliver pure, nutritious, and trustworthy dairy products to every family.",
    aboutP2: "Quality, hygiene, and customer satisfaction are our top priorities. We follow strict hygiene standards in cow feeding, healthcare, and milking.",
    aboutCard1Title: "100% Purity",
    aboutCard1Desc: "No adulteration, prepared in completely natural ways",
    aboutCard2Title: "Utmost Hygiene",
    aboutCard2Desc: "Safe packaging and clean distribution processes",
    aboutCard3Title: "Direct from Gaushala",
    aboutCard3Desc: "Fresh products delivered directly to your doorstep",

    // Products
    productsSub: "Direct from Gaushala",
    productsTitle: "Our Finest A2 Products",
    productsDesc: "Our satvik products are prepared using traditional methods and loving care for cows, keeping your family's health in mind.",
    productBadgePopular: "Most Popular",
    productBadgeDaily: "Fresh Daily",
    productBadgeDigest: "Easy to Digest",
    productBadgeQuality: "Quality Certified",
    productBadgeNatural: "100% Organic",
    productGheeName: "Gir Cow A2 Bilona Ghee",
    productGheeDesc: "Highly nutritious, grainy, and aromatic ghee cooked in clay pots using the traditional Vedic Bilona (churning) method.",
    productMilkName: "Fresh Gir Cow A2 Milk",
    productMilkDesc: "Pure fresh A2 milk rich in protein, calcium, and natural sweetness, from cows reared in a highly hygienic environment.",
    productButtermilkName: "Chilled Buttermilk",
    productButtermilkDesc: "Summer's natural gift. Light and digestively beneficial buttermilk churned from fresh curd, flavored with cumin and spices.",
    productCurdName: "Fresh Curd",
    productCurdDesc: "Thick, creamy, and probiotic-rich fresh curd prepared from pure Gir cow milk, perfect for digestion.",
    productHoneyName: "Desi Raw Honey",
    productHoneyDesc: "Completely natural, unadulterated pure honey gathered from wildflowers near the clean surroundings of the gaushala.",
    productOrderBtn: "Order on WhatsApp",

    // Features
    featuresSub: "Features",
    featuresTitle: "Why Are We Special?",
    featuresCard1Title: "A2 Certified Products",
    featuresCard1Desc: "Gir cow milk is rich in A2 beta-casein protein, which is easy to digest and naturally boosts the immune system.",
    featuresCard2Title: "Traditional Bilona Method",
    featuresCard2Desc: "Our ghee is prepared using the traditional curd-churning (Bilona) method, ensuring all natural properties and health benefits remain intact.",
    featuresCard3Title: "Satvik Diet for Cows",
    featuresCard3Desc: "Our cows are fed dry & green fodder, Ayurvedic herbs, and nutrition-rich natural diet, maintaining excellent milk quality.",
    featuresCard4Title: "Rigorous Hygiene Standards",
    featuresCard4Desc: "From milking to packaging and home delivery, we follow strict quality and cleanliness protocols at every single step.",
    featuresCard5Title: "Fresh Products",
    featuresCard5Desc: "Our products are never kept in stale inventory. Fresh milk, buttermilk, and curd are regularly made available for you.",
    featuresCard6Title: "Easy WhatsApp Ordering",
    featuresCard6Desc: "No need for calls or complex websites. Secure your delivery with a single click by messaging us directly on WhatsApp.",

    // Customer Trust
    trustSub: "Trustworthiness",
    trustTitle: "Unwavering Customer Trust",
    trustItem1Title: "Natural Products",
    trustItem1Desc: "Purely organic and prepared without any chemicals or adulterants",
    trustItem2Title: "Fresh Daily",
    trustItem2Desc: "Fresh milk and dairy products available every morning and evening",
    trustItem3Title: "Traditional Bilona",
    trustItem3Desc: "Ghee prepared by hand-churning curd using ancient Vedic methods",
    trustItem4Title: "Hygienic Packaging",
    trustItem4Desc: "Packed with strict safety, disinfection, and security protocols",
    trustItem5Title: "Direct from Gaushala",
    trustItem5Desc: "No middlemen, direct from our green pasture farm to your kitchen",
    trustTestimonial1Name: "Ramesh Sharma",
    trustTestimonial1Quote: "The A2 Bilona Ghee here is outstanding! Its pleasant aroma and grainy texture remind me of my childhood when my grandmother used to make ghee at home. Pure and Satvik.",
    trustTestimonial2Name: "Sunita Choudhary",
    trustTestimonial2Quote: "Our children used to hesitate to drink packet milk, but now they love 'Jai Ekling Goukripa' milk. Its natural sweetness and freshness are unmatched.",
    trustTestimonial3Name: "Vikas Kumar",
    trustTestimonial3Quote: "The curd and chilled buttermilk quality is excellent. Packaging is clean and sealed. Ordering on WhatsApp is quick and extremely convenient.",

    // Gallery
    gallerySub: "Gaushala Glances",
    galleryTitle: "Photo Gallery",
    galleryDesc: "Glimpses of our gaushala, where cows are kept in a natural, stress-free, and affectionate environment.",
    galleryTag: "Goukripa Glances",
    galleryPhoto1Title: "A2 Bilona Ghee",
    galleryPhoto1Alt: "Pure grainy Gir Cow A2 Bilona Ghee",
    galleryPhoto2Title: "Fresh A2 Milk",
    galleryPhoto2Alt: "Fresh A2 milk rich in calcium and essential nutrients",
    galleryPhoto3Title: "Traditional Churning",
    galleryPhoto3Alt: "Traditional bilona churning in clay pots using wooden whisk",
    galleryPhoto4Title: "Gir Cow Pasture",
    galleryPhoto4Alt: "Beautiful Gir cows grazing in the green meadows of our gaushala",
    galleryPhoto5Title: "Desi Wild Honey",
    galleryPhoto5Alt: "Pure honey gathered from organic wildflowers",
    galleryPhoto6Title: "Creamy Fresh Curd",
    galleryPhoto6Alt: "Thick creamy curd prepared inside clay pots",
    galleryLightboxClose: "Close",
    galleryLightboxPrev: "Previous",
    galleryLightboxNext: "Next",

    // CTA
    ctaSub: "Health is Wealth",
    ctaTitle: "Get Pure Gir Cow A2 Products Delivered to Your Doorstep Today.",
    ctaDesc: "All our products are satvik, fresh, and completely pure. Delivered directly from our gaushala in Chittorgarh for your family's health.",
    ctaBtn: "Order on WhatsApp",

    // Contact
    contactSub: "Contact Us",
    contactTitle: "Get in Touch",
    contactDesc: "Feel free to reach out to us at any time for fresh A2 products or to plan a visit to our gaushala.",
    contactIntro: "We are committed to securing and improving your family's health. Connect with us through the channels below.",
    contactAddressTitle: "Gaushala Address",
    contactAddressText: "Near Ganpati Fertilizers, Singhpur-Kapasan, Chittorgarh Road, Rajasthan",
    contactPhoneTitle: "WhatsApp Number",
    contactEmailTitle: "Email Address",
    contactBtnChat: "WhatsApp Chat",
    contactBtnEmail: "Send Email",
    contactBtnMap: "View on Google Maps (Directions)",
    contactMapTitle: "Gaushala Location Map",
    contactMapSubtitle: "Jai Ekling Gaushala",
    contactMapDetails: "Near Ganpati Fertilizers",
    contactMapGetDirections: "Get Directions",

    // Footer
    footerBrandDesc: "Our goal is to deliver pure, nutritious, and reliable dairy products to every family. Quality and cleanliness define us.",
    footerQuickLinks: "Quick Links",
    footerContactDetails: "Contact Details",
    footerCopyright: "Jai Ekling Gir Goukripa Kendra. All rights reserved.",
    footerSlogan: "Designed for health and longevity.",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [language, setLanguageState] = useState<Language>("hi");

  useEffect(() => {
    const saved = localStorage.getItem("lang") as Language;
    if (saved === "hi" || saved === "en") {
      setLanguageState(saved);
    }
  }, []);

  const setLanguage = (lang: Language) => {
    setLanguageState(lang);
    localStorage.setItem("lang", lang);
  };

  const t = (key: string): string => {
    return translations[language][key] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
};
