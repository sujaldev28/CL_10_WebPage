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
}

export default function Products() {
  const { t } = useLanguage();
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const products: Product[] = [
    {
      id: 2,
      name: t("productMilkName"),
      engName: "Fresh Gir Cow A2 Milk",
      description: t("productMilkDesc"),
      image: "/images/cow4.jpg",
      badge: t("productBadgeDaily"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Fresh Gir Cow A2 Milk'. Please share delivery information."
        : "नमस्ते, मुझे 'ताज़ा गीर गाय का दूध' ऑर्डर करना है। कृपया डिलीवरी की जानकारी दें।",
    },
    {
      id: 4,
      name: t("productCurdName"),
      engName: "Creamy Fresh Curd",
      description: t("productCurdDesc"),
      image: "/images/cow1.jpg",
      badge: t("productBadgeQuality"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Fresh Curd'. Please share details."
        : "नमस्ते, मुझे 'ताज़ा दही' ऑर्डर करना है। कृपया विवरण भेजें।",
    },
    {
      id: 3,
      name: t("productButtermilkName"),
      engName: "Refreshing Chilled Buttermilk",
      description: t("productButtermilkDesc"),
      image: "/images/cow5.jpg",
      badge: t("productBadgeDigest"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Chilled Buttermilk'. Please share details."
        : "नमस्ते, मुझे 'ठंडी छाछ' ऑर्डर करनी है। कृपया जानकारी भेजें।",
    },
    {
      id: 1,
      name: t("productGheeName"),
      engName: "Pure Gir Cow A2 Bilona Ghee",
      description: t("productGheeDesc"),
      image: "/images/cow3.jpg",
      badge: t("productBadgePopular"),
      whatsappMessage: t("navProducts") === "Products" 
        ? "Hello, I would like to order 'Gir Cow A2 Bilona Ghee'. Please share the details."
        : "नमस्ते, मुझे 'गीर गाय का A2 बिलोना घी' ऑर्डर करना है। कृपया विवरण साझा करें।",
    },
    {
      id: 5,
      name: t("productHoneyName"),
      engName: "Pure Raw Desi Honey",
      description: t("productHoneyDesc"),
      image: "/images/cow2.jpg",
      badge: t("productBadgeNatural"),
      whatsappMessage: t("navProducts") === "Products"
        ? "Hello, I would like to order 'Desi Raw Honey'. Please share price and quantity details."
        : "नमस्ते, मुझे 'देसी शहद' ऑर्डर करना है। कृपया मूल्य और मात्रा बताएं।",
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
            const encodedMsg = encodeURIComponent(product.whatsappMessage);
            const waLink = `https://wa.me/917014508339?text=${encodedMsg}`;

            return (
              <div
                key={product.id}
                onClick={() => setSelectedProduct(product)}
                className="w-full sm:w-[calc(50%-16px)] lg:w-[calc(33.33%-22px)] max-w-sm bg-cream-light rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-earth-brown/5 flex flex-col group hover:-translate-y-1.5 cursor-pointer"
              >
                {/* Product Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-earth-brown/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-accent-saffron text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow-sm">
                    {product.badge}
                  </span>
                  
                  {/* Green Bottom Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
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
                      {t("navProducts") === "Products" ? "View Details" : "विवरण देखें"}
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
          <div className="relative max-w-4xl w-full bg-cream-light rounded-3xl shadow-2xl border border-earth-brown/10 overflow-hidden z-10">
            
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
              
              {/* Product Image side */}
              <div className="md:col-span-6 relative aspect-video md:aspect-square overflow-hidden bg-earth-brown/5">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={selectedProduct.image}
                  alt={selectedProduct.name}
                  className="w-full h-full object-cover"
                />
                <span className="absolute top-4 left-4 bg-accent-saffron text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow-sm">
                  {selectedProduct.badge}
                </span>
              </div>

              {/* Product Info side */}
              <div className="md:col-span-6 p-8 sm:p-10 flex flex-col justify-between space-y-6">
                <div className="space-y-4">
                  <div>
                    <h3 className="text-2xl sm:text-3xl font-display font-bold text-primary-green leading-snug">
                      {selectedProduct.name}
                    </h3>
                    <p className="text-sm text-earth-light italic font-sans mt-1">
                      {selectedProduct.engName}
                    </p>
                  </div>
                  
                  <div className="h-1.5 w-16 bg-accent-saffron rounded-full"></div>

                  <p className="text-base text-earth-brown leading-relaxed font-hindi pt-2">
                    {selectedProduct.description}
                  </p>

                  <div className="bg-cream-dark/50 border border-earth-brown/5 rounded-2xl p-4 space-y-2 mt-4">
                    <p className="text-xs text-primary-emerald font-sans font-semibold flex items-center gap-1.5">
                      <svg className="w-4 h-4 text-accent-saffron fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                      {t("navProducts") === "Products" ? "100% Pure & Organic Quality" : "100% शुद्ध एवं जैविक गुणवत्ता"}
                    </p>
                    <p className="text-xs text-earth-light font-hindi leading-relaxed">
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
