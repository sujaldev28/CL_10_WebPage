"use client";

import React from "react";

export default function Contact() {
  const address = "गणपति फर्टिलाइजर के पास, सिंहपुर–कपासन, चित्तौड़गढ़ रोड, राजस्थान";
  const whatsappNumber = "+91 70145 08339";
  const email = "Jaieklinggoukripakendra@gmail.com";
  
  const mapEmbedUrl = "https://maps.google.com/maps?q=" + encodeURIComponent("Ganpati Fertilizers, Singhpur-Kapasan, Chittorgarh Road, Rajasthan, India") + "&t=&z=14&ie=UTF8&iwloc=&output=embed";
  const mapDirectionsUrl = "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent("Ganpati Fertilizers near Singhpur Kapasan Chittorgarh Road Rajasthan");
  const waLink = "https://wa.me/917014508339?text=" + encodeURIComponent("नमस्ते, मैं आपकी वेबसाइट से संपर्क कर रहा हूँ। मुझे आपके उत्पादों के संबंध में पूछताछ करनी है।");
  const emailLink = `mailto:${email}?subject=Inquiry%20from%20Website`;

  return (
    <section id="contact" className="py-24 bg-cream-dark/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
            संपर्क सूत्र
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green">
            हमसे संपर्क करें
          </h2>
          <div className="h-1.5 w-20 bg-accent-saffron rounded-full mx-auto"></div>
          <p className="text-earth-light font-hindi max-w-2xl mx-auto text-base sm:text-lg">
            हमारे ताज़ा A2 डेयरी उत्पादों को प्राप्त करने अथवा गौशाला भ्रमण हेतु किसी भी समय बेझिझक हमसे संपर्क करें।
          </p>
        </div>

        {/* Split Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-stretch">
          
          {/* Contact Details Column */}
          <div className="lg:col-span-5 flex flex-col justify-between space-y-8 bg-cream-light p-8 sm:p-10 rounded-3xl border border-earth-brown/5 shadow-md">
            <div className="space-y-6">
              <h3 className="text-2xl font-display font-bold text-primary-green">
                जय एकलिंग गिर गौकृपा केंद्र
              </h3>
              <p className="text-sm sm:text-base text-earth-light leading-relaxed font-hindi">
                हम आपके और आपके परिवार के स्वास्थ्य को सुदृढ़ बनाने के लिए प्रतिबद्ध हैं। तुरंत ऑर्डर करने या जानकारी के लिए नीचे दिए गए माध्यमों से जुड़ें।
              </p>

              <hr className="border-earth-brown/10" />

              {/* Info Cards */}
              <div className="space-y-6">
                
                {/* Address */}
                <div className="flex gap-4">
                  <span className="text-2xl mt-1">📍</span>
                  <div>
                    <h4 className="font-display font-semibold text-earth-brown">गौशाला का पता</h4>
                    <p className="text-sm text-earth-light leading-relaxed font-hindi mt-1">
                      {address}
                    </p>
                  </div>
                </div>

                {/* WhatsApp */}
                <div className="flex gap-4">
                  <span className="text-2xl mt-1">📲</span>
                  <div>
                    <h4 className="font-display font-semibold text-earth-brown">WhatsApp नंबर</h4>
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
                  <span className="text-2xl mt-1">📧</span>
                  <div>
                    <h4 className="font-display font-semibold text-earth-brown">ईमेल पता</h4>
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
                className="bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3 px-4 rounded-xl shadow text-sm flex items-center justify-center gap-2 transition-all duration-200"
              >
                📲 WhatsApp चैट
              </a>
              <a
                href={emailLink}
                className="bg-white hover:bg-cream-dark text-earth-brown border border-earth-brown/15 text-center font-semibold py-3 px-4 rounded-xl shadow text-sm flex items-center justify-center gap-2 transition-all duration-200"
              >
                📧 ईमेल भेजें
              </a>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="sm:col-span-2 bg-accent-saffron hover:bg-saffron-dark text-white text-center font-semibold py-3.5 px-4 rounded-xl shadow text-sm flex items-center justify-center gap-2 transition-all duration-200 hover:-translate-y-0.5"
              >
                📍 गूगल मैप्स पर देखें (दिशा-निर्देश)
              </a>
            </div>

          </div>

          {/* Interactive Map Column */}
          <div className="lg:col-span-7 relative h-[400px] lg:h-auto rounded-3xl overflow-hidden shadow-md border border-earth-brown/5 group">
            {/* Google Map Iframe */}
            <iframe
              src={mapEmbedUrl}
              className="w-full h-full border-0 grayscale-[15%] group-hover:grayscale-0 transition-all duration-500"
              allowFullScreen={true}
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              title="गौशाला का नक्शा"
            />
            
            {/* Floating Quick Navigation Trigger */}
            <div className="absolute bottom-4 right-4 bg-white/95 shadow-lg rounded-xl p-3 max-w-[200px] border border-earth-brown/5 backdrop-blur-md pointer-events-none group-hover:pointer-events-auto">
              <p className="text-xs text-earth-brown font-display font-bold">जय एकलिंग गौशाला</p>
              <p className="text-[10px] text-earth-light font-hindi leading-snug mt-1">गणपति फर्टिलाइजर के पास</p>
              <a
                href={mapDirectionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="text-[11px] text-primary-green hover:text-primary-light font-sans font-bold flex items-center gap-1 mt-2 hover:underline cursor-pointer"
              >
                दिशा निर्देश प्राप्त करें &rarr;
              </a>
            </div>
          </div>

        </div>

      </div>
    </section>
  );
}
