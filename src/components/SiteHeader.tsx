import React, { useEffect, useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { MessageCircle, Phone, ShoppingBag } from "lucide-react";
import {
  RADHE_KRISHNA_DISPLAY_PHONE,
  RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE,
  RADHE_KRISHNA_SECONDARY_PHONE,
  RADHE_KRISHNA_WHATSAPP_PHONE,
} from "@/utils/whatsapp";

export function SiteHeader({
  onOpenConsultation,
}: {
  onOpenConsultation?: (program?: string) => void;
}) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navItems: Array<{ label: string; hash?: string; to?: "/cultural-store" }> = [
    { label: "Home", hash: "hero" },
    { label: "About", hash: "about" },
    { label: "Cultural Store", to: "/cultural-store" },
    { label: "Experience", hash: "offerings" },
    { label: "Journeys", hash: "programs" },
    { label: "Academy", hash: "academy" },
    { label: "Seva", hash: "seva" },
    { label: "Tridevana", hash: "tridevana" },
    { label: "Contact", hash: "contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[#FFFDF8]/95 backdrop-blur-md border-b border-[#A9691C]/20 shadow-sm"
          : "bg-gradient-to-b from-[#FFFDF8]/95 via-[#FFFDF8]/75 to-transparent"
      }`}
    >
      {/* Top Contact Bar with Updated Numbers */}
      <div
        className={`border-b border-[#A9691C]/15 bg-[#FFF8E8]/95 transition-all duration-300 ${
          scrolled ? "py-1" : "py-1.5"
        }`}
      >
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 sm:px-6 lg:px-10 text-[11px] font-sans text-[#4B301B]">
          <span className="hidden md:inline-flex items-center gap-1.5 font-medium text-[#7A1717]">
            <span>Thrissur, Kerala · Cultural Store (Wholesale &amp; Retail) &amp; Temple Cafe</span>
          </span>

          <div className="flex w-full md:w-auto items-center justify-between md:justify-end gap-3 sm:gap-4">
            <div className="flex items-center gap-2.5 sm:gap-3.5">
              <a
                href={`tel:+${RADHE_KRISHNA_WHATSAPP_PHONE}`}
                className="inline-flex items-center gap-1 font-semibold text-[#7A1717] hover:text-[#D49D44] transition"
                aria-label={`Call primary phone ${RADHE_KRISHNA_DISPLAY_PHONE}`}
              >
                <Phone className="h-3 w-3 shrink-0" />
                <span>{RADHE_KRISHNA_DISPLAY_PHONE}</span>
              </a>
              <span className="text-[#D49D44]/60">|</span>
              <a
                href={`tel:+${RADHE_KRISHNA_SECONDARY_PHONE}`}
                className="inline-flex items-center gap-1 font-semibold text-[#4B301B] hover:text-[#7A1717] transition"
                aria-label={`Call secondary phone ${RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE}`}
              >
                <Phone className="h-3 w-3 shrink-0 text-[#A9691C]" />
                <span>{RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE}</span>
              </a>
            </div>

            <a
              href={`https://wa.me/${RADHE_KRISHNA_WHATSAPP_PHONE}`}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 rounded-full bg-[#138808]/10 border border-[#138808]/25 px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-[#138808] hover:bg-[#138808] hover:text-white transition"
            >
              <MessageCircle className="h-3 w-3" />
              <span>WhatsApp</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10 transition-all duration-300 ${
          scrolled ? "py-2" : "py-3 sm:py-4"
        }`}
      >
        <Link to="/" className="group flex items-center shrink-0" aria-label="Radhe Krishna Tapovan Home">
          <img
            src="/Logo.jpeg"
            alt="Radhe Krishna Tapovan Logo"
            className={`rounded-2xl object-cover border-none bg-transparent shadow-none group-hover:scale-105 transition-all duration-300 transform shrink-0 ${
              scrolled
                ? "h-14 w-14 sm:h-16 sm:w-16"
                : "h-16 w-16 sm:h-20 sm:w-20 md:h-24 md:w-24"
            }`}
          />
        </Link>

        {/* Desktop Navigation Links */}
        <nav aria-label="Primary Navigation" className="hidden items-center gap-4 xl:gap-6 lg:flex">
          {navItems.map((item) => {
            if (item.to) {
              const active = pathname === item.to;
              return (
                <Link
                  key={item.label}
                  to={item.to}
                  className={`inline-flex items-center gap-1.5 text-[11px] uppercase tracking-[0.18em] transition duration-200 font-semibold py-1 relative group ${
                    active ? "text-[#7A1717]" : "text-[#7A1717] hover:text-gold"
                  }`}
                >
                  <ShoppingBag className="h-3 w-3 text-[#D49D44]" />
                  <span>{item.label}</span>
                  <span
                    className={`absolute bottom-0 left-0 h-px bg-gold transition-all duration-300 ${
                      active ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            }

            if (isHome && item.hash) {
              return (
                <a
                  key={item.label}
                  href={`#${item.hash}`}
                  className="text-[11px] uppercase tracking-[0.18em] text-[#4B301B] transition duration-200 hover:text-gold font-medium py-1 relative group"
                >
                  {item.label}
                  <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
                </a>
              );
            }

            return (
              <Link
                key={item.label}
                to="/"
                hash={item.hash}
                className="text-[11px] uppercase tracking-[0.18em] text-[#4B301B] transition duration-200 hover:text-gold font-medium py-1 relative group"
              >
                {item.label}
                <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
              </Link>
            );
          })}
        </nav>

        {/* Animated Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="relative text-[#4B301B] lg:hidden focus:outline-none flex flex-col items-center justify-center gap-1.5 h-9 w-9 border-none bg-transparent shadow-none p-1 transition cursor-pointer"
          aria-label="Toggle navigation menu"
          aria-expanded={mobileMenuOpen}
        >
          <span
            className={`h-0.5 w-5 bg-[#4B301B] rounded-full transition-all duration-300 transform origin-center ${
              mobileMenuOpen ? "rotate-45 translate-y-[6.5px]" : ""
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-[#4B301B] rounded-full transition-all duration-300 ${
              mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
            }`}
          />
          <span
            className={`h-0.5 w-5 bg-[#4B301B] rounded-full transition-all duration-300 transform origin-center ${
              mobileMenuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
            }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#A9691C]/20 bg-[#FFFDF8]/98 px-6 py-6 backdrop-blur-xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-300 max-h-[80vh] overflow-y-auto">
          <nav aria-label="Mobile Navigation" className="flex flex-col gap-3 text-center">
            {navItems.map((item) => {
              if (item.to) {
                return (
                  <Link
                    key={item.label}
                    to={item.to}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-xs uppercase tracking-[0.25em] text-[#7A1717] hover:text-gold transition font-bold border-b border-[#A9691C]/15 inline-flex items-center justify-center gap-2"
                  >
                    <ShoppingBag className="h-3.5 w-3.5 text-[#D49D44]" />
                    <span>{item.label}</span>
                  </Link>
                );
              }

              if (isHome && item.hash) {
                return (
                  <a
                    key={item.label}
                    href={`#${item.hash}`}
                    onClick={() => setMobileMenuOpen(false)}
                    className="py-2 text-xs uppercase tracking-[0.25em] text-[#4B301B] hover:text-gold transition font-medium border-b border-[#A9691C]/15"
                  >
                    {item.label}
                  </a>
                );
              }

              return (
                <Link
                  key={item.label}
                  to="/"
                  hash={item.hash}
                  onClick={() => setMobileMenuOpen(false)}
                  className="py-2 text-xs uppercase tracking-[0.25em] text-[#4B301B] hover:text-gold transition font-medium border-b border-[#A9691C]/15"
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="pt-3 flex flex-col items-center gap-2 text-xs font-sans">
              <a
                href={`tel:+${RADHE_KRISHNA_WHATSAPP_PHONE}`}
                className="font-semibold text-[#7A1717] hover:text-gold"
              >
                Primary / WhatsApp: {RADHE_KRISHNA_DISPLAY_PHONE}
              </a>
              <a
                href={`tel:+${RADHE_KRISHNA_SECONDARY_PHONE}`}
                className="font-semibold text-[#4B301B] hover:text-[#7A1717]"
              >
                Secondary Phone: {RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE}
              </a>
              {onOpenConsultation && (
                <button
                  type="button"
                  onClick={() => {
                    setMobileMenuOpen(false);
                    onOpenConsultation("Spiritual Consultation");
                  }}
                  className="mt-2 btn-red-luxury rounded-md px-5 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] cursor-pointer"
                >
                  Book Consultation
                </button>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
