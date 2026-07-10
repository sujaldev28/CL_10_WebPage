"use client";

import React, { useState, useEffect } from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Navbar() {
  const { language, setLanguage, t } = useLanguage();
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 20) {
        setIsScrolled(true);
      } else {
        setIsScrolled(false);
      }
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { name: t("navHome"), href: "#home" },
    { name: t("navAbout"), href: "#about" },
    { name: t("navProducts"), href: "#products" },
    { name: t("navFeatures"), href: "#features" },
    { name: t("navGallery"), href: "#gallery" },
    { name: t("navContact"), href: "#contact" },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 font-hindi ${
        isScrolled
          ? "bg-cream-light/95 backdrop-blur-md shadow-md py-3 border-b border-earth-brown/5"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between">
          
          {/* Logo Brand Brand Text */}
          <a href="#home" className="flex items-center gap-2.5 sm:gap-3 group focus:outline-none">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src="/images/logo-brand.png"
              alt="जय एकलिंग लोगो"
              className="w-10 h-10 sm:w-12 sm:h-12 object-contain rounded-full border border-accent-saffron/30 bg-white/20 transition-transform duration-300 group-hover:scale-105"
            />
            <div className="flex flex-col">
              <span className="text-lg sm:text-xl lg:text-2xl font-display font-bold text-primary-green tracking-wide leading-none transition-colors group-hover:text-primary-light">
                {t("brandName")}
              </span>
              <span className="text-[9px] sm:text-[10px] text-accent-saffron font-sans font-bold tracking-wider uppercase mt-0.5">
                {t("brandSub")}
              </span>
            </div>
          </a>

          {/* Desktop Navigation Link List */}
          <div className="hidden lg:flex items-center space-x-6 xl:space-x-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className="text-earth-brown hover:text-primary-green font-medium transition-colors duration-200 relative after:absolute after:bottom-[-4px] after:left-0 after:w-0 after:h-[2px] after:bg-primary-green after:transition-all hover:after:w-full font-sans text-sm xl:text-base"
              >
                {link.name}
              </a>
            ))}
            
            {/* Language Toggle Button */}
            <button
              onClick={() => setLanguage(language === "hi" ? "en" : "hi")}
              className="bg-cream-dark hover:bg-cream-light text-primary-green border border-primary-green/20 hover:border-primary-green font-semibold px-3 py-1.5 xl:px-4 xl:py-2 rounded-full shadow-sm text-xs xl:text-sm transition-all duration-300 flex items-center gap-1.5 cursor-pointer"
            >
              <svg className="w-3.5 h-3.5 xl:w-4 xl:h-4 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m0 0l-3-3m3 3l3-3M12 21a9 9 0 110-18 9 9 0 010 18z" />
              </svg>
              {language === "hi" ? "English" : "हिंदी"}
            </button>

            <a
              href="https://wa.me/917014508339"
              target="_blank"
              rel="noopener noreferrer"
              className="bg-primary-green hover:bg-primary-light text-white font-semibold px-4 py-1.5 xl:px-5 xl:py-2 rounded-full shadow-md hover:shadow-lg transition-all duration-200 text-xs xl:text-sm flex items-center gap-2 hover:-translate-y-0.5"
            >
              <svg
                className="w-3.5 h-3.5 xl:w-4 xl:h-4 fill-current"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
              </svg>
              {t("navProducts") === "Products" ? "Order Now" : "ऑर्डर करें"}
            </a>
          </div>

          {/* Mobile Menu Button */}
          <div className="lg:hidden">
            <button
              onClick={() => setIsOpen(!isOpen)}
              className="text-earth-brown hover:text-primary-green focus:outline-none p-2 rounded-lg hover:bg-cream-dark/50 transition-colors"
              aria-label="Toggle menu"
            >
              {isOpen ? (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M6 18L18 6M6 6l12 12"
                  ></path>
                </svg>
              ) : (
                <svg
                  className="w-6 h-6"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M4 6h16M4 12h16M4 18h16"
                  ></path>
                </svg>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Drawer Overlay */}
      {isOpen && (
        <div className="fixed inset-0 z-40 bg-black/30 lg:hidden transition-opacity duration-300" onClick={() => setIsOpen(false)} />
      )}

      {/* Mobile Drawer Menu */}
      <div
        className={`fixed top-0 right-0 bottom-0 z-50 w-72 max-w-sm bg-cream-light border-l border-earth-brown/10 shadow-2xl p-6 lg:hidden transition-transform duration-300 ease-in-out transform ${
          isOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between mb-8 border-b border-earth-brown/10 pb-4">
          <span className="text-xl font-display font-bold text-primary-green">
            {t("brandName")}
          </span>
          <button
            onClick={() => setIsOpen(false)}
            className="text-earth-brown hover:text-primary-green p-1.5 rounded-lg hover:bg-cream-dark/50"
            aria-label="Close menu"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M6 18L18 6M6 6l12 12"
              ></path>
            </svg>
          </button>
        </div>

        <div className="flex flex-col space-y-4">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setIsOpen(false)}
              className="text-earth-brown hover:text-primary-green font-medium text-lg py-2 transition-colors duration-200 font-sans border-b border-earth-brown/5"
            >
              {link.name}
            </a>
          ))}
          
          {/* Mobile Language Toggle */}
          <button
            onClick={() => {
              setLanguage(language === "hi" ? "en" : "hi");
              setIsOpen(false);
            }}
            className="bg-cream-dark hover:bg-cream-light text-primary-green border border-primary-green/20 text-center font-semibold py-3 rounded-xl shadow-sm flex items-center justify-center gap-2 mt-4 cursor-pointer"
          >
            <svg className="w-4 h-4 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" d="M3.055 11H5a2 2 0 012 2v1a2 2 0 002 2 2 2 0 012 2v2.945M8 3.935V5.5A2.5 2.5 0 0010.5 8h.5a2 2 0 012 2 2 2 0 002 2h2m0 0l-3-3m3 3l3-3M12 21a9 9 0 110-18 9 9 0 010 18z" />
            </svg>
            {language === "hi" ? "English Mode" : "हिंदी मोड"}
          </button>

          <a
            href="https://wa.me/917014508339"
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setIsOpen(false)}
            className="bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3 rounded-xl shadow-md transition-all duration-200 mt-6 flex items-center justify-center gap-2"
          >
            <svg
              className="w-5 h-5 fill-current"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
            </svg>
            {t("navProducts") === "Products" ? "Order on WhatsApp" : "WhatsApp पर ऑर्डर करें"}
          </a>
        </div>
      </div>
    </nav>
  );
}
