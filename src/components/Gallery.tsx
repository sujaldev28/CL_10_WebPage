"use client";

import React, { useState, useEffect, useCallback } from "react";

interface GalleryImage {
  src: string;
  alt: string;
  title: string;
  aspectClass: string;
}

export default function Gallery() {
  const images: GalleryImage[] = [
    {
      src: "/images/gallery_ghee.png",
      alt: "शुद्ध दानेदार गीर गाय का A2 बिलोना घी",
      title: "A2 बिलोना घी",
      aspectClass: "aspect-[4/3]",
    },
    {
      src: "/images/gallery_milk.png",
      alt: "कैल्शियम और पोषक तत्वों से भरपूर ताज़ा A2 दूध",
      title: "ताज़ा A2 दूध",
      aspectClass: "aspect-[4/3]",
    },
    {
      src: "/images/gallery_bilona.png",
      alt: "मिट्टी के बर्तन और लकड़ी के मंथन से घी बनाने की पारंपरिक विधि",
      title: "पारंपरिक बिलोना मंथन",
      aspectClass: "aspect-[4/3]",
    },
    {
      src: "/images/gallery_cow.png",
      alt: "गौशाला के हरे-भरे मैदानों में चरती हुई सुंदर गीर गाय",
      title: "गीर गाय चराई",
      aspectClass: "aspect-[4/3]",
    },
    {
      src: "/images/gallery_honey.png",
      alt: "जैविक और प्राकृतिक फूलों के रस से तैयार देसी शहद",
      title: "देसी जंगली शहद",
      aspectClass: "aspect-[4/3]",
    },
    {
      src: "/images/gallery_curd.png",
      alt: "मिट्टी के कुल्हड़ में जमाया गया गाढ़ा और मलाईदार सात्विक दही",
      title: "ताज़ा मलाईदार दही",
      aspectClass: "aspect-[4/3]",
    },
  ];

  const [selectedIdx, setSelectedIdx] = useState<number | null>(null);

  const handleNext = useCallback(() => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx + 1) % images.length);
    }
  }, [selectedIdx, images.length]);

  const handlePrev = useCallback(() => {
    if (selectedIdx !== null) {
      setSelectedIdx((selectedIdx - 1 + images.length) % images.length);
    }
  }, [selectedIdx, images.length]);

  const handleClose = useCallback(() => {
    setSelectedIdx(null);
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIdx === null) return;
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "Escape") handleClose();
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIdx, handleNext, handlePrev, handleClose]);

  return (
    <section id="gallery" className="py-24 bg-cream-light relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
            गौशाला की झलकियाँ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green">
            फोटो गैलरी
          </h2>
          <div className="h-1.5 w-20 bg-accent-saffron rounded-full mx-auto"></div>
          <p className="text-earth-light font-hindi max-w-2xl mx-auto text-base sm:text-lg">
            हमारी गौशाला के जीवंत चित्र, जहाँ गायों को एक प्राकृतिक, तनावमुक्त और वात्सल्यपूर्ण माहौल में रखा जाता है।
          </p>
        </div>

        {/* Gallery Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {images.map((image, idx) => (
            <div
              key={idx}
              onClick={() => setSelectedIdx(idx)}
              className={`relative overflow-hidden rounded-3xl group cursor-pointer shadow-md hover:shadow-2xl transition-all duration-500 ease-out border border-earth-brown/5 ${image.aspectClass}`}
            >
              {/* Image */}
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={image.src}
                alt={image.alt}
                className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />

              {/* Hover Dark/Blur Overlay */}
              <div className="absolute inset-0 bg-gradient-to-t from-primary-emerald/90 via-primary-green/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6" />

              {/* Text Hover Content */}
              <div className="absolute bottom-0 left-0 right-0 p-6 translate-y-6 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-400 ease-out z-10">
                <p className="text-xs text-accent-saffron font-sans font-bold tracking-wider uppercase mb-1">
                  गौकृपा झलक
                </p>
                <h3 className="text-white text-lg sm:text-xl font-display font-bold">
                  {image.title}
                </h3>
              </div>
            </div>
          ))}
        </div>

      </div>

      {/* Lightbox Modal */}
      {selectedIdx !== null && (
        <div className="fixed inset-0 z-50 bg-black/95 flex items-center justify-center p-4 sm:p-8 backdrop-blur-sm transition-opacity duration-300">
          
          {/* Close Area */}
          <div className="absolute inset-0 cursor-default" onClick={handleClose} />

          {/* Close Button */}
          <button
            onClick={handleClose}
            className="absolute top-6 right-6 text-white hover:text-accent-saffron bg-white/10 hover:bg-white/20 p-2.5 rounded-full z-55 transition-colors focus:outline-none"
            aria-label="Close lightbox"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Previous Arrow Button */}
          <button
            onClick={handlePrev}
            className="absolute left-4 sm:left-8 text-white hover:text-accent-saffron bg-white/10 hover:bg-white/20 p-3 rounded-full z-55 transition-colors focus:outline-none"
            aria-label="Previous image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>

          {/* Image Containment Frame */}
          <div className="relative max-w-5xl max-h-[80vh] z-10 flex flex-col items-center justify-center">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={images[selectedIdx].src}
              alt={images[selectedIdx].alt}
              className="max-w-full max-h-[70vh] rounded-xl object-contain shadow-2xl border border-white/10"
            />
            {/* Description at the bottom */}
            <div className="mt-4 text-center max-w-lg px-4">
              <h4 className="text-white text-lg sm:text-xl font-display font-semibold">
                {images[selectedIdx].title}
              </h4>
              <p className="text-xs sm:text-sm text-gray-400 font-hindi mt-1.5 leading-relaxed">
                {images[selectedIdx].alt}
              </p>
            </div>
          </div>

          {/* Next Arrow Button */}
          <button
            onClick={handleNext}
            className="absolute right-4 sm:right-8 text-white hover:text-accent-saffron bg-white/10 hover:bg-white/20 p-3 rounded-full z-55 transition-colors focus:outline-none"
            aria-label="Next image"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
            </svg>
          </button>

          {/* Page Indicators */}
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 text-gray-400 font-sans text-sm z-55 bg-black/40 px-4 py-1.5 rounded-full border border-white/15">
            {selectedIdx + 1} / {images.length}
          </div>

        </div>
      )}

    </section>
  );
}
