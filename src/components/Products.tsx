"use client";

import React from "react";

interface Product {
  id: number;
  name: string;
  engName: string;
  description: string;
  image: string;
  badge: string;
  whatsappMessage: string;
}

export default function Products() {
  const products: Product[] = [
    {
      id: 1,
      name: "गीर गाय का A2 बिलोना घी",
      engName: "Pure Gir Cow A2 Bilona Ghee",
      description: "पारंपरिक वैदिक बिलोना (मंथन) विधि से मिट्टी के बर्तन में पकाया गया अत्यंत पौष्टिक, दानेदार और सुगंधित घी।",
      image: "/images/cow3.jpg",
      badge: "सर्वाधिक लोकप्रिय",
      whatsappMessage: "नमस्ते, मुझे 'गीर गाय का A2 बिलोना घी' ऑर्डर करना है। कृपया विवरण साझा करें।",
    },
    {
      id: 2,
      name: "ताज़ा गीर गाय का दूध",
      engName: "Fresh Gir Cow A2 Milk",
      description: "गायों को स्वच्छ वातावरण में पाला जाता है। प्रोटीन, कैल्शियम और प्राकृतिक मिठास से भरपूर शुद्ध ताज़ा A2 दूध।",
      image: "/images/cow4.jpg",
      badge: "ताजा दैनिक",
      whatsappMessage: "नमस्ते, मुझे 'ताज़ा गीर गाय का दूध' ऑर्डर करना है। कृपया डिलीवरी की जानकारी दें।",
    },
    {
      id: 3,
      name: "ठंडी छाछ",
      engName: "Refreshing Chilled Buttermilk",
      description: "गर्मियों का प्राकृतिक उपहार। ताज़ा दही से मथी हुई, जीरा और मसालों के मेल से बनी सुपाच्य ठंडी छाछ।",
      image: "/images/cow5.jpg",
      badge: "प्राकृतिक सुपाच्य",
      whatsappMessage: "नमस्ते, मुझे 'ठंडी छाछ' ऑर्डर करनी है। कृपया जानकारी भेजें।",
    },
    {
      id: 4,
      name: "ताज़ा दही",
      engName: "Creamy Fresh Curd",
      description: "गीर गाय के शुद्ध दूध से जमाया गया गाढ़ा, मलाईदार और प्रोबायोटिक्स से भरपूर पाचन के लिए उत्तम ताज़ा दही।",
      image: "/images/cow1.jpg",
      badge: "गुणवत्ता प्रमाणित",
      whatsappMessage: "नमस्ते, मुझे 'ताज़ा दही' ऑर्डर करना है। कृपया विवरण भेजें।",
    },
    {
      id: 5,
      name: "देसी शहद",
      engName: "Pure Raw Desi Honey",
      description: "गौशाला के प्राकृतिक और स्वच्छ परिवेश के पास स्थित फूलों से तैयार पूर्णतः प्राकृतिक, बिना किसी मिलावट का शुद्ध शहद।",
      image: "/images/cow2.jpg",
      badge: "100% प्राकृतिक",
      whatsappMessage: "नमस्ते, मुझे 'देसी शहद' ऑर्डर करना है। कृपया मूल्य और मात्रा बताएं।",
    },
  ];

  return (
    <section id="products" className="py-24 bg-cream-dark/30 relative">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto mb-16 space-y-4">
          <span className="text-accent-saffron font-sans font-bold text-sm tracking-widest uppercase block">
            सीधे गौशाला से
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-primary-green">
            हमारे सर्वोत्तम A2 उत्पाद
          </h2>
          <div className="h-1.5 w-20 bg-accent-saffron rounded-full mx-auto"></div>
          <p className="text-earth-light font-hindi max-w-2xl mx-auto text-base sm:text-lg">
            गायों की पूर्ण सेवा और पारंपरिक तरीकों का उपयोग कर तैयार किए गए हमारे सात्विक उत्पाद, जो आपकी सेहत का ध्यान रखते हैं।
          </p>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => {
            const encodedMsg = encodeURIComponent(product.whatsappMessage);
            const waLink = `https://wa.me/917014508339?text=${encodedMsg}`;

            return (
              <div
                key={product.id}
                className="bg-cream-light rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 border border-earth-brown/5 flex flex-col group hover:-translate-y-1.5"
              >
                {/* Product Image Container */}
                <div className="relative aspect-[4/3] overflow-hidden bg-earth-brown/5">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover transform group-hover:scale-105 transition-transform duration-500 ease-out"
                    loading="lazy"
                  />
                  {/* Badge */}
                  <span className="absolute top-4 left-4 bg-accent-saffron text-white text-xs font-sans font-semibold px-3 py-1 rounded-full shadow-sm">
                    {product.badge}
                  </span>
                  
                  {/* Green Bottom Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-60 pointer-events-none" />
                </div>

                {/* Card Body */}
                <div className="p-6 sm:p-8 flex flex-col flex-grow space-y-4">
                  <div>
                    <h3 className="text-xl sm:text-2xl font-display font-bold text-primary-green leading-snug group-hover:text-primary-light transition-colors">
                      {product.name}
                    </h3>
                    <p className="text-xs text-earth-light italic font-sans mt-0.5">
                      {product.engName}
                    </p>
                  </div>

                  <p className="text-sm sm:text-base text-earth-brown leading-relaxed font-hindi flex-grow">
                    {product.description}
                  </p>

                  <div className="border-t border-earth-brown/10 pt-4 mt-auto">
                    <a
                      href={waLink}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="w-full bg-primary-green hover:bg-primary-light text-white text-center font-semibold py-3 rounded-xl shadow transition-all duration-200 flex items-center justify-center gap-2"
                    >
                      <svg
                        className="w-4 h-4 fill-current"
                        viewBox="0 0 24 24"
                        xmlns="http://www.w3.org/2000/svg"
                      >
                        <path d="M.057 24l1.687-6.163c-1.041-1.804-1.588-3.849-1.587-5.946C.06 5.348 5.397.01 12.008.01c3.202.001 6.212 1.246 8.477 3.514 2.266 2.268 3.507 5.28 3.505 8.484-.004 6.657-5.34 11.997-11.953 11.997-2.005-.001-3.973-.502-5.724-1.457L0 24zm6.59-4.846c1.6.95 3.188 1.449 4.725 1.451 5.436 0 9.86-4.37 9.863-9.73.001-2.597-1.002-5.037-2.824-6.861C16.59 2.19 14.156.96 11.554.96c-5.448 0-9.873 4.372-9.877 9.734-.002 1.902.5 3.758 1.45 5.397L2.082 22l6.094-1.597-1.53 1.05z" />
                      </svg>
                      📲 WhatsApp ऑर्डर करें
                    </a>
                  </div>
                </div>

              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}
