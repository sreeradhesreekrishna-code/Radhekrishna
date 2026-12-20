import { createFileRoute, Link } from "@tanstack/react-router";
import React, { useState } from "react";
import {
  ArrowLeft,
  Check,
  ExternalLink,
  MapPin,
  MessageCircle,
  Phone,
  ShoppingBag,
  Sparkles,
} from "lucide-react";
import { SiteHeader } from "@/components/SiteHeader";
import { SiteFooter } from "@/components/SiteFooter";
import { LegalDialog } from "@/components/LegalDialog";
import { Reveal, TempleDiya } from "@/components/SacredPrimitives";
import {
  CULTURAL_STORE_CATEGORIES,
  getCategoryWhatsAppHref,
  TEMPLE_CAFE_HIGHLIGHT,
  TEMPLE_CAFE_MAPS_URL,
} from "@/data/culturalStoreData";
import {
  RADHE_KRISHNA_DISPLAY_PHONE,
  RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE,
  RADHE_KRISHNA_SECONDARY_PHONE,
  RADHE_KRISHNA_WHATSAPP_PHONE,
} from "@/utils/whatsapp";

export const Route = createFileRoute("/cultural-store")({
  component: CulturalStorePage,
  head: () => ({
    meta: [
      {
        title:
          "Cultural Store (Wholesale & Retail) | Radhe Krishna Tapovan & Temple Cafe, Thrissur",
      },
      {
        name: "description",
        content:
          "Shop Wholesale & Retail at Radhe Krishna Tapovan Cultural Store in Thrissur, Kerala — Pure Leather Bags, Healing Crystals, Rudraksha, Karingali Mala, Spadika Mala, Terracotta Clay Art, Kerala Mural Paintings, Perfumed Candles, Silver Jewellery & Traditional Foods.",
      },
      {
        name: "keywords",
        content:
          "Radhe Krishna Tapovan, Cultural Store Thrissur, Pure Leather Shop Thrissur, Wholesale and Retail Crystals Kerala, Healing Crystals Thrissur, Rudraksha Karingali Mala, Spadika Mala, Customised Clay Art, Mural Paintings Kerala, Perfumed Natural Candles, Temple Cafe Thrissur",
      },
      {
        property: "og:title",
        content:
          "Radhe Krishna Tapovan Cultural Store (Wholesale & Retail) & Temple Cafe, Thrissur",
      },
      {
        property: "og:description",
        content:
          "Wholesale & Retail Pure Leather Bags, Healing Crystals, Rudraksha & Karingali Malas, Kerala Mural Paintings, Clay Art, Perfumed Natural Candles, Silver Jewellery & Traditional Foods in Thrissur.",
      },
      {
        property: "og:image",
        content: "https://radhekrishnatapovan.com/cultural-store-og.jpg",
      },
      {
        property: "og:url",
        content: "https://radhekrishnatapovan.com/cultural-store",
      },
      {
        name: "twitter:title",
        content:
          "Radhe Krishna Tapovan Cultural Store (Wholesale & Retail), Thrissur",
      },
      {
        name: "twitter:description",
        content:
          "Explore 7 curated collections — Pure Leather Bags, Healing Crystals, Spiritual Malas, Terracotta Clay Art, Mural Paintings, Candles & Traditional Kerala Foods.",
      },
      {
        name: "twitter:image",
        content: "https://radhekrishnatapovan.com/cultural-store-og.jpg",
      },
    ],
    links: [
      {
        rel: "canonical",
        href: "https://radhekrishnatapovan.com/cultural-store",
      },
    ],
  }),
});

function CulturalStorePage() {
  const [legalType, setLegalType] = useState<"privacy" | "terms" | "refund" | null>(null);

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#2B1208] selection:bg-[#D49D44]/30">
      <SiteHeader />

      {/* Page Header Banner */}
      <section className="relative pt-32 sm:pt-36 lg:pt-40 pb-12 sm:pb-16 bg-gradient-to-b from-[#FFF8E8] via-[#FFFDF8] to-[#FFFDF8] border-b border-[#A9691C]/20 overflow-hidden">
        <div className="pointer-events-none absolute -top-24 right-0 size-96 rounded-full bg-[#D49D44]/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 left-0 size-80 rounded-full bg-[#7A1717]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
              <Link
                to="/"
                className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-[0.18em] text-[#7A1717] hover:text-[#D49D44] transition"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                <span>Back to Radhe Krishna Tapovan</span>
              </Link>

              <div className="inline-flex items-center gap-2 rounded-full border border-[#D49D44] bg-[#FFF8E8] px-4 py-1.5 text-[11px] font-bold uppercase tracking-[0.22em] text-[#7A1717] shadow-xs">
                <TempleDiya className="h-3.5 w-3.5 text-[#D49D44]" />
                <span>Wholesale &amp; Retail Available</span>
                <TempleDiya className="h-3.5 w-3.5 text-[#D49D44]" />
              </div>
            </div>

            <div className="max-w-3xl">
              <h1 className="font-display text-3xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-gradient-red-luxury tracking-tight">
                Radhe Krishna Tapovan Cultural Store
              </h1>
              <div className="gold-line mt-4 w-32" />
              <p className="mt-5 font-sans text-base sm:text-lg leading-relaxed text-[#4B301B] font-light">
                Handcrafted heritage artistry, spiritual essentials, and pure traditional treasures in Thrissur, Kerala. Available for both{" "}
                <strong className="font-semibold text-[#7A1717]">Wholesale &amp; Retail</strong>{" "}
                with direct WhatsApp ordering and customisation enquiries.
              </p>
            </div>

            {/* Direct Contact & Quick Jump Strip */}
            <div className="mt-8 flex flex-wrap items-center gap-3 rounded-2xl border border-[#A9691C]/20 bg-[#FFFFFF] p-4 sm:p-5 shadow-sm">
              <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm font-sans">
                <a
                  href={`tel:+${RADHE_KRISHNA_WHATSAPP_PHONE}`}
                  className="inline-flex items-center gap-2 font-semibold text-[#7A1717] hover:text-[#D49D44] transition"
                >
                  <Phone className="h-4 w-4 text-[#D49D44]" />
                  <span>Primary / WhatsApp: {RADHE_KRISHNA_DISPLAY_PHONE}</span>
                </a>
                <span className="hidden sm:inline text-[#D49D44]/50">|</span>
                <a
                  href={`tel:+${RADHE_KRISHNA_SECONDARY_PHONE}`}
                  className="inline-flex items-center gap-2 font-semibold text-[#4B301B] hover:text-[#7A1717] transition"
                >
                  <Phone className="h-4 w-4 text-[#A9691C]" />
                  <span>Secondary: {RADHE_KRISHNA_SECONDARY_DISPLAY_PHONE}</span>
                </a>
              </div>

              <div className="sm:ml-auto flex flex-wrap items-center gap-2.5">
                <a
                  href={TEMPLE_CAFE_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-md border border-[#D49D44] bg-[#FFF8E8] px-4 py-2 text-[11px] font-bold uppercase tracking-wider text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition"
                >
                  <MapPin className="h-3.5 w-3.5" />
                  <span>Visit Store &amp; Cafe</span>
                  <ExternalLink className="h-3 w-3" />
                </a>
              </div>
            </div>

            {/* Quick Category Jump Pills */}
            <div className="mt-5 flex flex-wrap items-center gap-2">
              {CULTURAL_STORE_CATEGORIES.map((category, idx) => (
                <a
                  key={category.id}
                  href={`#${category.id}`}
                  className="inline-flex items-center gap-1.5 rounded-full border border-[#A9691C]/25 bg-[#FFF8E8]/80 px-3.5 py-1.5 text-[11px] font-semibold text-[#4B301B] hover:border-[#D49D44] hover:bg-[#D49D44]/20 hover:text-[#7A1717] transition"
                >
                  <span className="text-[#A9691C] font-serif">0{idx + 1}.</span>
                  <span>{category.title}</span>
                </a>
              ))}
            </div>
          </Reveal>
        </div>
      </section>

      {/* Main 7-Category Showcase Grid */}
      <main className="py-12 sm:py-16 bg-[#FFFDF8]">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
            <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold mb-2">
              <ShoppingBag className="h-4 w-4 text-[#7A1717]" />
              <span>Curated Cultural Collections</span>
            </div>
            <h2 className="font-display text-2xl sm:text-4xl text-[#7A1717] font-normal tracking-tight">
              Explore All 7 Store Categories
            </h2>
            <div className="gold-line mt-3 mx-auto w-28" />
            <p className="mt-3 text-sm sm:text-base text-[#4B301B] font-sans leading-relaxed">
              Every category below connects you straight to our store desk on WhatsApp for wholesale pricing, retail availability, and custom orders.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-7 lg:gap-8">
            {CULTURAL_STORE_CATEGORIES.map((category, idx) => {
              const whatsappUrl = getCategoryWhatsAppHref(category);
              const centerLastCard = idx === CULTURAL_STORE_CATEGORIES.length - 1 ? "lg:col-start-2" : "";

              return (
                <Reveal key={category.id} delay={(idx % 3) * 60} className={centerLastCard}>
                  <article
                    id={category.id}
                    className="group h-full rounded-2xl border border-[#A9691C]/25 bg-[#FFFFFF] shadow-sm hover:border-[#D49D44] hover:shadow-xl transition-all duration-300 overflow-hidden flex flex-col justify-between scroll-mt-36"
                  >
                    <div>
                      {/* Realistic Generated Category Image */}
                      <div className="relative aspect-[4/3] w-full overflow-hidden bg-[#FFF8E8]">
                        <img
                          src={category.image}
                          alt={category.imageAlt}
                          loading={idx < 3 ? "eager" : "lazy"}
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                        <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/75 via-[#2B1208]/10 to-transparent" />

                        <div className="absolute top-3.5 left-3.5 right-3.5 flex items-center justify-between gap-2">
                          <span className="rounded-full bg-[#FFFDF8]/95 border border-[#D49D44]/60 px-3 py-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#7A1717] shadow-xs">
                            0{idx + 1} · {category.badge || "Available"}
                          </span>
                        </div>
                      </div>

                      {/* Card Body */}
                      <div className="p-6">
                        <h3 className="font-display text-xl sm:text-2xl text-[#2B1208] font-medium group-hover:text-[#7A1717] transition leading-snug">
                          {category.title}
                        </h3>

                        <p className="mt-2.5 font-sans text-xs sm:text-sm text-[#4B301B] leading-relaxed">
                          {category.shortDesc}
                        </p>

                        <div className="mt-4 pt-4 border-t border-[#A9691C]/15">
                          <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#A9691C] mb-2.5">
                            Featured Offerings
                          </p>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-3 gap-y-1.5 font-sans text-xs text-[#2B1208]">
                            {category.items.map((item) => (
                              <li key={item} className="flex items-start gap-1.5">
                                <Check className="h-3.5 w-3.5 text-[#D49D44] shrink-0 mt-0.5" />
                                <span className="leading-snug">{item}</span>
                              </li>
                            ))}
                          </ul>
                        </div>
                      </div>
                    </div>

                    {/* Direct WhatsApp Redirect Button */}
                    <div className="px-6 pb-6 pt-2">
                      <a
                        href={whatsappUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-red-luxury w-full inline-flex items-center justify-center gap-2 rounded-lg px-5 py-3.5 text-xs font-bold uppercase tracking-[0.16em] shadow-sm hover:scale-[1.01] transition-transform"
                      >
                        <MessageCircle className="h-4 w-4 shrink-0" />
                        <span>Enquire on WhatsApp</span>
                      </a>
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          {/* Temple Cafe & Wholesale Companion Banner */}
          <Reveal delay={120}>
            <div className="mt-14 sm:mt-16 rounded-3xl border border-[#A9691C]/25 bg-[#FFF8E8] overflow-hidden shadow-md">
              <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
                <div className="lg:col-span-5 h-60 sm:h-72 lg:h-full overflow-hidden">
                  <img
                    src={TEMPLE_CAFE_HIGHLIGHT.image}
                    alt={TEMPLE_CAFE_HIGHLIGHT.imageAlt}
                    loading="lazy"
                    className="h-full w-full object-cover"
                  />
                </div>
                <div className="lg:col-span-7 p-7 sm:p-10 space-y-4">
                  <div className="inline-flex items-center gap-2 rounded-full border border-[#D49D44]/60 bg-[#FFFFFF] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.18em] text-[#7A1717]">
                    <Sparkles className="h-3.5 w-3.5 text-[#D49D44]" />
                    <span>Visit Us in Thrissur</span>
                  </div>
                  <h2 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                    Visit Our Cultural Store &amp; Temple Cafe
                  </h2>
                  <p className="font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed">
                    Browse our full wholesale &amp; retail collection in person at Door No 444, Mission Quarters, Eastfort, Thrissur — and relax next door at our peaceful{" "}
                    <strong className="font-semibold text-[#2B1208]">Temple Cafe</strong> for fresh sattvic snacks and traditional beverages.
                  </p>
                  <div className="flex flex-wrap items-center gap-3 pt-2">
                    <a
                      href={TEMPLE_CAFE_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="btn-red-luxury inline-flex items-center gap-2 rounded-md px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] shadow-sm"
                    >
                      <MapPin className="h-4 w-4" />
                      <span>Visit Cafe / Get Directions</span>
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                    <a
                      href={`https://wa.me/${RADHE_KRISHNA_WHATSAPP_PHONE}?text=${encodeURIComponent(
                        "Hi, I would like to enquire about Wholesale & Retail orders at Radhe Krishna Tapovan Cultural Store."
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 rounded-md border border-[#D49D44] bg-[#FFFFFF] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.16em] text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Bulk / Wholesale Inquiry</span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </main>

      <SiteFooter onOpenLegal={(type) => setLegalType(type)} />
      <LegalDialog type={legalType} onClose={() => setLegalType(null)} />
    </div>
  );
}
