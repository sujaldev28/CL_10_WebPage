"use client";

import React from "react";
import { useLanguage } from "@/context/LanguageContext";

export default function Contact() {
  const { t } = useLanguage();

  const address = t("contactAddressText");
  const whatsappNumber = "+91 70145 08339";
  const email = "Jaieklinggoukripakendra@gmail.com";
  
  const mapEmbedUrl = "https://maps.google.com/maps?q=" + encodeURIComponent("Ganpati Fertilizers, Singhpur-Kapasan, Chittorgarh Road, Rajasthan, India") + "&t=&z=14&ie=UTF8&iwloc=&output=embed";
  const mapDirectionsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Ganpati Fertilizers near Singhpur Kapasan Chittorgarh Road Rajasthan");
  const waLink = "https://wa.me/917014508339?text=" + encodeURIComponent(
    t("navProducts") === "Products"
      ? "Hello, I am contacting you from the website. I want to inquire about your products."
      : "नमस्ते, मैं आपकी वेबसाइट से संपर्क कर रहा हूँ। मुझे आपके उत्पादों के संबंध में पूछताछ करनी है।"
  );
  const emailLink = `mailto:${email}?subject=Inquiry%20from%20Website`;

  return (
    <section id="contact" className="py-24 bg-cream-dark/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
            {t("contactSub")}
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green">
            {t("contactTitle")}
          </h2>
          <div className="h-1.5 w-20 bg-accent-saffron rounded-full mx-auto"></div>
          <p className="text-earth-light font-hindi max-w-2xl mx-auto text-base sm:text-lg">
            {t("contactDesc")}
          </p>
        </div>

        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-7 flex flex-col justify-between space-y-8 bg-cream-light p-8 sm:p-10 rounded-3xl border border-earth-brown/5 shadow-md">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-primary-green">
                {t("heroHeading")}
              </h3>
              <p className="text-sm sm:text-base text-earth-light leading-relaxed font-hindi">
                {t("contactIntro")}
              </p>

              <hr className="border-earth-brown/10" />

              {/* Info Cards */}
              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-accent-saffron/10 text-accent-saffron rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-earth-brown">{t("contactAddressTitle")}</h4>
                    <p className="text-sm text-earth-light leading-relaxed font-hindi mt-1">
                      {address}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-green/10 text-primary-green rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 5a2 2 0 012-2h3.28a1 1 0 01.94.725l.548 2.2a1 1 0 01-.321.988l-1.305.98a10.582 10.582 0 004.872 4.872l.98-1.305a1 1 0 01.988-.321l2.2.548a1 1 0 01.725.94V19a2 2 0 01-2 2h-1C9.716 21 3 14.284 3 6V5z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-earth-brown">{t("contactPhoneTitle")}</h4>
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm text-primary-green hover:text-primary-light font-sans font-semibold block mt-1 hover:underline"
                    >
                      {whatsappNumber}
                    </a>
                  </div>
                </div>

                {/* Email */}
                <div className="flex gap-4">
                  <div className="flex-shrink-0 w-10 h-10 bg-primary-green/10 text-primary-green rounded-lg flex items-center justify-center">
                    <svg className="w-5 h-5 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h4 className="font-display font-semibold text-earth-brown">{t("contactEmailTitle")}</h4>
                    <a
                      href={emailLink}
                      className="text-sm text-primary-green hover:text-primary-light font-sans font-semibold block mt-1 hover:underline break-all"
                    >
                      {email}
                    </a>
                  </div>
                </div>

              </div>
            </div>

            {/* Quick Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-earth-brown/10">
              <a
                href={waLink}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3 px-4 rounded-xl shadow text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
                </svg>
                {t("contactBtnChat")}
              </a>
              <a
                href={emailLink}
                className="bg-white hover:bg-cream-dark text-earth-brown border border-earth-brown/15 text-center font-semibold py-3 px-4 rounded-xl shadow text-sm flex items-center justify-center gap-2 transition-all duration-200 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
                </svg>
                {t("contactBtnEmail")}
              </a>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 bg-accent-saffron hover:bg-saffron-dark text-white text-center font-semibold py-3.5 px-4 rounded-xl shadow text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5 cursor-pointer"
              >
                <svg className="w-4 h-4 fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                  <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                </svg>
                {t("contactBtnMap")}
              </a>
            </div>

          </div>

          {/* Interactive Map Column */}
          <div className="lg:col-span-5 relative w-full h-[400px] sm:h-[450px] lg:h-[520px] rounded-3xl overflow-hidden shadow-md border border-earth-brown/5 group">
            {/* Google Map Iframe */}
            <iframe
              src={mapEmbedUrl}
              className="w-full h-full border-0 grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title={t("contactMapTitle")}
            />
            
            {/* Floating Quick Navigation Trigger */}
            <div className="absolute bottom-4 right-4 bg-white/95 shadow-lg rounded-xl p-3 max-w-[200px] border border-earth-brown/5 backdrop-blur-md pointer-events-none group-hover:pointer-events-auto">
              <p className="text-xs text-earth-brown font-display font-bold">{t("contactMapSubtitle")}</p>
              <p className="text-[10px] text-earth-light font-hindi leading-snug mt-1">{t("contactMapDetails")}</p>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-primary-green hover:text-primary-light font-sans font-bold flex items-center gap-1 mt-2 hover:underline cursor-pointer pointer-events-auto"
              >
                {t("contactMapGetDirections")} &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
