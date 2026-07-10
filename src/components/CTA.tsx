"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function CTA() {
  const { t } = useLanguage();
  
  const waLink = "https://wa.me/917014508339?text=" + encodeURIComponent(
    t("navProducts") === "Products"
      ? "Hello, I would like to inquire about Jai Ekling Gir Goukripa Kendra products and place an order."
      : "नमस्ते, मुझे जय एकलिंग गिर गौकृपा केंद्र के शुद्ध A2 उत्पादों के बारे में जानकारी चाहिए और ऑर्डर करना है।"
  );

  return (
    <section className="relative py-24 overflow-hidden bg-earth-brown">
      {/* Background Image with Cover */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat opacity-25 scale-105"
        style={{ backgroundImage: `url('/images/hero_bg3.png')` }}
      />

      {/* Deep Forest Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-r from-primary-green/95 via-primary-emerald/90 to-earth-brown/90" />

      {/* Saffron Glowing Orb Decoration */}
      <div className="absolute top-[-50%] right-[-10%] w-[500px] h-[500px] bg-accent-saffron/10 rounded-full blur-[120px] pointer-events-none" />

      <div className="relative z-10 max-w-5xl mx-auto px-4 text-center space-y-8">
        
        {/* Decorative Badge */}
        <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase bg-white/10 px-4 py-1.5 rounded-full border border-white/15">
          {t("ctaSub")}
        </span>

        {/* Title */}
        <h2 className="text-3xl sm:text-5xl font-display font-bold text-white leading-tight drop-shadow-sm max-w-3xl mx-auto">
          {t("ctaTitle")}
        </h2>

        {/* Subtitle */}
        <p className="text-base sm:text-lg text-cream-light font-hindi max-w-2xl mx-auto opacity-90 leading-relaxed">
          {t("ctaDesc")}
        </p>

        {/* Button */}
        <div className="pt-4">
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex bg-accent-saffron hover:bg-saffron-dark text-white font-bold text-lg px-10 py-4.5 rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 gap-3 items-center hover:-translate-y-1 cursor-pointer"
          >
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
            </svg>
            {t("ctaBtn")}
          </a>
        </div>
      </div>
    </section>
  );
}
