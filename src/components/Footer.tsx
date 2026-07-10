"use client";

import React from "react";

export default function Footer() {
  const socialLinks = [
    {
      name: "Facebook",
      href: "https://www.facebook.com/share/1HLLbKbYDK/",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M22 12c0-5.52-4.48-10-10-10S2 6.48 2 12c0 4.84 3.44 8.87 8 9.8V15H8v-3h2V9.5C10 7.57 11.57 6 13.5 6H16v3h-2c-.55 0-1 .45-1 1v2h3v3h-3v6.95c4.56-.93 8-4.96 8-9.75z" />
        </svg>
      ),
    },
    {
      name: "Instagram",
      href: "https://www.instagram.com/jaieklinggoukripakendra",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.051C.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z" />
        </svg>
      ),
    },
    {
      name: "YouTube",
      href: "https://youtube.com/@jaieklinggoukripakendra",
      icon: (
        <svg className="w-5 h-5 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M23.498 6.163a3.003 3.003 0 00-2.11-2.11C19.517 3.545 12 3.545 12 3.545s-7.517 0-9.388.507a3.003 3.003 0 00-2.11 2.11C0 8.033 0 12 0 12s0 3.967.502 5.837a3.003 3.003 0 002.11 2.11c1.871.507 9.388.507 9.388.507s7.517 0 9.388-.507a3.003 3.003 0 002.11-2.11C24 15.967 24 12 24 12s0-3.967-.502-5.837zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
        </svg>
      ),
    },
  ];

  const quickLinks = [
    { name: "मुख्य", href: "#home" },
    { name: "हमारे बारे में", href: "#about" },
    { name: "उत्पाद", href: "#products" },
    { name: "विशेषताएँ", href: "#features" },
    { name: "गैलरी", href: "#gallery" },
    { name: "संपर्क करें", href: "#contact" },
  ];

  return (
    <footer className="bg-earth-brown text-cream-light pt-16 pb-8 border-t-4 border-accent-saffron relative z-10">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Footer Top */}
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <h3 className="text-2xl font-display font-bold text-white tracking-wide">
              जय एकलिंग गिर गौकृपा केंद्र
            </h3>
            <p className="text-xs text-accent-saffron tracking-wider font-sans font-semibold uppercase">
              Shuddh Gir Cow A2 Products
            </p>
            <p className="text-sm font-hindi opacity-75 max-w-sm leading-relaxed">
              हमारा उद्देश्य हर परिवार तक शुद्ध, पौष्टिक और भरोसेमंद डेयरी उत्पाद पहुँचाना है। गुणवत्ता और स्वच्छता हमारी पहचान है।
            </p>
            {/* Social Icons */}
            <div className="flex space-x-4 pt-2">
              {socialLinks.map((social) => (
                <a
                  key={social.name}
                  href={social.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-white/10 hover:bg-accent-saffron hover:text-white p-2.5 rounded-full text-cream-light transition-all duration-300 transform hover:-translate-y-1 shadow-sm"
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
              त्वरित संपर्क
            </h4>
            <ul className="grid grid-cols-2 md:grid-cols-1 gap-2.5">
              {quickLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-cream-light/80 hover:text-accent-saffron transition-colors duration-200 font-sans hover:underline flex items-center gap-1.5"
                  >
                    <span>🌿</span> {link.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Details */}
          <div className="md:col-span-4 space-y-4">
            <h4 className="text-lg font-display font-bold text-white border-l-3 border-accent-saffron pl-3">
              संपर्क विवरण
            </h4>
            <div className="space-y-3 font-hindi text-sm opacity-80 leading-relaxed">
              <p className="flex gap-2">
                <span>📍</span>
                <span>गणपति फर्टिलाइजर के पास, सिंहपुर–कपासन, चित्तौड़गढ़ रोड, राजस्थान</span>
              </p>
              <p className="flex gap-2">
                <span>📞</span>
                <a href="tel:+917014508339" className="font-sans font-semibold hover:text-accent-saffron hover:underline">
                  +91 70145 08339
                </a>
              </p>
              <p className="flex gap-2">
                <span>✉️</span>
                <a href="mailto:Jaieklinggoukripakendra@gmail.com" className="font-sans font-semibold hover:text-accent-saffron hover:underline break-all">
                  Jaieklinggoukripakendra@gmail.com
                </a>
              </p>
            </div>
          </div>

        </div>

        {/* Footer Bottom */}
        <div className="pt-8 text-center text-xs text-cream-light/60 font-sans flex flex-col sm:flex-row items-center justify-between gap-4">
          <p>
            &copy; {new Date().getFullYear()} जय एकलिंग गिर गौकृपा केंद्र. सर्वाधिकार सुरक्षित।
          </p>
          <p className="opacity-75">
            Designed for health and longevity.
          </p>
        </div>

      </div>
    </footer>
  );
}
