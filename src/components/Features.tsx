"use client";

import React from "react";

interface Feature {
  title: string;
  description: string;
  icon: React.ReactNode;
}

export default function Features() {
  const features: Feature[] = [
    {
      title: "100% शुद्ध एवं प्राकृतिक उत्पाद",
      description: "हमारे उत्पादों में किसी भी प्रकार के रसायन, मिलावट या कृत्रिम सुगंध का उपयोग नहीं किया जाता है। बिल्कुल शुद्ध सात्विक उत्पाद।",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 3v1m0 16v1m9-9h-1M4 12H3m15.364-6.364l-.707.707M6.343 17.657l-.707.707m0-12.728l.707.707m12.728 12.728l.707-.707M12 8a4 4 0 100 8 4 4 0 000-8z"></path>
        </svg>
      ),
    },
    {
      title: "गीर गाय का A2 दूध",
      description: "गीर गायों का दूध सुपाच्य A2 बीटा-केसीन प्रोटीन से भरपूर होता है, जो बच्चों और बुजुर्गों के स्वास्थ्य व विकास के लिए सर्वोत्तम माना जाता है।",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z"></path>
        </svg>
      ),
    },
    {
      title: "पारंपरिक बिलोना विधि से बना घी",
      description: "दूध को उबालकर, दही जमाकर और लकड़ी के मथने से मथकर मक्खन निकाला जाता है। फिर उसे धीमी आंच पर तपाकर शुद्ध घी तैयार होता है।",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2-1.343 2-3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
    },
    {
      title: "स्वच्छ एवं सुरक्षित पैकिंग",
      description: "दूध दुहने से लेकर पैकेजिंग तक हर चरण में स्वच्छता का विशेष ध्यान रखा जाता है ताकि पोषक तत्व सुरक्षित रहें और जीवाणु प्रवेश न कर सकें।",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path>
        </svg>
      ),
    },
    {
      title: "ताज़े उत्पाद",
      description: "हमारे उत्पाद बासी स्टॉक में नहीं रखे जाते। नियमित रूप से ताज़ा दूध, छाछ और दही आपकी सेवा में उपलब्ध कराया जाता है।",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"></path>
        </svg>
      ),
    },
    {
      title: "WhatsApp पर आसान ऑर्डर",
      description: "कॉल या जटिल वेबसाइटों की आवश्यकता नहीं। केवल एक सिंगल क्लिक पर सीधे WhatsApp संदेश भेजकर अपनी डिलीवरी सुनिश्चित करें।",
      icon: (
        <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z"></path>
        </svg>
      ),
    },
  ];

  return (
    <section id="features" className="py-24 bg-cream-light relative overflow-hidden">
      {/* Decorative BG Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(#5C4033_1px,transparent_1px)] [background-size:24px_24px] opacity-[0.015]" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-20 space-y-4">
          <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
            हमारी विशेषताएँ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green">
            हमें क्यों चुनें?
          </h2>
          <div className="h-1.5 w-20 bg-accent-saffron rounded-full mx-auto"></div>
          <p className="text-earth-light font-hindi text-base sm:text-lg">
            जय एकलिंग गिर गौकृपा केंद्र से खरीदे जाने वाले प्रत्येक उत्पाद में आपको शुद्धता और विश्वसनीयता की सर्वोत्तम गारंटी मिलती है।
          </p>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {features.map((feature, idx) => (
            <div
              key={idx}
              className="bg-cream-dark/20 hover:bg-cream-dark/50 transition-all duration-300 p-8 rounded-2xl border border-earth-brown/5 flex flex-col items-start gap-5 group hover:shadow-md"
            >
              {/* Icon Frame */}
              <div className="p-3 bg-primary-green/10 rounded-xl text-primary-green group-hover:bg-primary-green group-hover:text-white transition-all duration-300">
                {feature.icon}
              </div>

              {/* Title & Desc */}
              <div className="space-y-3">
                <h3 className="text-lg sm:text-xl font-display font-semibold text-earth-brown group-hover:text-primary-green transition-colors">
                  {feature.title}
                </h3>
                <p className="text-sm sm:text-base text-earth-light leading-relaxed font-hindi">
                  {feature.description}
                </p>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}
