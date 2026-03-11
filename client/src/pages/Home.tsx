/**
 * Legacy Solutions — Home Page
 * Design: "Autoridade Dourada" — Navy + Gold Premium
 * Fonts: Playfair Display (headings) + Source Sans 3 (body)
 * Layout: Asymmetric sections alternating light/dark backgrounds
 */

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import HeroSection from "@/components/HeroSection";
import StatsBar from "@/components/StatsBar";
import BanksSection from "@/components/BanksSection";
import ProcessSection from "@/components/ProcessSection";
import AdvantagesSection from "@/components/AdvantagesSection";
import SolutionsSection from "@/components/SolutionsSection";
import AboutSection from "@/components/AboutSection";
import TestimonialsSection from "@/components/TestimonialsSection";
import CtaSection from "@/components/CtaSection";
import FaqSection from "@/components/FaqSection";
import LocationSection from "@/components/LocationSection";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";

export default function Home() {
  useEffect(() => {
    // Intersection Observer for scroll animations
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("visible");
          }
        });
      },
      { threshold: 0.1, rootMargin: "0px 0px -50px 0px" }
    );

    const elements = document.querySelectorAll(".animate-fade-up");
    elements.forEach((el) => observer.observe(el));

    return () => observer.disconnect();
  }, []);

  return (
    <div className="min-h-screen overflow-x-hidden">
      <Navbar />
      <HeroSection />
      <StatsBar />
      <BanksSection />
      <ProcessSection />
      <AdvantagesSection />
      <SolutionsSection />
      <AboutSection />
      <TestimonialsSection />
      <CtaSection />
      <FaqSection />
      <LocationSection />
      <Footer />
      <WhatsAppFloat />
    </div>
  );
}
