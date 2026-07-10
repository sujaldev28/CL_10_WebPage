"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Hero() {
  const { t } = useLanguage();

  const images = [
    "/images/hero_bg1.png",
    "/images/hero_bg2.png",
    "/images/hero_bg3.png",
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="home" className="relative h-screen min-h-[680px] lg:min-h-[750px] flex items-center justify-center overflow-hidden bg-earth-brown">
      {/* Background Image Slideshow */}
      {images.map((image, idx) => (
        <div
          key={image}
          className={`absolute inset-0 z-0 bg-cover bg-center bg-no-repeat transition-opacity duration-1000 ease-in-out ${
            idx === activeIndex ? "opacity-60 scale-105 duration-[10000ms]" : "opacity-0 scale-100"
          }`}
          style={{ backgroundImage: `url('${image}')` }}
        />
      ))}

      {/* Dark Natural Overlay Gradient */}
      <div className="absolute inset-0 z-10 bg-gradient-to-t from-earth-brown/85 via-black/45 to-black/20" />
      
      {/* Cow/Organic Silhouette decorative overlay (subtle bottom wave) */}
      <div className="absolute bottom-0 left-0 right-0 z-20 pointer-events-none">
        <svg
          className="w-full fill-cream-light translate-y-[2px]"
          viewBox="0 0 1440 120"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path d="M0,96L80,85.3C160,75,320,53,480,58.7C640,64,800,96,960,96C1120,96,1280,64,1360,48L1440,32L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z"></path>
        </svg>
      </div>

      {/* Content Container */}
      <div className="relative z-25 max-w-5xl mx-auto px-4 text-center mt-8">
        
        {/* Sub-headline / Brand Intro Badge */}
        <div className="inline-flex items-center gap-2 bg-accent-saffron/20 border border-accent-saffron/40 backdrop-blur-md px-3.5 py-1.5 rounded-full mb-3 sm:mb-4 animate-pulse">
          <span className="w-1.5 h-1.5 rounded-full bg-accent-saffron"></span>
          <span className="text-accent-saffron text-xs sm:text-sm font-sans font-semibold tracking-wider">
            {t("heroBadge")}
          </span>
        </div>

        {/* Brand Logo Emblem (Scaled for compact responsiveness) */}
        <div className="flex justify-center mb-3 sm:mb-4 animate-float">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/images/logo-brand.png"
            alt={t("heroHeading") + " लोगो"}
            className="w-20 h-20 sm:w-24 sm:h-24 md:w-28 md:h-28 object-contain rounded-full border-2 border-accent-saffron shadow-xl bg-white/5 backdrop-blur-sm"
          />
        </div>

        {/* Heading */}
        <h1 className="text-3xl sm:text-5xl md:text-6xl font-display font-bold text-white mb-3 sm:mb-4 drop-shadow-md leading-tight">
          {t("heroHeading")}
        </h1>

        {/* Subheading */}
        <p className="text-sm sm:text-lg md:text-xl text-cream-light font-hindi max-w-2xl mx-auto mb-6 sm:mb-8 leading-relaxed font-light drop-shadow">
          {t("heroSubheading")}
        </p>

        {/* Highlight Badges (Compact layout to fit cleanly) */}
        <div className="flex flex-wrap justify-center gap-3 sm:gap-4 mb-8 sm:mb-10">
          {/* Badge 1: 100% शुद्ध */}
          <div className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 px-3.5 py-1.5 rounded-full shadow-sm">
            <svg className="w-4 h-4 text-accent-saffron fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
              <path fillRule="evenodd" d="M6.267 3.455a.75.75 0 00-.708-.522H3.5a.75.75 0 00-.75.75v16c0 .414.336.75.75.75h12.5a.75.75 0 00.75-.75v-16a.75.75 0 00-.75-.75h-2.059a.75.75 0 00-.707.522L12.015 5.5h-4.03L6.267 3.455z" clipRule="evenodd" />
              <path d="M6.25 10a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5h-7.5zM6.25 13a.75.75 0 000 1.5h7.5a.75.75 0 000-1.5h-7.5zM9 7a1 1 0 11-2 0 1 1 0 012 0z" />
            </svg>
            <span className="text-white text-xs sm:text-sm font-sans font-medium">{t("heroBadgePure")}</span>
          </div>

          {/* Badge 2: प्राकृतिक */}
          <div className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 px-3.5 py-1.5 rounded-full shadow-sm">
            <svg className="w-4 h-4 text-primary-light fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L7.33 18C12 18 19 15 21 8C22 4.5 20.5 2 20.5 2C20.5 2 18 3 17 8M12.03 14.71C9.64 14.47 7.77 13.23 7.77 13.23C7.77 13.23 9.42 11.71 11.81 11.95C14.2 12.19 16.07 13.43 16.07 13.43C16.07 13.43 14.42 14.95 12.03 14.71Z" />
            </svg>
            <span className="text-white text-xs sm:text-sm font-sans font-medium">{t("heroBadgeNatural")}</span>
          </div>

          {/* Badge 3: पारंपरिक बिलोना विधि */}
          <div className="flex items-center gap-1.5 bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 px-3.5 py-1.5 rounded-full shadow-sm">
            <svg className="w-4 h-4 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
            </svg>
            <span className="text-white text-xs sm:text-sm font-sans font-medium">{t("heroBadgeBilona")}</span>
          </div>
        </div>

        {/* Action Buttons (Compact layout) */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 max-w-2xl mx-auto">
          <a
            href="https://wa.me/917014508339"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-primary-green hover:bg-primary-light text-white font-semibold text-base px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
            </svg>
            {t("heroOrderBtn")}
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto bg-accent-saffron hover:bg-saffron-dark text-white font-semibold text-base px-6 py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            <svg className="w-4 h-4 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            {t("heroLocationBtn")}
          </a>

          <a
            href="#about"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold text-base px-6 py-3 rounded-xl border border-white/30 hover:border-white/50 transition-all duration-200 flex items-center justify-center gap-2"
          >
            <svg className="w-4 h-4 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 16h-1v-4h-1m1-4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            {t("heroAboutBtn")}
          </a>
        </div>
      </div>
    </section>
  );
}
