"use client";

import React, { useState, useEffect } from "react";

export default function Hero() {
  const images = [
    "/images/cow1.jpg",
    "/images/cow2.jpg",
    "/images/cow3.jpg",
    "/images/cow4.jpg",
    "/images/cow5.jpg",
  ];

  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveIndex((prev) => (prev + 1) % images.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [images.length]);

  return (
    <section id="home" className="relative h-screen flex items-center justify-center overflow-hidden bg-earth-brown">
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
      <div className="relative z-25 max-w-5xl mx-auto px-4 text-center mt-12">
        {/* Sub-headline / Brand Intro Badge */}
        <div className="inline-flex items-center gap-2 bg-accent-saffron/20 border border-accent-saffron/40 backdrop-blur-md px-4 py-2 rounded-full mb-6 animate-pulse">
          <span className="w-2 h-2 rounded-full bg-accent-saffron"></span>
          <span className="text-accent-saffron text-sm font-sans font-semibold tracking-wider">
            100% शुद्ध एवं जैविक गौशाला
          </span>
        </div>

        {/* Heading */}
        <h1 className="text-4xl sm:text-6xl md:text-7xl font-display font-bold text-white mb-6 drop-shadow-md leading-tight">
          जय एकलिंग गिर गौकृपा केंद्र
        </h1>

        {/* Subheading */}
        <p className="text-lg sm:text-2xl text-cream-light font-hindi max-w-3xl mx-auto mb-10 leading-relaxed font-light drop-shadow">
          शुद्ध गीर गाय के A2 उत्पाद – सीधे गौशाला से आपके घर तक
        </p>

        {/* Highlight Badges */}
        <div className="flex flex-wrap justify-center gap-4 sm:gap-6 mb-12">
          {[
            { text: "100% शुद्ध", icon: "🌱" },
            { text: "प्राकृतिक", icon: "🌿" },
            { text: "पारंपरिक बिलोना विधि", icon: "🧈" },
          ].map((badge, idx) => (
            <div
              key={idx}
              className="flex items-center gap-2 bg-white/10 hover:bg-white/20 transition-all duration-300 border border-white/20 px-4 py-2 rounded-full shadow-sm"
            >
              <span className="text-lg">{badge.icon}</span>
              <span className="text-white text-sm sm:text-base font-sans font-medium">
                {badge.text}
              </span>
            </div>
          ))}
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
          <a
            href="https://wa.me/917014508339"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto bg-primary-green hover:bg-primary-light text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-3 hover:-translate-y-0.5"
          >
            <svg
              className="w-6 h-6 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
            </svg>
            📲 WhatsApp पर ऑर्डर करें
          </a>

          <a
            href="#contact"
            className="w-full sm:w-auto bg-accent-saffron hover:bg-saffron-dark text-white font-semibold text-lg px-8 py-4 rounded-xl shadow-lg hover:shadow-xl transition-all duration-200 flex items-center justify-center gap-2 hover:-translate-y-0.5"
          >
            📍 लोकेशन देखें
          </a>

          <a
            href="#about"
            className="w-full sm:w-auto bg-white/10 hover:bg-white/20 text-white font-semibold text-lg px-8 py-4 rounded-xl border border-white/30 hover:border-white/50 transition-all duration-200 flex items-center justify-center gap-2"
          >
            🌿 हमारे बारे में
          </a>
        </div>
      </div>
    </section>
  );
}
