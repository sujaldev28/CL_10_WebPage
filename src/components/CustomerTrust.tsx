"use client";

import React, { useState, useEffect } from "react";

interface Testimonial {
  name: string;
  location: string;
  quote: string;
  rating: number;
}

export default function CustomerTrust() {
  const trustIndicators = [
    {
      title: "प्राकृतिक उत्पाद",
      desc: "बिना किसी मिलावट के शुद्ध और जैविक तरीके से निर्मित",
      icon: (
        <svg className="w-6 h-6 text-primary-green fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17 8C8 10 5.9 16.17 3.82 21.34L5.71 22L7.33 18C12 18 19 15 21 8C22 4.5 20.5 2 20.5 2C20.5 2 18 3 17 8M12.03 14.71C9.64 14.47 7.77 13.23 7.77 13.23C7.77 13.23 9.42 11.71 11.81 11.95C14.2 12.19 16.07 13.43 16.07 13.43C16.07 13.43 14.42 14.95 12.03 14.71Z" />
        </svg>
      ),
    },
    {
      title: "रोज़ाना ताज़ा",
      desc: "प्रतिदिन सुबह-शाम ताज़ा दूध व डेयरी उत्पाद उपलब्ध",
      icon: (
        <svg className="w-6 h-6 text-primary-green fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
        </svg>
      ),
    },
    {
      title: "पारंपरिक बिलोना",
      desc: "हाथ से मथने की वैदिक बिलोना विधि से घी का निर्माण",
      icon: (
        <svg className="w-6 h-6 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M19.428 15.428a2 2 0 00-1.022-.547l-2.387-.477a6 6 0 00-3.86.517l-.318.158a6 6 0 01-3.86.517L6.05 15.21a2 2 0 00-1.806.547M8 4h8l-1 1v5.172a2 2 0 00.586 1.414l5 5c1.26 1.26.367 3.414-1.415 3.414H4.828c-1.782 0-2.674-2.154-1.414-3.414l5-5A2 2 0 009 10.172V5L8 4z" />
        </svg>
      ),
    },
    {
      title: "स्वच्छ पैकेजिंग",
      desc: "कड़े सुरक्षा व स्वच्छता मानकों के साथ सुरक्षित पैकिंग",
      icon: (
        <svg className="w-6 h-6 text-primary-green fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
        </svg>
      ),
    },
    {
      title: "सीधे गौशाला से",
      desc: "बीच में कोई बिचौलिया नहीं, सीधे हमारे खेत से आपके घर तक",
      icon: (
        <svg className="w-6 h-6 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
        </svg>
      ),
    },
  ];

  const testimonials: Testimonial[] = [
    {
      name: "रमेश शर्मा",
      location: "चित्तौड़गढ़",
      quote: "यहाँ का A2 बिलोना घी लाजवाब है! इसकी सौंधी खुशबू और दानेदार बनावट मेरे बचपन की याद दिलाती है जब घर पर दादी घी बनाती थीं। पूर्णतः शुद्ध और सात्विक।",
      rating: 5,
    },
    {
      name: "सुनीता चौधरी",
      location: "कपासन",
      quote: "हमारे बच्चे पहले पैकेट का दूध पीने में आनाकानी करते थे, लेकिन अब वे बड़े चाव से 'जय एकलिंग गौकृपा' का दूध पीते हैं। इसकी प्राकृतिक मिठास और ताज़गी बेहतरीन है।",
      rating: 5,
    },
    {
      name: "विकास कुमार",
      location: "सिंहपुर",
      quote: "दही और ठंडी छाछ की गुणवत्ता सबसे बेहतरीन है। पैकिंग पूरी तरह से स्वच्छ और सीलबंद होती है। WhatsApp पर ऑर्डर करना बहुत ही आसान है, तुरंत रिप्लाई मिल जाता है।",
      rating: 5,
    },
  ];

  const [currentIdx, setCurrentIdx] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIdx((prev) => (prev + 1) % testimonials.length);
    }, 6000);
    return () => clearInterval(interval);
  }, [testimonials.length]);

  return (
    <section className="py-24 bg-cream-dark/20 relative overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
          
          {/* Trust Cards Side */}
          <div className="lg:col-span-6 space-y-8">
            <div className="space-y-4">
              <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
                विश्वसनीयता
              </span>
              <h2 className="text-3xl sm:text-4xl font-display font-bold text-primary-green leading-tight">
                ग्राहकों का अटूट विश्वास
              </h2>
              <div className="h-1.5 w-20 bg-accent-saffron rounded-full"></div>
            </div>

            {/* List of Indicators */}
            <div className="space-y-6">
              {trustIndicators.map((indicator, idx) => (
                <div key={idx} className="flex gap-4 items-start group">
                  <div className="flex-shrink-0 w-12 h-12 bg-white rounded-xl shadow-sm border border-earth-brown/5 flex items-center justify-center text-2xl group-hover:scale-110 transition-transform duration-300">
                    {indicator.icon}
                  </div>
                  <div>
                    <h3 className="text-lg font-display font-semibold text-earth-brown group-hover:text-primary-green transition-colors">
                      {indicator.title}
                    </h3>
                    <p className="text-sm text-earth-light leading-relaxed font-hindi mt-1">
                      {indicator.desc}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Testimonial Side */}
          <div className="lg:col-span-6">
            <div className="relative bg-cream-light border border-earth-brown/5 rounded-3xl p-8 sm:p-12 shadow-xl overflow-hidden">
              
              {/* Saffron background accent */}
              <div className="absolute top-0 right-0 w-24 h-24 bg-accent-saffron/5 rounded-bl-full pointer-events-none" />
              
              {/* Quote Mark Decoration */}
              <span className="text-8xl text-accent-saffron/10 font-serif absolute left-6 top-8 pointer-events-none select-none">
                “
              </span>

              {/* Slider Content */}
              <div className="relative z-10 min-h-[220px] flex flex-col justify-between">
                <div className="space-y-6">
                  {/* Rating Stars */}
                  <div className="flex text-accent-saffron gap-1">
                    {Array.from({ length: testimonials[currentIdx].rating }).map((_, i) => (
                      <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 20 20">
                        <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                      </svg>
                    ))}
                  </div>
                  {/* Quote */}
                  <p className="text-base sm:text-lg text-earth-brown italic leading-relaxed font-hindi relative">
                    {testimonials[currentIdx].quote}
                  </p>
                </div>

                {/* Author Info */}
                <div className="flex justify-between items-center border-t border-earth-brown/10 pt-6 mt-8">
                  <div>
                    <h4 className="font-display font-bold text-primary-green text-lg">
                      {testimonials[currentIdx].name}
                    </h4>
                    <p className="text-xs text-earth-light font-sans mt-0.5">
                      {testimonials[currentIdx].location} (राजस्थान)
                    </p>
                  </div>
                  
                  {/* Slider controls */}
                  <div className="flex gap-2">
                    {testimonials.map((_, idx) => (
                      <button
                        key={idx}
                        onClick={() => setCurrentIdx(idx)}
                        className={`w-3 h-3 rounded-full transition-all duration-300 ${
                          idx === currentIdx ? "bg-primary-green w-6" : "bg-earth-brown/20"
                        }`}
                        aria-label={`Show testimonial ${idx + 1}`}
                      />
                    ))}
                  </div>
                </div>

              </div>

            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
