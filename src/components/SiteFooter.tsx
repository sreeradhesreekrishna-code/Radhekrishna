import React, { useState } from "react";
import { Link, useRouterState } from "@tanstack/react-router";
import { ChevronRight, Instagram, MapPin, MessageCircle, Youtube } from "lucide-react";
import {
  RADHE_KRISHNA_DISPLAY_PHONE,
  RADHE_KRISHNA_MAPS_URL,
  RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE,
  RADHE_KRISHNA_SECONDARY_PHONE,
  RADHE_KRISHNA_WHATSAPP_PHONE,
} from "@/utils/whatsapp";
import { TEMPLE_CAFE_MAPS_URL } from "@/data/culturalStoreData";

export function SiteFooter({
  onOpenConsultation,
  onOpenLegal,
}: {
  onOpenConsultation?: (program?: string) => void;
  onOpenLegal: (type: "privacy" | "terms" | "refund") => void;
}) {
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);
  const pathname = useRouterState({ select: (s) => s.location.pathname });
  const isHome = pathname === "/";

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  const renderSectionLink = (label: string, hash: string, extraClass = "") =>
    isHome ? (
      <a href={`#${hash}`} className={`hover:text-gold transition ${extraClass}`}>
        {label}
      </a>
    ) : (
      <Link to="/" hash={hash} className={`hover:text-gold transition ${extraClass}`}>
        {label}
      </Link>
    );

  return (
    <footer className="border-t border-[#D49D44]/30 bg-[#2B1208] text-[#FFF8E8] pt-14 pb-10 relative">
      <div className="mx-auto max-w-7xl px-6 lg:px-10">
        {/* Temple Office & Trust Management Combined Header */}
        <div className="mb-14 rounded-2xl border-2 border-[#D49D44]/50 bg-gradient-to-br from-[#5A1F16] via-[#2B1208] to-[#5A1F16] p-8 sm:p-12 shadow-2xl">
          <div className="text-center max-w-2xl mx-auto mb-8">
            <span className="text-xs uppercase tracking-[0.25em] text-[#EEC87B] font-bold block mb-2">
              Connect &amp; Contribute
            </span>
            <h3 className="font-display text-2xl sm:text-4xl text-[#FFF8E8] font-normal">
              Temple Office &amp; Trust Management
            </h3>
            <p className="mt-2 font-sans text-sm text-[#FFF8E8]/85">
              We warmly welcome your inquiries, cultural store orders, donations, and temple visits.
            </p>
            <div className="gold-line mt-3 mx-auto w-24" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
            <div className="p-5 rounded-xl bg-[#2B1208]/90 border border-[#D49D44]/30 shadow-md space-y-2">
              <span className="text-xs uppercase tracking-wider text-[#EEC87B] font-bold block">
                Temple Office &amp; Cultural Store Address
              </span>
              <div className="font-sans text-sm text-[#FFF8E8]/90 space-y-0.5">
                <p className="font-semibold text-[#FFFDF8]">Radhe Krishna Tapovan</p>
                <p>Door no 444, Mission Quarters, Aristo road, Eastfort</p>
                <p>Chembukkavu, Thrissur, Kerala 680001</p>
              </div>
            </div>

            <div className="p-5 rounded-xl bg-[#2B1208]/90 border border-[#D49D44]/30 shadow-md space-y-2">
              <span className="text-xs uppercase tracking-wider text-[#EEC87B] font-bold block">
                Trust Management
              </span>
              <div className="font-sans text-sm text-[#FFF8E8]/90 space-y-1.5">
                <p>
                  <span className="font-medium text-[#EEC87B]">Primary / WhatsApp: </span>
                  <a
                    href={`https://wa.me/${RADHE_KRISHNA_WHATSAPP_PHONE}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-[#FFF8E8] hover:text-[#EEC87B] font-semibold transition"
                  >
                    {RADHE_KRISHNA_DISPLAY_PHONE}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-[#EEC87B]">Secondary Phone: </span>
                  <a
                    href={`tel:+${RADHE_KRISHNA_SECONDARY_PHONE}`}
                    className="text-[#FFF8E8] hover:text-[#EEC87B] font-semibold transition"
                  >
                    {RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE}
                  </a>
                </p>
                <p>
                  <span className="font-medium text-[#EEC87B]">Email: </span>
                  <a
                    href="mailto:sreeradhesreekrishna@gmail.com"
                    className="text-[#FFF8E8] hover:text-[#EEC87B] font-semibold transition"
                  >
                    sreeradhesreekrishna@gmail.com
                  </a>
                </p>
                <div className="pt-1 flex items-center gap-3 text-xs">
                  <span className="font-medium text-[#EEC87B]">Follow Us: </span>
                  <a
                    href="https://www.instagram.com/radhekrishna_tapovan?utm_source=qr&stkn=OGc2MHQ4ZHEzYjhv"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FFF8E8] hover:text-[#EEC87B] transition underline underline-offset-2"
                  >
                    <Instagram className="h-3.5 w-3.5 text-[#EEC87B]" />
                    <span>Instagram</span>
                  </a>
                  <span className="text-[#D49D44]/40">·</span>
                  <a
                    href="https://youtube.com/@radhekrishnathapovan?si=Slh6R9t0ZWY1l2qo"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#FFF8E8] hover:text-[#EEC87B] transition underline underline-offset-2"
                  >
                    <Youtube className="h-3.5 w-3.5 text-[#EEC87B]" />
                    <span>YouTube</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className="text-center border-t border-[#D49D44]/30 pt-6">
            <p className="font-display text-base sm:text-lg text-[#EEC87B] italic">
              “May the grace of the Divine be with you always, and may your devotion lead to infinite blessings for you and your family.”
            </p>
            <div className="mt-6 flex flex-wrap justify-center gap-3">
              {onOpenConsultation ? (
                <button
                  onClick={() => onOpenConsultation("Connect with Temple Office")}
                  className="rounded-md bg-gradient-to-r from-[#EEC87B] to-[#D49D44] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] hover:brightness-105 transition cursor-pointer shadow-md inline-flex items-center gap-2"
                >
                  <span>Connect with Temple Office</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              ) : (
                <a
                  href={`https://wa.me/${RADHE_KRISHNA_WHATSAPP_PHONE}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-md bg-gradient-to-r from-[#EEC87B] to-[#D49D44] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] hover:brightness-105 transition cursor-pointer shadow-md inline-flex items-center gap-2"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Connect on WhatsApp</span>
                </a>
              )}
            </div>
          </div>
        </div>

        {/* Main Footer Links & Newsletter */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Left: Newsletter */}
          <div className="lg:col-span-5 space-y-4">
            <div className="flex items-center gap-3">
              <img
                src="/Logo.jpeg"
                alt="Radhe Krishna Tapovan Logo"
                className="h-20 w-20 sm:h-24 sm:w-24 rounded-2xl object-cover border-none bg-transparent shadow-none shrink-0"
              />
              <div className="font-display text-base tracking-[0.15em] text-[#EEC87B] font-medium">
                RADHE KRISHNA TAPOVAN
              </div>
            </div>

            <p className="text-xs text-[#EEC87B] italic">
              "Live in devotion. Serve with love. Awaken the soul."
            </p>

            <div className="pt-2">
              <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                Stay Connected
              </div>
              <p className="text-xs text-[#FFF8E8]/70 leading-relaxed mb-3">
                Receive spiritual updates, cultural store releases, event information, and retreat news from the Tapovan.
              </p>
              {subscribed ? (
                <div className="p-3 rounded border border-gold/50 bg-gold/15 text-xs text-[#EEC87B] font-semibold">
                  Hari Om! Thank you for subscribing to our sacred updates.
                </div>
              ) : (
                <form onSubmit={handleSubscribe} className="flex gap-2">
                  <input
                    type="email"
                    required
                    value={newsletterEmail}
                    onChange={(e) => setNewsletterEmail(e.target.value)}
                    placeholder="Your email address"
                    className="rounded-md border border-[#D49D44]/40 bg-[#5A1F16] px-3.5 py-2 text-xs text-[#FFF8E8] placeholder-[#FFF8E8]/50 focus:border-gold focus:outline-none w-full"
                  />
                  <button
                    type="submit"
                    className="rounded-md bg-gold px-4 py-2 text-xs uppercase font-bold tracking-wider text-[#2B1208] hover:bg-[#EEC87B] transition cursor-pointer shrink-0"
                  >
                    Subscribe
                  </button>
                </form>
              )}
            </div>
          </div>

          {/* Quick Links */}
          <div className="lg:col-span-3 space-y-2">
            <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Quick Links
            </div>
            <ul className="space-y-2 text-xs text-[#FFF8E8]/85 font-sans">
              <li>{renderSectionLink("Home", "hero")}</li>
              <li>
                <Link to="/cultural-store" className="hover:text-gold transition font-semibold text-[#EEC87B]">
                  Cultural Store (Wholesale &amp; Retail)
                </Link>
              </li>
              <li>
                <a
                  href={TEMPLE_CAFE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-gold transition"
                >
                  Temple Cafe (Get Directions)
                </a>
              </li>
              <li>{renderSectionLink("Our Tapovan", "about")}</li>
              <li>{renderSectionLink("Experience", "offerings")}</li>
              <li>{renderSectionLink("Spiritual Journeys", "programs")}</li>
              <li>{renderSectionLink("Academy", "academy")}</li>
              <li>{renderSectionLink("Celebrations", "celebrations")}</li>
              <li>{renderSectionLink("Woman Shakti", "women-empowerment")}</li>
              <li>{renderSectionLink("Seva", "seva")}</li>
              <li>{renderSectionLink("Product Gallery", "product-gallery")}</li>
              <li>{renderSectionLink("Spiritual Store", "store")}</li>
              <li>
                {renderSectionLink(
                  "Tridevana Temple & Yogashram",
                  "tridevana",
                  "font-medium text-[#EEC87B]"
                )}
              </li>
              <li>{renderSectionLink("Temple Sponsorship", "temple-sponsorship")}</li>
              <li>{renderSectionLink("Contact", "contact")}</li>
            </ul>
          </div>

          {/* Legal Links & Social */}
          <div className="lg:col-span-4 space-y-2">
            <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">
              Legal &amp; Information
            </div>
            <ul className="space-y-2 text-xs text-[#FFF8E8]/85 font-sans">
              <li>
                <button
                  onClick={() => onOpenLegal("privacy")}
                  className="hover:text-gold transition text-left cursor-pointer"
                >
                  Privacy Policy
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal("terms")}
                  className="hover:text-gold transition text-left cursor-pointer"
                >
                  Terms &amp; Conditions
                </button>
              </li>
              <li>
                <button
                  onClick={() => onOpenLegal("refund")}
                  className="hover:text-gold transition text-left cursor-pointer"
                >
                  Refund &amp; Cancellation Policy
                </button>
              </li>
            </ul>

            <div className="pt-4 flex items-center gap-3 text-gold">
              <a
                href="https://www.instagram.com/radhekrishna_tapovan?utm_source=qr&stkn=OGc2MHQ4ZHEzYjhv"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram"
                className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"
              >
                <Instagram className="h-4 w-4" />
              </a>
              <a
                href="https://youtube.com/@radhekrishnathapovan?si=Slh6R9t0ZWY1l2qo"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="YouTube"
                className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"
              >
                <Youtube className="h-4 w-4" />
              </a>
              <a
                href={`https://wa.me/${RADHE_KRISHNA_WHATSAPP_PHONE}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
              <a
                href={RADHE_KRISHNA_MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Google Business & Location"
                className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"
                title="Google My Business"
              >
                <MapPin className="h-4 w-4" />
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-[#D49D44]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFF8E8]/60 gap-3">
          <div>© 2025 Radhe Krishna Tapovan. All Rights Reserved.</div>
          <div className="text-[#EEC87B] font-medium tracking-widest font-serif">
            ॥ Radhe Radhe · Hare Krishna ॥
          </div>
        </div>
      </div>
    </footer>
  );
}
