"use client";

import React from "react";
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

  const products: Product[] = [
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

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const encodedMsg = encodeURIComponent(product.whatsappMessage);
            const waLink = `https://wa.me/917014508339?text=${encodedMsg}`;

            return (
              <div
                key={product.id}
                className="bg-cream-light rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-earth-brown/5 flex flex-col group hover:-translate-y-1.5"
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
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-primary-green leading-snug group-hover:text-primary-light transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-earth-light italic font-sans mt-0.5">
                      {product.engName}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-earth-brown leading-relaxed font-hindi flex-grow">
                    {product.description}
                  </p>

                  <div className="border-t border-earth-brown/10 pt-4 mt-auto">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3 rounded-xl shadow transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <svg
                        className="w-4 h-4 fill-current"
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
            );
          })}
        </div>

      </div>
    </section>
  );
}
