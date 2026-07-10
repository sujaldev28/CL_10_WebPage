import React from "react";
import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import About from "@/components/About";
import Products from "@/components/Products";
import Features from "@/components/Features";
import CustomerTrust from "@/components/CustomerTrust";
import Gallery from "@/components/Gallery";
import CTA from "@/components/CTA";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import ScrollToTop from "@/components/ScrollToTop";

export default function Home() {
  return (
    <>
      <Navbar />
      
      <main className="flex-grow">
        <Hero />
        <About />
        <Products />
        <Features />
        <CustomerTrust />
        <Gallery />
        <CTA />
        <Contact />
      </main>

      <Footer />
      
      <ScrollToTop />
    </>
  );
}
