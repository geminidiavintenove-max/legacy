/**
 * Navbar — Legacy Solutions
 * Design: Navy background, gold accents, sticky with blur on scroll
 */

import { useState, useEffect } from "react";
import { Menu, X, Phone } from "lucide-react";

const WHATSAPP_NUMBER = "5543920018318";
const WHATSAPP_URL = `https://wa.me/${WHATSAPP_NUMBER}`;

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Crédito Consignado", href: "#credito" },
    { label: "Como Funciona", href: "#processo" },
    { label: "Vantagens", href: "#vantagens" },
    { label: "Sobre Nós", href: "#sobre" },
    { label: "Depoimentos", href: "#depoimentos" },
  ];

  const scrollTo = (href: string) => {
    const el = document.querySelector(href);
    if (el) el.scrollIntoView({ behavior: "smooth" });
    setIsOpen(false);
  };

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[oklch(0.20_0.06_255)] shadow-2xl"
          : "bg-[oklch(0.20_0.06_255/0.95)] backdrop-blur-md"
      }`}
    >
      <div className="container">
        <div className="flex items-center justify-between h-20">
          {/* Logo */}
          <a
            href="#"
            className="flex items-center gap-3 group"
            onClick={(e) => { e.preventDefault(); window.scrollTo({ top: 0, behavior: "smooth" }); }}
          >
            <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-[oklch(0.72_0.12_75)] to-[oklch(0.58_0.14_72)] flex items-center justify-center shadow-lg">
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M3 21V9L12 3L21 9V21H15V15H9V21H3Z" fill="oklch(0.15 0.02 255)" strokeWidth="0"/>
                <rect x="10" y="15" width="4" height="6" fill="oklch(0.15 0.02 255)"/>
              </svg>
            </div>
            <div>
              <div className="font-bold text-white text-lg leading-none" style={{ fontFamily: "'Playfair Display', serif" }}>
                Legacy
              </div>
              <div className="text-[oklch(0.72_0.12_75)] text-xs font-semibold tracking-widest uppercase leading-none mt-0.5" style={{ fontFamily: "'Source Sans 3', sans-serif" }}>
                Solutions
              </div>
            </div>
          </a>

          {/* Desktop Nav */}
          <div className="hidden lg:flex items-center gap-8">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-white/80 hover:text-[oklch(0.72_0.12_75)] text-sm font-medium tracking-wide transition-colors duration-200"
                style={{ fontFamily: "'Source Sans 3', sans-serif" }}
              >
                {link.label}
              </button>
            ))}
          </div>

          {/* CTA */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={WHATSAPP_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 text-white/80 hover:text-[oklch(0.72_0.12_75)] text-sm font-medium transition-colors"
            >
              <Phone size={16} />
              (43) 92001-8318
            </a>
            <button
              onClick={() => scrollTo("#simulacao")}
              className="btn-gold px-6 py-2.5 rounded-lg text-sm font-bold tracking-wide uppercase"
            >
              Simular Agora
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button
            className="lg:hidden text-white p-2"
            onClick={() => setIsOpen(!isOpen)}
          >
            {isOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="lg:hidden bg-[oklch(0.18_0.06_255)] border-t border-white/10 py-4">
          <div className="container flex flex-col gap-2">
            {navLinks.map((link) => (
              <button
                key={link.href}
                onClick={() => scrollTo(link.href)}
                className="text-white/80 hover:text-[oklch(0.72_0.12_75)] text-base font-medium py-3 text-left border-b border-white/5 transition-colors"
              >
                {link.label}
              </button>
            ))}
            <div className="pt-4 flex flex-col gap-3">
              <a
                href={WHATSAPP_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-2 text-white/80 text-sm"
              >
                <Phone size={16} />
                (43) 92001-8318
              </a>
              <button
                onClick={() => scrollTo("#simulacao")}
                className="btn-gold px-6 py-3 rounded-lg text-sm font-bold tracking-wide uppercase w-full"
              >
                Simular Agora
              </button>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
