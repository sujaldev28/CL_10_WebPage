"use client";

import React, { useState } from "react";
import { useLanguage } from "@/context/LanguageContext";

interface Product {
  id: number;
  name: string;
  engName: string;
  description: string;
  image: string;
  badge: string;
  whatsappMessage: string;
  benefitsHi: string[];
  benefitsEn: string[];
}

export default function Products() {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: 2, // Milk
      name: t("productMilkName"),
      engName: "Fresh Gir Cow A2 Milk",
      description: t("productMilkDesc"),
      image: "/images/cow3.jpg", // Correct Milk image (दूध)
      badge: t("productBadgeDaily"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Fresh Gir Cow A2 Milk'. Please share delivery information."
        : "नमस्ते, मुझे 'ताज़ा गीर गाय का दूध' ऑर्डर करना है। कृपया डिलीवरी की जानकारी दें।",
      benefitsHi: [
        "पाचन में सहायक",
        "रोग प्रतिरोधक क्षमता बढ़ाए",
        "मस्तिष्क के लिए लाभकारी",
        "हड्डियों को मजबूत बनाए",
        "हृदय के लिए हितकारी"
      ],
      benefitsEn: [
        "Aids in digestion",
        "Boosts immune system",
        "Beneficial for brain health",
        "Strengthens bones and teeth",
        "Healthy for heart function"
      ]
    },
    {
      id: 4, // Curd
      name: t("productCurdName"),
      engName: "Creamy Fresh Curd",
      description: t("productCurdDesc"),
      image: "/images/cow4.jpg", // Correct Curd image (दही)
      badge: t("productBadgeQuality"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Fresh Curd'. Please share details."
        : "नमस्ते, मुझे 'ताज़ा दही' ऑर्डर करना है। कृपया विवरण भेजें।",
      benefitsHi: [
        "पाचन में सहायक",
        "रोग प्रतिरोधक क्षमता बढ़ाए",
        "आंतों के लिए फायदेमंद",
        "हड्डियों को मजबूत बनाए",
        "त्वचा को निखारे, शरीर को ठंडक दे"
      ],
      benefitsEn: [
        "Helps improve digestion",
        "Enhances natural immunity",
        "Beneficial for gut health",
        "Strengthens skeletal bones",
        "Cools body & rejuvenates skin"
      ]
    },
    {
      id: 3, // Buttermilk (Chach)
      name: t("productButtermilkName"),
      engName: "Refreshing Chilled Buttermilk",
      description: t("productButtermilkDesc"),
      image: "/images/cow2.jpg", // Correct Buttermilk image (छाछ)
      badge: t("productBadgeDigest"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Chilled Buttermilk'. Please share details."
        : "नमस्ते, मुझे 'ठंडी छाछ' ऑर्डर करनी है। कृपया जानकारी भेजें।",
      benefitsHi: [
        "पाचन में सहायक",
        "शरीर को ठंडक प्रदान करे",
        "आंतों के लिए फायदेमंद",
        "इम्यूनिटी बढ़ाने में सहायक",
        "हाइड्रेशन और एनर्जी का प्राकृतिक स्रोत"
      ],
      benefitsEn: [
        "Aids healthy digestion",
        "Provides excellent cooling to body",
        "Improves gut microbiome",
        "Supports immune system strength",
        "Natural hydration & energy booster"
      ]
    },
    {
      id: 1, // Ghee
      name: t("productGheeName"),
      engName: "Pure Gir Cow A2 Bilona Ghee",
      description: t("productGheeDesc"),
      image: "/images/cow1.jpg", // Correct Ghee image (घी)
      badge: t("productBadgePopular"),
      whatsappMessage: t("navProducts") === "Products" 
        ? "Hello, I would like to order 'Gir Cow A2 Bilona Ghee'. Please share the details."
        : "नमस्ते, मुझे 'गीर गाय का A2 बिलोना घी' ऑर्डर करना है। कृपया विवरण साझा करें।",
      benefitsHi: [
        "बिलोना विधि से निर्मित शुद्ध घी",
        "रोग प्रतिरोधक क्षमता बढ़ाने में सहायक",
        "स्मरण शक्ति और मानसिक विकास में सहायक",
        "पाचन शक्ति को सुदृढ़ बनाए",
        "हृदय के लिए हितकारी और कोलेस्ट्रॉल संतुलित",
        "हड्डियों को मजबूत बनाए और ऊर्जा प्रदान करे"
      ],
      benefitsEn: [
        "Pure ghee made using traditional Bilona method",
        "Aids in boosting natural immunity",
        "Supports memory and mental development",
        "Improves digestion power and metabolism",
        "Heart-friendly & balances cholesterol levels",
        "Provides strength to bones and boosts energy"
      ]
    },
    {
      id: 5, // Honey
      name: t("productHoneyName"),
      engName: "Pure Raw Desi Honey",
      description: t("productHoneyDesc"),
      image: "/images/cow5.jpg", // Correct Honey image (शहद)
      badge: t("productBadgeNatural"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Desi Raw Honey'. Please share price and quantity details."
        : "नमस्ते, मुझे 'देसी शहद' ऑर्डर करना है। कृपया मूल्य और मात्रा बताएं।",
      benefitsHi: [
        "100% शुद्ध बिना मिलावट",
        "प्राकृतिक एवं पौष्टिक ऊर्जा का उत्तम स्रोत",
        "रोग प्रतिरोधक क्षमता बढ़ाए स्वस्थ जीवन की ओर कदम",
        "सभी उम्र के लिए लाभकारी पूरे परिवार के लिए सुरक्षित"
      ],
      benefitsEn: [
        "100% pure and completely unadulterated",
        "Excellent source of natural & nutritious energy",
        "Boosts immunity, step to a healthy life",
        "Beneficial for all ages and safe for family"
      ]
    },
  ];

  return (
    <section id="products" className="py-24 bg-cream-dark/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
            {t("productsSub")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green">
            {t("productsTitle")}
          </h2>
          <div className="h-1.5 w-20 bg-accent-saffron rounded-full mx-auto"></div>
          <p className="text-earth-light font-hindi max-w-2xl mx-auto text-base sm:text-lg">
            {t("productsDesc")}
          </p>
        </div>

        {/* Products Flex Grid (Spaced Evenly) */}
        <div className="flex flex-wrap justify-center gap-8">
          {products.map((product) => {
            return (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.33%-22px)] max-w-sm bg-cream-light rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-earth-brown/5 flex flex-col group hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Product Image Container (aspect-[3/4] to fit portrait artwork posters fully) */}
                <div className="relative aspect-[3/4] w-full overflow-hidden bg-white flex items-center justify-center p-3 border-b border-earth-brown/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-contain transform group-hover:scale-[1.02] transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-accent-saffron text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow-sm">
                    {product.badge}
                  </span>
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-4">
                  <div>
                    <h3 className="text-xl font-display font-bold text-primary-green leading-snug group-hover:text-primary-light transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-earth-light italic font-sans mt-0.5">
                      {product.engName}
                    </p>
                  </div>

                  <p className="text-sm text-earth-brown leading-relaxed font-hindi flex-grow line-clamp-2">
                    {product.description}
                  </p>

                  <div className="border-t border-earth-brown/10 pt-4 mt-auto">
                    <span
                      className="w-full bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3 rounded-xl shadow transition-all duration-200 flex items-center justify-center gap-2 text-sm"
                    >
                      {t("navProducts") === "Products" ? "View Details & Benefits" : "विवरण और लाभ देखें"}
                    </span>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>

      {/* Product Detail Modal */}
      {selectedProduct && (
        <div className="fixed inset-0 z-50 bg-black/75 flex items-center justify-center p-4 sm:p-6 backdrop-blur-sm transition-opacity duration-300">
          
          {/* Close Area */}
          <div className="absolute inset-0 cursor-default" onClick={() => setSelectedProduct(null)} />

          {/* Modal Container */}
          <div className="relative max-w-4xl w-full bg-cream-light rounded-3xl shadow-2xl border border-earth-brown/10 overflow-hidden z-10 max-h-[90vh] overflow-y-auto">
            
            {/* Close Button top right */}
            <button
              onClick={() => setSelectedProduct(null)}
              className="absolute top-4 right-4 bg-white/80 hover:bg-white text-earth-brown hover:text-accent-saffron p-2 rounded-full z-20 shadow-md border border-earth-brown/5 transition-all duration-200 cursor-pointer"
              aria-label="Close details"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </button>

            <div className="grid grid-cols-1 md:grid-cols-12">
              
              {/* Product Image side (aspect-[3/4] to show full poster detail without cutoffs) */}
              <div className="md:col-span-6 relative aspect-[3/4] overflow-hidden bg-white flex items-center justify-center p-4 border-b md:border-b-0 md:border-r border-earth-brown/10">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-contain"
                />
                <span className="absolute top-4 left-4 bg-accent-saffron text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow-sm">
                  {selectedProduct.badge}
                </span>
              </div>

              {/* Product Info side */}
              <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-5">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-primary-green leading-snug">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm text-earth-light italic font-sans mt-1">
                      {selectedProduct.engName}
                    </p>
                  </div>
                  
                  <div className="h-1.5 w-16 bg-accent-saffron rounded-full"></div>

                  <p className="text-base text-earth-brown leading-relaxed font-hindi pt-1">
                    {selectedProduct.description}
                  </p>

                  {/* Detailed Benefits List from Image */}
                  <div className="space-y-3 pt-2">
                    <h4 className="font-display font-bold text-primary-green text-base flex items-center gap-2">
                      <svg className="w-5 h-5 text-accent-saffron fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {t("navProducts") === "Products" ? "Key Benefits & Features:" : "मुख्य लाभ और विशेषताएँ:"}
                    </h4>
                    <ul className="list-disc pl-5 space-y-1.5 text-sm sm:text-base text-earth-brown font-hindi">
                      {(t("navProducts") === "Products" ? selectedProduct.benefitsEn : selectedProduct.benefitsHi).map((benefit, i) => (
                        <li key={i} className="leading-relaxed">{benefit}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="bg-cream-dark/50 border border-earth-brown/5 rounded-2xl p-4 mt-4">
                    <p className="text-xs text-primary-emerald font-sans font-semibold">
                      {t("navProducts") === "Products" ? "100% Pure & Organic Quality" : "100% शुद्ध एवं जैविक गुणवत्ता"}
                    </p>
                    <p className="text-xs text-earth-light font-hindi leading-relaxed mt-1">
                      {t("navProducts") === "Products"
                        ? "Delivered directly from the gaushala to your home under strict sanitization standards."
                        : "गौशाला से सीधे आपके घर तक पूर्ण स्वच्छता व कड़े सुरक्षा मानकों के साथ वितरित किया जाता है।"}
                    </p>
                  </div>
                </div>

                <div className="pt-4 border-t border-earth-brown/10">
                  <a
                    href={`https://wa.me/917014508339?text=${encodeURIComponent(selectedProduct.whatsappMessage)}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3.5 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 text-base cursor-pointer"
                  >
                    <svg
                      className="w-5 h-5 fill-current"
                      viewBox="0 0 24 24"
                      xmlns="http://www.w3.org/2000/svg"
                    >
                      <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
                    </svg>
                    {t("productOrderBtn")}
                  </a>
                </div>

              </div>

            </div>

          </div>

        </div>
      )}

    </section>
  );
}
