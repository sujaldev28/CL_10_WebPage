"use client";

import React from "react";

export default function About() {
  return (
    <section id="about" className="py-24 bg-cream-light relative overflow-hidden">
      {/* Decorative leaf SVGs in background */}
      <div className="absolute top-10 left-[-5%] w-32 h-32 opacity-5 pointer-events-none text-primary-green">
        <svg fill="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
          <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L7.33,18C12,18 19,15 21,8C22,4.5 20.5,2 20.5,2C20.5,2 18,3 17,8M12.03,14.71C9.64,14.47 7.77,13.23 7.77,13.23C7.77,13.23 9.42,11.71 11.81,11.95C14.2,12.19 16.07,13.43 16.07,13.43C16.07,13.43 14.42,14.95 12.03,14.71Z" />
        </svg>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          
          {/* Image Side with Premium Border and Overlay */}
          <div className="lg:col-span-5 relative group">
            {/* Saffron background border effect */}
            <div className="absolute inset-0 bg-accent-saffron/10 rounded-2xl translate-x-4 translate-y-4 group-hover:translate-x-2 group-hover:translate-y-2 transition-all duration-500 ease-out z-0" />
            
            {/* Green thick border decoration */}
            <div className="absolute -top-3 -left-3 w-16 h-16 border-t-4 border-l-4 border-primary-green rounded-tl-xl z-20 pointer-events-none" />
            <div className="absolute -bottom-3 -right-3 w-16 h-16 border-b-4 border-r-4 border-primary-green rounded-br-xl z-20 pointer-events-none" />

            <div className="relative overflow-hidden rounded-2xl shadow-xl z-10 aspect-[4/3] sm:aspect-square">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/images/cow2.jpg"
                alt="गीर गाय गौशाला"
                className="w-full h-full object-cover transform hover:scale-105 transition-transform duration-700 ease-out"
                loading="lazy"
              />
            </div>

            {/* floating badge */}
            <div className="absolute -bottom-6 -left-6 bg-white shadow-lg rounded-2xl p-4 flex items-center gap-3 z-20 animate-float border border-earth-brown/5 max-w-[200px] sm:max-w-none">
              <div className="p-2 bg-primary-green/10 text-primary-green rounded-lg">
                <svg className="w-6 h-6 fill-current" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
                  <path d="M17,8C8,10 5.9,16.17 3.82,21.34L5.71,22L7.33,18C12,18 19,15 21,8C22,4.5 20.5 2 20.5 2C20.5 2 18 3 17,8M12.03,14.71C9.64,14.47 7.77,13.23 7.77,13.23C7.77,13.23 9.42,11.71 11.81,11.95C14.2,12.19 16.07,13.43 16.07,13.43C16.07,13.43 14.42,14.95 12.03,14.71Z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-earth-light font-sans font-medium">गौसेवा सर्वोपरि</p>
                <p className="text-sm font-semibold text-primary-green font-sans">प्राकृतिक एवं सात्विक</p>
              </div>
            </div>
          </div>

          {/* Text/Content Side */}
          <div className="lg:col-span-7 space-y-8 mt-6 lg:mt-0 lg:pl-6">
            <div className="space-y-4">
              <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
                हमारा उद्देश्य
              </span>
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green leading-tight">
                हमारे बारे में
              </h2>
              <div className="h-1.5 w-20 bg-accent-saffron rounded-full"></div>
            </div>

            <div className="space-y-6 text-earth-brown leading-relaxed font-hindi text-base sm:text-lg">
              <p className="font-semibold text-primary-emerald text-lg sm:text-xl">
                जय एकलिंग गिर गौकृपा केंद्र में आपका स्वागत है।
              </p>
              <p>
                हम गीर गाय के शुद्ध एवं प्राकृतिक उत्पाद उपलब्ध कराते हैं। हमारा उद्देश्य हर परिवार तक शुद्ध, पौष्टिक और भरोसेमंद डेयरी उत्पाद पहुँचाना है। 
              </p>
              <p>
                गुणवत्ता, स्वच्छता और ग्राहक संतुष्टि हमारी पहली प्राथमिकता है। हम गायों के खान-पान, स्वास्थ्य and दूध दुहने की पूरी प्रक्रिया में स्वच्छता के कड़े मानकों का पालन करते हैं।
              </p>
            </div>

            {/* Core Mission Cards */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 pt-4">
              {[
                {
                  title: "१००% शुद्धता",
                  desc: "कोई मिलावट नहीं, पूर्ण प्राकृतिक रूप से तैयार",
                  icon: (
                    <svg className="w-8 h-8 text-accent-saffron fill-none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4M7.835 4.697a3.42 3.42 0 001.946-.806 3.42 3.42 0 014.438 0 3.42 3.42 0 001.946.806 3.42 3.42 0 013.138 3.138 3.42 3.42 0 00.806 1.946 3.42 3.42 0 010 4.438 3.42 3.42 0 00-.806 1.946 3.42 3.42 0 01-3.138 3.138 3.42 3.42 0 00-1.946.806 3.42 3.42 0 01-4.438 0 3.42 3.42 0 00-1.946-.806 3.42 3.42 0 01-3.138-3.138 3.42 3.42 0 00-.806-1.946 3.42 3.42 0 010-4.438 3.42 3.42 0 00.806-1.946 3.42 3.42 0 013.138-3.138z" />
                    </svg>
                  ),
                },
                {
                  title: "परम स्वच्छता",
                  desc: "सुरक्षित पैकिंग व स्वच्छ वितरण प्रक्रिया",
                  icon: (
                    <svg className="w-8 h-8 text-primary-green" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z" />
                    </svg>
                  ),
                },
                {
                  title: "सीधे गौशाला से",
                  desc: "ताज़े उत्पाद सीधे आपके द्वार पर उपलब्ध",
                  icon: (
                    <svg className="w-8 h-8 text-accent-saffron" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                    </svg>
                  ),
                },
              ].map((item, idx) => (
                <div
                  key={idx}
                  className="bg-cream-dark/50 hover:bg-cream-dark transition-all duration-300 p-5 rounded-xl border border-earth-brown/5 flex flex-col items-center text-center group"
                >
                  <div className="mb-3 transform group-hover:scale-110 transition-transform duration-300">
                    {item.icon}
                  </div>
                  <h3 className="font-display font-semibold text-primary-green text-lg mb-2">
                    {item.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-earth-light leading-relaxed font-sans">
                    {item.desc}
                  </p>
                </div>
              ))}
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
