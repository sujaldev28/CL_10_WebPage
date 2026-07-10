"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Footer() {
  const { t } = useLanguage();

  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1HLLbKbYDK/",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M9 8H7v3h2v9h3v-9h3.6L16 8h-4V6.5c0-.8.2-1.1 1-1.1h3V2h-4c-3.3 0-5 1.7-5 5V8z" />
        </svg>
      ),
      hoverBg: "hover:bg-[#1877F2]",
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/jaieklinggoukripakendra",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 000 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
      hoverBg: "hover:bg-[#E4405F]",
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@jaieklinggoukripakendra",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
      hoverBg: "hover:bg-[#FF0000]",
    },
  ];

  const quickLinks = [
    { name: t("navHome"), href: "#home" },
    { name: t("navAbout"), href: "#about" },
    { name: t("navProducts"), href: "#products" },
    { name: t("navFeatures"), href: "#features" },
    { name: t("navGallery"), href: "#gallery" },
    { name: t("navContact"), href: "#contact" },
  ];

  return (
    <footer className="bg-earth-brown text-cream-light pt-16 pb-8 border-t-4 border-accent-saffron relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/logo-brand.png"
                alt="जय एकलिंग लोगो"
                className="w-12 h-12 object-contain rounded-full border border-accent-saffron bg-white/10"
              />
              <div>
                <h3 className="text-xl font-display font-bold text-white tracking-wide">
                  {t("heroHeading")}
                </h3>
                <p className="text-[10px] text-accent-saffron tracking-wider font-sans font-semibold uppercase">
                  Shuddh Gir Cow A2 Products
                </p>
              </div>
            </div>
            <p className="text-sm font-hindi opacity-75 max-w-sm leading-relaxed">
              {t("footerBrandDesc")}
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`w-10 h-10 rounded-full bg-white/10 ${social.hoverBg} hover:text-white flex items-center justify-center text-cream-light transition-all duration-300 transform hover:-translate-y-1 shadow-sm cursor-pointer`}
                  aria-label={social.name}
                >
                  {social.icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-4">
            <h4 className="text-lg font-display font-bold text-white border-l-3 border-accent-saffron pl-3">
              {t("footerQuickLinks")}
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream-light/80 hover:text-accent-saffron transition-colors duration-200 font-sans hover:underline flex items-center gap-1.5"
                  >
                    <svg className="w-3 h-3 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                    </svg>
                    {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-lg font-display font-bold text-white border-l-3 border-accent-saffron pl-3">
              {t("footerContactDetails")}
            </h4>
            <div className="space-y-4 font-hindi text-sm opacity-90 leading-relaxed">
              <div className="flex gap-3 items-start">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-accent-saffron mt-0.5">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path fillRule="evenodd" d="M5.05 4.05a7 7 0 119.9 9.9L10 18.9l-4.95-4.95a7 7 0 010-9.9zM10 11a2 2 0 100-4 2 2 0 000 4z" clipRule="evenodd" />
                  </svg>
                </div>
                <span>{t("contactAddressText")}</span>
              </div>
              <div className="flex gap-3 items-center">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary-light">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2 3a1 1 0 011-1h2.153a1 1 0 01.986.836l.74 4.435a1 1 0 01-.54 1.06l-1.548.773a11.037 11.037 0 006.105 6.105l.774-1.548a1 1 0 011.059-.54l4.435.74a1 1 0 01.836.986V17a1 1 0 01-1 1h-2C7.82 18 2 12.18 2 5V3z" />
                  </svg>
                </div>
                <a href="tel:+917014508339" className="font-sans font-semibold hover:text-accent-saffron hover:underline">
                  +91 70145 08339
                </a>
              </div>
              <div className="flex gap-3 items-center">
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-white/5 border border-white/10 flex items-center justify-center text-primary-light">
                  <svg className="w-4 h-4 fill-current" viewBox="0 0 20 20" xmlns="http://www.w3.org/2000/svg">
                    <path d="M2.003 5.884L10 9.882l7.997-3.998A2 2 0 0016 4H4a2 2 0 00-1.997 1.884z" />
                    <path d="M18 8.118l-8 4-8-4V14a2 2 0 002 2h12a2 2 0 002-2V8.118z" />
                  </svg>
                </div>
                <a href="mailto:Jaieklinggoukripakendra@gmail.com" className="font-sans font-semibold hover:text-accent-saffron hover:underline break-all">
                  Jaieklinggoukripakendra@gmail.com
                </a>
              </div>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 text-center text-xs text-cream-light/60 font-sans flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {new Date().getFullYear()} {t("footerCopyright")}
          </p>
          <p className="opacity-75">
            {t("footerSlogan")}
          </p>
        </div>

      </div>
    </footer>
  );
}
