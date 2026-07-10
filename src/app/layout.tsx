import type { Metadata } from "next";
import { Poppins, Rozha_One, Martel } from "next/font/google";
import { LanguageProvider } from "@/context/LanguageContext";
import "./globals.css";

const poppins = Poppins({
  weight: ["300", "400", "500", "600", "700"],
  subsets: ["latin", "devanagari"],
  variable: "--font-poppins",
  display: "swap",
});

const rozhaOne = Rozha_One({
  weight: "400",
  subsets: ["latin", "devanagari"],
  variable: "--font-rozha",
  display: "swap",
});

const martel = Martel({
  weight: ["400", "700"],
  subsets: ["latin", "devanagari"],
  variable: "--font-martel",
  display: "swap",
});

export const metadata: Metadata = {
  title: "जय एकलिंग गिर गौकृपा केंद्र | शुद्ध गीर गाय के A2 उत्पाद",
  description: "जय एकलिंग गिर गौकृपा केंद्र से शुद्ध गीर गाय का A2 बिलोना घी, ताज़ा दूध, दही, छाछ और देसी शहद सीधे गौशाला से प्राप्त करें।",
  keywords: [
    "जय एकलिंग गिर गौकृपा केंद्र",
    "Gir Cow",
    "A2 Milk",
    "Bilona Ghee",
    "Organic Dairy",
    "Pure Ghee",
    "Chittorgarh",
    "Singhpur",
    "Gaushala",
    "A2 Products",
    "गीर गाय का घी",
    "A2 दूध चित्तौड़गढ़",
    "पारंपरिक बिलोना घी"
  ],
  authors: [{ name: "जय एकलिंग गिर गौकृपा केंद्र" }],
  openGraph: {
    title: "जय एकलिंग गिर गौकृपा केंद्र | शुद्ध गीर गाय के A2 उत्पाद",
    description: "शुद्ध गीर गाय के A2 उत्पाद – सीधे गौशाला से आपके घर तक। 100% शुद्ध, प्राकृतिक और पारंपरिक बिलोना विधि से निर्मित घी व डेयरी उत्पाद।",
    url: "https://jaieklinggoukripakendra.com",
    siteName: "जय एकलिंग गिर गौकृपा केंद्र",
    locale: "hi_IN",
    type: "website",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  const schemaData = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "name": "जय एकलिंग गिर गौकृपा केंद्र",
    "description": "शुद्ध गीर गाय के A2 उत्पाद – सीधे गौशाला से आपके घर तक",
    "telephone": "+91 70145 08339",
    "url": "https://jaieklinggoukripakendra.com",
    "address": {
      "@type": "PostalAddress",
      "streetAddress": "Near Ganpati Fertilizers, Singhpur-Kapasan",
      "addressLocality": "Singhpur",
      "addressRegion": "Rajasthan",
      "addressCountry": "IN"
    },
    "openingHoursSpecification": {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
        "Sunday"
      ],
      "opens": "06:00",
      "closes": "21:00"
    },
    "priceRange": "$$"
  };

  return (
    <html
      lang="hi"
      className={`${poppins.variable} ${rozhaOne.variable} ${martel.variable} h-full scroll-smooth`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
        />
      </head>
      <body className="min-h-full flex flex-col bg-cream-light text-earth-brown antialiased selection:bg-primary-green/20 selection:text-primary-green">
        <LanguageProvider>
          {children}
        </LanguageProvider>
      </body>
    </html>
  );
}
