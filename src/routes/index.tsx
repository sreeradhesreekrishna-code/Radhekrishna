import { createFileRoute } from "@tanstack/react-router";
import React, { useEffect, useRef, useState } from "react";
import heroImg from "@/assets/hero.jpg";
import tapovanImg from "@/assets/tapovan.jpg";
import founderImg from "@/assets/founder.jpg";
import founder1Img from "@/assets/1-founder.jpg";
import diyaImg from "@/assets/diya.jpg";
import fluteImg from "@/assets/flute.jpg";
import rasaImg from "@/assets/rasa.jpg";
import galleryAshram from "@/assets/gallery_ashram_1785922735991.png";
import galleryMeditation from "@/assets/gallery_meditation_1785922755761.png";
import galleryTemple from "@/assets/gallery_krishna_temple_1785922768852.png";
import galleryHealing from "@/assets/gallery_healing_1785922782557.png";
import womenImg from "@/assets/women.jpeg";
import temple1Img from "@/assets/temple1.png";
import temple2Img from "@/assets/temple2.png";
import cardMorningMangalaArati from "@/assets/Card/Morning Mangala Arati.jpeg";
import cardBhajansKirtan from "@/assets/Card/Bhajans & Kirtan.jpeg";
import cardBhagavadGita from "@/assets/Card/Bhagavad Gita Wisdom.jpeg";
import cardSpiritualCounselling from "@/assets/Card/Spiritual Counselling.jpeg";
import cardHealingSessions from "@/assets/Card/Healing Sessions.jpeg";
import cardSatsang from "@/assets/Card/Satsang.jpeg";
import cardYoga from "@/assets/Card/Yoga.jpeg";
import cardSattvicBhojan from "@/assets/Card/Sattvic Bhojan.jpeg";
import cardSeva from "@/assets/Card/Seva.jpeg";
import { ConsultationModal } from "@/components/ConsultationModal";
import { LegalDialog } from "@/components/LegalDialog";
import { LoadingScreen } from "@/components/LoadingScreen";
import { SacredParticles } from "@/components/SacredParticles";
import { GalleryModal } from "@/components/GalleryModal";
import {
  Heart,
  Sun,
  BookOpen,
  GraduationCap,
  CheckCircle2,
  ArrowRight,
  Zap,
  Users,
  Compass,
  Check,
  Calendar,
  MapPin,
  Phone,
  Mail,
  Instagram,
  Youtube,
  Facebook,
  MessageCircle,
  Menu,
  X,
  ChevronRight,
  ChevronLeft,
  Star,
  Quote,
  ArrowUpRight,
  ShieldCheck,
  Flower2,
  Maximize2,
  ShoppingBag,
  Gift,
  Flame,
  HandHeart,
  Crown,
  Clock,
  Home,
  Send,
  Sparkles,
  Gem,
  Award,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [
      { title: "Radhe Krishna Tapovan — Spiritual Sanctuary & Devotional Home" },
      {
        name: "description",
        content:
          "Welcome to Radhe Krishna Tapovan. A sacred home where every soul is invited to experience the eternal love of Sri Radhe and Sri Krishna through devotion, meditation, seva, and joyful living.",
      },
    ],
  }),
});

/* -------- Reveal on Scroll Component -------- */
function Reveal({
  children,
  delay = 0,
  className = "",
  as: Tag = "div",
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
  as?: keyof HTMLElementTagNameMap;
}) {
  const ref = useRef<HTMLElement | null>(null);
  const [shown, setShown] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setShown(true);
          io.disconnect();
        }
      },
      { threshold: 0.1 }
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  const Comp = Tag as any;
  return (
    <Comp
      ref={ref as any}
      style={{
        opacity: shown ? 1 : 0,
        transform: shown ? "translateY(0)" : "translateY(24px)",
        transition: `opacity 0.8s ${delay}ms cubic-bezier(0.16, 1, 0.3, 1), transform 0.8s ${delay}ms cubic-bezier(0.16, 1, 0.3, 1)`,
      }}
      className={className}
    >
      {children}
    </Comp>
  );
}/* -------- Traditional Temple Diya (Sacred Flame) Component -------- */
export function TempleDiya({ className = "size-4 text-[#7A1717]" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="currentColor"
      className={`inline-block shrink-0 ${className}`}
      aria-hidden="true"
    >
      {/* Sacred Flame */}
      <path
        d="M12 2C10.5 4.5 9 6.8 9 9.5C9 11.5 10.3 13 12 13C13.7 13 15 11.5 15 9.5C15 6.8 13.5 4.5 12 2Z"
        className="opacity-95"
      />
      {/* Inner flame light core */}
      <path
        d="M12 5.5C11.3 6.8 10.5 8 10.5 9.5C10.5 10.6 11.2 11.5 12 11.5C12.8 11.5 13.5 10.6 13.5 9.5C13.5 8 12.7 6.8 12 5.5Z"
        fill="currentColor"
        opacity="0.5"
      />
      {/* Diya Clay / Brass Oil Lamp Base */}
      <path d="M4 14C4.5 18 8 20 12 20C16 20 19.5 18 20 14C20 13.5 19.5 13 18.8 13H5.2C4.5 13 4 13.5 4 14Z" />
      {/* Pedestal Stand Base */}
      <path
        d="M9 20.5H15C15.5 20.5 16 21 16 21.5C16 22 15.5 22.5 15 22.5H9C8.5 22.5 8 22 8 21.5C8 21 8.5 20.5 9 20.5Z"
        opacity="0.85"
      />
    </svg>
  );
}

/* -------- Section Header (Centered) -------- */
const SectionHeaderCenter = ({
  title,
  subtitle,
}: {
  title: string;
  subtitle?: string;
}) => (
  <div className="text-center max-w-2xl mx-auto mb-10 sm:mb-12">
    <div className="flex items-center justify-center gap-2.5 mb-2.5">
      <TempleDiya className="size-3.5 text-[#D49D44]" />
      <span className="h-px w-8 bg-[#D49D44]/40" />
      <TempleDiya className="size-4 text-[#7A1717]" />
      <span className="h-px w-8 bg-[#D49D44]/40" />
      <TempleDiya className="size-3.5 text-[#D49D44]" />
    </div>
    <h2 className="font-display text-3xl sm:text-4xl text-[#7A1717] font-normal tracking-tight">
      {title}
    </h2>
    <div className="gold-line mt-4 mx-auto w-28" />
    {subtitle && (
      <p className="mt-3 text-sm sm:text-base text-[#4B301B] font-sans leading-relaxed">
        {subtitle}
      </p>
    )}
  </div>
);

/* -------- Decorative Gold Lotus Separator -------- */
const SacredDivider = () => (
  <div className="my-16 flex items-center justify-center gap-4 opacity-85">
    <span className="h-px w-16 sm:w-28 bg-gradient-to-r from-transparent to-[#D49D44]/60" />
    <TempleDiya className="size-4 text-[#D49D44]" />
    <span className="text-[#D49D44] text-xs uppercase tracking-[0.25em] font-serif font-bold">
      RADHE RADHE
    </span>
    <TempleDiya className="size-4 text-[#D49D44]" />
    <span className="h-px w-16 sm:w-28 bg-gradient-to-l from-transparent to-[#D49D44]/60" />
  </div>
);

/* -------- Navigation Bar -------- */
function Navigation({ onOpenConsultation }: { onOpenConsultation: (program?: string) => void }) {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const navLinks = [
    { label: "Home", href: "#hero" },
    { label: "About", href: "#about" },
    { label: "Experience", href: "#offerings" },
    { label: "Journeys", href: "#programs" },
    { label: "Academy", href: "#academy" },
    { label: "Store", href: "#store" },
    { label: "Seva", href: "#seva" },
    { label: "Tridevana", href: "#tridevana" },
    { label: "Contact", href: "#contact" },
  ];

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${scrolled
          ? "bg-[#FFFDF8]/95 backdrop-blur-md py-3 border-b border-[#A9691C]/20 shadow-sm"
          : "bg-gradient-to-b from-[#FFFDF8]/95 via-[#FFFDF8]/60 to-transparent py-4 sm:py-5"
        }`}
    >
      <div className="mx-auto flex max-w-7xl items-center justify-between px-6 lg:px-10">
        <a href="#hero" className="group flex items-center shrink-0">
          <img
            src="/Logo.jpeg"
            alt="Radhe Krishna Tapovan Logo"
            className={`rounded-2xl object-cover border-none bg-transparent shadow-none group-hover:scale-105 transition-all duration-300 transform shrink-0 ${
              scrolled
                ? "h-20 w-20 sm:h-24 sm:w-24"
                : "h-24 w-24 sm:h-28 sm:w-28 md:h-32 md:w-32"
            }`}
          />
        </a>

        {/* Desktop Navigation Links */}
        <nav className="hidden items-center gap-6 lg:flex">
          {navLinks.map((link) => (
            <a
              key={link.label}
              href={link.href}
              className="text-[11px] uppercase tracking-[0.2em] text-[#4B301B] transition duration-200 hover:text-gold font-medium py-1 relative group"
            >
              {link.label}
              <span className="absolute bottom-0 left-0 w-0 h-px bg-gold transition-all duration-300 group-hover:w-full" />
            </a>
          ))}
        </nav>

        {/* Animated Mobile Hamburger Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="relative text-[#4B301B] lg:hidden focus:outline-none flex flex-col items-center justify-center gap-1.5 h-9 w-9 border-none bg-transparent shadow-none p-1 transition cursor-pointer"
          aria-label="Toggle menu"
        >
          <span
            className={`h-0.5 w-5 bg-[#4B301B] rounded-full transition-all duration-300 transform origin-center ${mobileMenuOpen ? "rotate-45 translate-y-[6.5px]" : ""
              }`}
          />
          <span
            className={`h-0.5 w-5 bg-[#4B301B] rounded-full transition-all duration-300 ${mobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
              }`}
          />
          <span
            className={`h-0.5 w-5 bg-[#4B301B] rounded-full transition-all duration-300 transform origin-center ${mobileMenuOpen ? "-rotate-45 -translate-y-[6.5px]" : ""
              }`}
          />
        </button>
      </div>

      {/* Mobile Drawer */}
      {mobileMenuOpen && (
        <div className="border-b border-[#A9691C]/20 bg-[#FFFDF8]/98 px-6 py-6 backdrop-blur-xl lg:hidden animate-in fade-in slide-in-from-top-4 duration-300">
          <nav className="flex flex-col gap-3 text-center">
            {navLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="py-2 text-xs uppercase tracking-[0.25em] text-[#4B301B] hover:text-gold transition font-medium border-b border-[#A9691C]/15"
              >
                {link.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}



/* -------- Main Index Page Component -------- */
export default function IndexPage() {
  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>();
  const [legalType, setLegalType] = useState<"privacy" | "terms" | "refund" | null>(null);
  const [galleryModalIdx, setGalleryModalIdx] = useState<number | null>(null);
  const [productModalIdx, setProductModalIdx] = useState<number | null>(null);
  const [storeModalIdx, setStoreModalIdx] = useState<number | null>(null);
  const [activeStorePhoto, setActiveStorePhoto] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const productGalleryModules = import.meta.glob<{ default: string }>(
    "@/assets/Products/*.jpeg",
    { eager: true }
  );
  const productImages = Object.values(productGalleryModules).map((m) => m.default);
  const productItems = productImages.map((img, idx) => ({
    title: `Sacred Item #${idx + 1}`,
    img,
    caption: "Radhe Krishna Tapovan Sacred Artifacts & Gemstone Collection",
  }));

  const storeGalleryModules = import.meta.glob<{ default: string }>(
    "@/assets/store/*.{jpeg,jpg,png,JPEG,JPG,PNG}",
    { eager: true }
  );
  const storeImages = Object.values(storeGalleryModules).map((m) => m.default);

  const storePhotoDetails = [
    {
      title: "Store Showcase & Holy Altar Display",
      subtitle: "Main Store Entrance & Curated Altar Collection",
      caption: "Main entrance and curated devotional displays inside Radhe Krishna Spiritual Store.",
    },
    {
      title: "Sacred Deities & Puja Artifacts",
      subtitle: "Handcrafted Brass Vigrahas & Ritual Vessels",
      caption: "Consecrated idols, traditional brass lamps, and sacred pooja essentials.",
    },
    {
      title: "Meditation & Sadhana Collection",
      subtitle: "Authentic Malas, Natural Incense & Spiritual Books",
      caption: "Authentic japa malas, aromatic dhoop, essential oils, and Vedic wisdom books.",
    },
  ];

  const storeItems = storeImages.map((img, idx) => ({
    title: storePhotoDetails[idx]?.title || `Tapovan Store View #${idx + 1}`,
    subtitle: storePhotoDetails[idx]?.subtitle || "Radhe Krishna Tapovan On-Site Store",
    img,
    caption:
      storePhotoDetails[idx]?.caption ||
      "Radhe Krishna Tapovan Spiritual Store — A divine shopping experience at the sanctuary.",
  }));

  const galleryItems = [
    { title: "Ashram Sanctuary Grounds", img: galleryAshram, caption: "Peaceful Temple Gardens & Tulsi Groves" },
    { title: "Meditation Hall", img: galleryMeditation, caption: "Guided Meditation & Sacred Inner Silence" },
    { title: "Retreat Sanctuary", img: tapovanImg, caption: "Transformative Spiritual Retreats surrounded by Nature" },
    { title: "Wisdom Circle", img: diyaImg, caption: "Interactive Vedic Learning & Bhagavad Gita Discourses" },
    { title: "Krishna Temple Altar", img: galleryTemple, caption: "Divine Radhe Krishna Temple Shrine & Daily Arati" },
    { title: "Sound & Energy Healing", img: galleryHealing, caption: "Holistic Vibration & Energy Realignment" },
  ];

  const handleOpenConsultation = (program?: string) => {
    setSelectedProgram(program);
    setConsultationOpen(true);
  };

  const handleOpenGallery = (index: number) => {
    setGalleryModalIdx(index);
  };

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (newsletterEmail) {
      setSubscribed(true);
      setNewsletterEmail("");
    }
  };

  return (
    <div className="min-h-screen bg-[#FFFDF8] text-[#2B1208] selection:bg-[#D49D44]/30">
      <LoadingScreen />
      <Navigation onOpenConsultation={handleOpenConsultation} />

      {/* 01. HOME (HERO & 5 PILLARS) */}
      <section id="hero" className="relative flex flex-col justify-center bg-[#FFFDF8] text-[#2B1208] pt-28 sm:pt-32 lg:pt-36 pb-8 sm:pb-12 overflow-hidden">
        <SacredParticles />

        <div className="absolute inset-0 z-0">
          <img
            src={heroImg}
            alt="Radhe Krishna Sanctuary"
            className="h-full w-full object-cover object-center opacity-80 anim-slow-zoom"
          />
          <div className="absolute inset-0 bg-radial from-transparent via-[#FFFDF8]/30 to-[#FFFDF8]/70" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF8] via-[#FFFDF8]/20 to-transparent" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10 w-full py-4 sm:py-6">
          <div className="max-w-3xl">
            <Reveal delay={50}>
              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-normal leading-[1.12] text-gradient-red-luxury tracking-tight">
                Welcome to Radhe Krishna Tapovan
              </h1>
            </Reveal>

            <Reveal delay={150}>
              <p className="mt-6 font-sans text-base sm:text-lg leading-relaxed text-[#4B301B] max-w-2xl font-light">
                A sacred home where every soul is invited to experience the eternal love of Sri Radhe and Sri Krishna through devotion, meditation, seva, and joyful living.
              </p>
            </Reveal>

            <Reveal delay={250}>
              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  onClick={() => handleOpenConsultation("Begin Your Journey")}
                  className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
                >
                  <span>Begin Your Journey</span>
                  <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
                </button>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* FOUNDER'S MESSAGE (SHORTFORM) */}
      <section className="py-10 sm:py-14 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-4 flex justify-center">
              <Reveal>
                <div className="relative rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-xl max-w-[280px] sm:max-w-[320px]">
                  <img
                    src={founder1Img}
                    alt="Sri Krishna Abhirra portrait"
                    className="w-full h-auto max-h-[420px] object-cover object-top"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFFDF8] via-transparent to-transparent" />
                </div>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <Reveal delay={100}>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  The Vision Behind Radhe Krishna Tapovan
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                  Sri Krishna Abhirra
                </h2>
                <p className="text-sm font-sans text-[#D49D44] font-medium tracking-wide mt-1">
                  A Life Dedicated to Krishna Consciousness &amp; Woman Shakti
                </p>
                <div className="gold-line mt-3 w-24 mb-5" />
                
                <p className="font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed mb-4 font-light">
                  Sri Krishna Abhirra is the guiding founder and spiritual visionary behind Radhe Krishna Tapovan. Her vision is to share the timeless consciousness of Krishna with people across the world—as a living experience of love, devotion, compassion, and inner transformation, while nurturing Woman Shakti as a sanctuary where every woman can discover her dignity, strength, and purpose.
                </p>

                <blockquote className="space-y-2 font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed italic border-l-2 border-[#D49D44] pl-4 py-2 bg-[#FFF8E8]/70 rounded-r-lg">
                  <p className="font-medium text-[#2B1208] not-italic">
                    “Spread the love and consciousness of Radhe and Krishna across the world. Awaken the Shakti within every woman. And create a living community where devotion becomes life, awareness becomes wisdom, and Seva becomes the way we transform the world.”
                  </p>
                </blockquote>

                <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                  <div className="font-display text-base text-[#2B1208] font-medium">
                    — Sri Krishna Abhirra, <span className="text-sm text-[#4B301B] font-normal font-sans">Founder &amp; Spiritual Visionary</span>
                  </div>
                  <a
                    href="#founder"
                    className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.15em] text-[#7A1717] hover:text-[#D49D44] transition group cursor-pointer"
                  >
                    <span>Read Full Vision</span>
                    <ChevronRight className="h-3.5 w-3.5 transform group-hover:translate-x-1 transition" />
                  </a>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 02. OUR TAPOVAN */}
      <section id="about" className="py-16 sm:py-24 bg-[#FFF8E8] border-b border-[#A9691C]/20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  Sacred Sanctuary &amp; Divine Presence
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#7A1717] font-normal leading-tight">
                  Our Tapovan
                </h2>
                <div className="gold-line mt-4 w-28 mb-8" />
              </Reveal>

              <Reveal delay={150}>
                <div className="space-y-5 font-sans text-base text-[#4B301B] leading-relaxed">
                  <p className="border-l-2 border-[#D49D44] pl-4 py-1 font-medium text-[#2B1208] text-base sm:text-lg">
                    Welcome to Yugala Radhe Krishna Tapovan—a sacred space dedicated to love, devotion, self-discovery, and spiritual awakening through the divine grace of Radhe and Krishna.
                  </p>

                  <p>
                    The Sanskrit word <strong>"Yugala"</strong> means the Divine Couple—two inseparable energies united in perfect harmony. It represents the eternal union of Radhe and Krishna, who are not merely two divine personalities, but the complete expression of divine love and supreme consciousness.
                  </p>

                  <p>
                    According to the ancient scriptures, Radhe and Krishna eternally reside in <em>Goloka Vrindavan</em>, the highest spiritual abode beyond the material universe. It is a realm where there is no birth or death, no separation or sorrow—only everlasting love, bliss, and divine presence. The sacred pastimes of Vrindavan on Earth are reflections of that eternal spiritual reality.
                  </p>

                  <p>
                    Radhe is far more than Krishna's beloved. She is the very heart of Krishna. If Krishna represents Divine Consciousness, Radhe is the Divine Power of Love that allows the soul to experience that consciousness. Together, they symbolize the perfect union of love and wisdom, devotion and realization, soul and the Supreme.
                  </p>

                  <p>
                    At Yugala Radhe Krishna Tapovan, we believe that spiritual transformation is not achieved through knowledge alone—it blossoms through devotion, experience, and inner awakening.
                  </p>

                  {/* Core Highlight Quote */}
                  <div className="p-6 rounded-2xl border-2 border-[#D49D44]/50 bg-[#FFFDF8] shadow-sm my-6 relative">
                    <Quote className="absolute top-4 right-4 h-10 w-10 text-[#D49D44]/20 pointer-events-none" />
                    <p className="font-display text-lg sm:text-xl text-[#7A1717] italic leading-relaxed">
                      “Knowledge may help us understand Krishna, but only the heart of Radhe can truly experience Him.”
                    </p>
                  </div>

                  <p>
                    Our Tapovan is a sanctuary where seekers can deepen their connection with the Divine through meditation, satsang, devotional practices, healing, self-reflection, spiritual guidance, and selfless service. Every program is designed to help individuals cultivate peace, love, compassion, and Krishna Consciousness in their daily lives.
                  </p>

                  <p className="font-medium text-[#2B1208]">
                    Whether you are beginning your spiritual journey or seeking a deeper connection with the Divine, Yugala Radhe Krishna Tapovan welcomes you with open arms.
                  </p>

                  <div className="pt-3">
                    <button
                      onClick={() => handleOpenConsultation("Explore Yugala Radhe Krishna Tapovan")}
                      className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer shadow-md"
                    >
                      <span>Begin Your Sacred Journey</span>
                      <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal delay={200}>
                <div className="relative rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-2xl group">
                  <img
                    src={tapovanImg}
                    alt="Yugala Radhe Krishna Tapovan Sanctuary"
                    className="w-full h-auto max-h-[560px] object-cover object-top transition-transform duration-700 group-hover:scale-105 rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/90 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-[#FFFDF8]">
                    <span className="text-[11px] uppercase tracking-[0.25em] text-[#EEC87B] font-bold block mb-1 font-sans">
                      Divine Sanctuary
                    </span>
                    <p className="font-display text-base sm:text-lg italic text-[#FFF8E8] leading-snug">
                      “Two inseparable energies united in perfect harmony—the complete expression of divine love and supreme consciousness.”
                    </p>
                    <div className="mt-3 pt-2 border-t border-[#EEC87B]/30 text-xs uppercase tracking-widest text-[#EEC87B]/90 font-sans">
                      Yugala Radhe Krishna Tapovan
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* OUR VISION & MISSION */}
      <section id="vision-mission" className="py-16 sm:py-24 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Our Vision & Mission"
            subtitle="Guiding every seeker toward divine love, inner transformation, and Krishna Consciousness."
          />

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12 max-w-5xl mx-auto">
            {/* Our Vision Card */}
            <Reveal delay={100}>
              <div className="h-full rounded-2xl border-2 border-[#D49D44]/40 bg-[#FFF8E8] p-8 sm:p-10 shadow-sm flex flex-col justify-between hover:border-[#D49D44] transition duration-300 group">
                <div>
                  <div className="h-12 w-12 rounded-xl border border-[#D49D44]/40 bg-[#FFFFFF] flex items-center justify-center text-[#7A1717] mb-6 group-hover:bg-[#D49D44] group-hover:text-[#2B1208] transition duration-300 shadow-sm">
                    <Sun className="h-6 w-6" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-bold block mb-2">
                    Inspiration &amp; Aspiration
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal mb-4">
                    Our Vision
                  </h3>
                  <p className="font-sans text-base text-[#4B301B] leading-relaxed">
                    To inspire humanity to experience the divine love of Radhe and Krishna and to live a life rooted in devotion, compassion, inner peace, and Krishna Consciousness.
                  </p>
                </div>
                <div className="gold-line mt-8 w-24" />
              </div>
            </Reveal>

            {/* Our Mission Card */}
            <Reveal delay={150}>
              <div className="h-full rounded-2xl border-2 border-[#D49D44]/40 bg-[#FFF8E8] p-8 sm:p-10 shadow-sm flex flex-col justify-between hover:border-[#D49D44] transition duration-300 group">
                <div>
                  <div className="h-12 w-12 rounded-xl border border-[#D49D44]/40 bg-[#FFFFFF] flex items-center justify-center text-[#7A1717] mb-6 group-hover:bg-[#D49D44] group-hover:text-[#2B1208] transition duration-300 shadow-sm">
                    <Heart className="h-6 w-6" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-bold block mb-2">
                    Purpose &amp; Action
                  </span>
                  <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal mb-4">
                    Our Mission
                  </h3>
                  <p className="font-sans text-base text-[#4B301B] leading-relaxed">
                    To create a sacred environment where people can heal, grow, meditate, serve, and transform through the timeless wisdom and boundless love of Radhe and Krishna.
                  </p>
                </div>
                <div className="gold-line mt-8 w-24" />
              </div>
            </Reveal>
          </div>

          {/* Invitation Banner */}
          <Reveal delay={200}>
            <div className="max-w-4xl mx-auto rounded-2xl border-2 border-[#D49D44]/60 bg-gradient-to-br from-[#7A1717] via-[#5A1F16] to-[#2B1208] p-8 sm:p-12 text-center text-[#FFFDF8] shadow-2xl relative overflow-hidden">
              <Quote className="absolute top-4 right-6 h-16 w-16 text-[#EEC87B]/15 pointer-events-none" />
              <span className="text-xs uppercase tracking-[0.25em] text-[#EEC87B] font-bold block mb-4">
                An Invitation to the Soul
              </span>
              <p className="font-display text-xl sm:text-2xl lg:text-3xl text-[#FFFDF8] italic font-normal leading-relaxed max-w-3xl mx-auto">
                “Step into the path of devotion. Experience the heart of Radhe. Realize the consciousness of Krishna. Welcome to Yugala Radhe Krishna Tapovan.”
              </p>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 03. EXPERIENCE THE TAPOVAN */}
      <section id="offerings" className="py-16 sm:py-20 bg-[#FFF8E8] border-b border-[#A9691C]/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Experience the Tapovan"
            subtitle="Every day at the Tapovan is an invitation to slow down, reconnect, and experience devotion."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { title: "Morning Mangala Arati", desc: "Begin the day in prayer and divine remembrance.", img: cardMorningMangalaArati },
              { title: "Guided Meditation", desc: "Discover stillness, awareness, and inner peace.", img: galleryMeditation },
              { title: "Bhajans & Kirtan", desc: "Experience devotion through sacred music and joyful singing.", img: cardBhajansKirtan },
              { title: "Bhagavad Gita Wisdom", desc: "Explore timeless wisdom for meaningful everyday living.", img: cardBhagavadGita },
              { title: "Spiritual Counselling", desc: "Find a compassionate space for reflection, guidance, and inner growth.", img: cardSpiritualCounselling },
              { title: "Healing Sessions", desc: "Experience peaceful practices that nurture body, mind, and spirit.", img: cardHealingSessions },
              { title: "Satsang", desc: "Come together in the company of seekers, devotees, and spiritual wisdom.", img: cardSatsang },
              { title: "Yoga", desc: "Bring harmony to body, breath, mind, and consciousness.", img: cardYoga },
              { title: "Sattvic Bhojan", desc: "Share simple, nourishing vegetarian food prepared with love.", img: cardSattvicBhojan },
              { title: "Seva", desc: "Transform everyday service into an offering of devotion.", img: cardSeva },
            ].map((item, idx) => (
              <Reveal key={item.title} delay={idx * 50} className={idx === 8 ? "lg:col-start-2" : ""}>
                <div className="group relative h-64 rounded-xl overflow-hidden border border-[#A9691C]/20 bg-[#FFFFFF] shadow-sm flex flex-col justify-end p-5">
                  <img
                    src={item.img}
                    alt={item.title}
                    className="absolute inset-0 h-full w-full object-cover opacity-50 transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208] via-[#2B1208]/60 to-transparent" />

                  <div className="relative z-10">
                    <h3 className="font-display text-xl text-ivory font-medium group-hover:text-gold transition">
                      {item.title}
                    </h3>
                    <p className="text-xs text-ivory/90 mt-1.5 leading-relaxed">
                      {item.desc}
                    </p>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => handleOpenConsultation("Experience a Day at the Tapovan")}
              className="rounded-md bg-[#D49D44] hover:bg-[#A9691C] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] transition cursor-pointer shadow-sm"
            >
              Experience a Day at the Tapovan
            </button>
          </div>
        </div>
      </section>



      {/* 07. SPIRITUAL JOURNEYS */}
      <section id="programs" className="py-16 sm:py-20 bg-[#FFFDF8] border-b border-[#A9691C]/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Spiritual Journeys"
            subtitle="Come for a day, stay for a while, or walk deeper into your spiritual journey."
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                title: "One Day with Krishna",
                desc: "A peaceful day of prayer, meditation, satsang, seva, and joyful living.",
              },
              {
                title: "Weekend in Vrindavan",
                desc: "Step away from everyday life and reconnect with devotion, nature, and inner peace.",
              },
              {
                title: "Children's Gurukulam",
                desc: "A joyful environment where children discover values, wisdom, culture, and devotion.",
              },
              {
                title: "Family Retreat",
                desc: "Experience prayer, connection, learning, and togetherness as a family.",
              },
              {
                title: "Full Moon Meditation",
                desc: "Gather beneath the full moon for an evening of meditation, silence, and spiritual reflection.",
              },
              {
                title: "Bhagavad Gita Journey",
                desc: "Explore timeless wisdom and discover its meaning in everyday life.",
              },
            ].map((journey, idx) => (
              <Reveal key={journey.title} delay={idx * 60}>
                <div className="h-full rounded-xl border border-[#A9691C]/20 bg-[#FFFFFF] p-6 hover:border-[#D49D44] transition duration-300 flex flex-col justify-between shadow-sm group">
                  <div>
                    <span className="text-[10px] uppercase tracking-widest text-[#A9691C] font-bold block mb-2">
                      Spiritual Journey
                    </span>
                    <h3 className="font-display text-xl text-[#2B1208] font-medium group-hover:text-[#D49D44] transition">
                      {journey.title}
                    </h3>
                    <p className="mt-2.5 text-xs sm:text-sm text-[#4B301B] leading-relaxed font-sans">
                      {journey.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenConsultation(journey.title)}
                    className="mt-6 w-full rounded border border-[#D49D44] bg-[#FFF8E8] py-2.5 text-xs font-semibold uppercase tracking-wider text-[#4B301B] hover:bg-[#D49D44] hover:text-[#2B1208] transition duration-300 cursor-pointer"
                  >
                    Inquire Journey
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 08. ACADEMY */}
      <section id="academy" className="py-16 sm:py-24 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative overflow-hidden">
        {/* Subtle decorative background glow */}
        <div className="pointer-events-none absolute -left-32 top-1/3 size-[420px] rounded-full bg-[#D49D44]/10 blur-3xl" />
        <div className="pointer-events-none absolute -right-32 bottom-1/4 size-[420px] rounded-full bg-[#7A1717]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          {/* Header Block */}
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D49D44]/40 bg-[#FFF8E8] px-4 py-1.5 text-xs font-bold uppercase tracking-[0.28em] text-[#7A1717] mb-4 shadow-sm">
                <TempleDiya className="h-4 w-4 text-[#7A1717]" />
                <span>ACADEMY</span>
                <TempleDiya className="h-4 w-4 text-[#7A1717]" />
              </div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#2B1208] font-normal tracking-tight">
                Ancient Wisdom.{" "}
                <span className="text-[#7A1717] block sm:inline">Practical Learning.</span>
              </h2>
              <div className="gold-line mt-4 mx-auto w-32" />
              <p className="mt-4 text-sm sm:text-base text-[#4B301B] font-sans leading-relaxed">
                Explore the teachings and practices of sacred energy sciences, mineral frequencies, and holistic healing traditions — systematically structured for certified mastery and inner transformation.
              </p>
            </div>
          </Reveal>

          {/* EXPLORE OUR PROGRAMS */}
          <div className="mb-16">
            <Reveal delay={80}>
              <div className="text-center mb-8">
                <span className="text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold">
                  Certified Masterclasses
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal mt-1">
                  Explore Our Programs
                </h3>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-5xl mx-auto">
              {/* Program 1: PRANIC HEALING */}
              <Reveal delay={120}>
                <div className="group rounded-3xl border border-[#A9691C]/25 bg-[#FFFFFF] p-7 sm:p-9 shadow-md hover:border-[#D49D44] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
                  {/* Subtle top color bar */}
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#D49D44] via-[#7A1717] to-[#D49D44]" />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D49D44]/30 bg-[#FFF8E8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7A1717]">
                        <Zap className="h-3.5 w-3.5 text-[#D49D44]" />
                        <span>Energy Science</span>
                      </span>
                      <span className="text-xs font-semibold text-[#4B301B] font-sans">
                        Cohort Certification
                      </span>
                    </div>

                    <h4 className="font-display text-2xl sm:text-3xl text-[#2B1208] font-bold group-hover:text-[#7A1717] transition">
                      PRANIC HEALING
                    </h4>

                    <p className="mt-3 text-xs sm:text-sm text-[#4B301B] leading-relaxed font-sans">
                      Learn the systematic art and science of utilizing subtle life-force energy (Prana) to cleanse, balance, and rejuvenate the human energy body and alleviate physical and emotional imbalances.
                    </p>

                    {/* Meta info: Duration & Price */}
                    <div className="mt-6 p-4 rounded-2xl border border-[#D49D44]/30 bg-[#FFF8E8]/70 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#4B301B] font-semibold flex items-center gap-1">
                          <Clock className="h-3 w-3 text-[#7A1717]" />
                          <span>Duration</span>
                        </div>
                        <div className="font-display text-base sm:text-lg font-bold text-[#2B1208] mt-0.5">
                          3 Months
                        </div>
                      </div>
                      <div className="h-8 w-px bg-[#A9691C]/20" />
                      <div className="text-right">
                        <div className="text-[10px] uppercase tracking-wider text-[#4B301B] font-semibold">
                          Energy Exchange
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-extrabold text-[#7A1717] mt-0.5">
                          ₹30,000
                        </div>
                      </div>
                    </div>

                    {/* Modules Checklist */}
                    <ul className="mt-6 space-y-2.5 text-xs text-[#4B301B] font-sans border-t border-[#A9691C]/15 pt-5">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Aura scanning, 11 primary chakra diagnosis & energy anatomy</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Sweeping protocols to expel diseased & congested energies</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Distant healing, self-healing & energetic protection shields</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Supervised clinical practice sessions & certified credentials</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#A9691C]/15">
                    <button
                      type="button"
                      onClick={() => handleOpenConsultation("Academy Program: Pranic Healing (3 Months - ₹30,000)")}
                      className="w-full btn-red-luxury inline-flex items-center justify-center gap-2 rounded-md py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer shadow-md group/btn"
                    >
                      <span>Explore Program & Enroll</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </Reveal>

              {/* Program 2: CRYSTAL HEALING */}
              <Reveal delay={200}>
                <div className="group rounded-3xl border border-[#A9691C]/25 bg-[#FFFFFF] p-7 sm:p-9 shadow-md hover:border-[#D49D44] hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden">
                  {/* Subtle top color bar */}
                  <div className="absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-[#7A1717] via-[#D49D44] to-[#7A1717]" />

                  <div>
                    <div className="flex items-center justify-between gap-3 mb-5">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D49D44]/30 bg-[#FFF8E8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#7A1717]">
                        <Gem className="h-3.5 w-3.5 text-[#D49D44]" />
                        <span>Gemstone Science</span>
                      </span>
                      <span className="text-xs font-semibold text-[#4B301B] font-sans">
                        Cohort Certification
                      </span>
                    </div>

                    <h4 className="font-display text-2xl sm:text-3xl text-[#2B1208] font-bold group-hover:text-[#7A1717] transition">
                      CRYSTAL HEALING
                    </h4>

                    <p className="mt-3 text-xs sm:text-sm text-[#4B301B] leading-relaxed font-sans">
                      Harness the crystalline frequencies of the earth. Learn how minerals, sacred geometries, and gemstone vibrations can be tuned to clear mental blocks, balance chakras, and manifest harmony.
                    </p>

                    {/* Meta info: Duration & Price */}
                    <div className="mt-6 p-4 rounded-2xl border border-[#D49D44]/30 bg-[#FFF8E8]/70 flex items-center justify-between gap-4">
                      <div>
                        <div className="text-[10px] uppercase tracking-wider text-[#4B301B] font-semibold flex items-center gap-1">
                          <Clock className="h-3 w-3 text-[#7A1717]" />
                          <span>Duration</span>
                        </div>
                        <div className="font-display text-base sm:text-lg font-bold text-[#2B1208] mt-0.5">
                          3 Months
                        </div>
                      </div>
                      <div className="h-8 w-px bg-[#A9691C]/20" />
                      <div className="text-right">
                        <div className="text-[10px] uppercase tracking-wider text-[#4B301B] font-semibold">
                          Energy Exchange
                        </div>
                        <div className="font-display text-xl sm:text-2xl font-extrabold text-[#7A1717] mt-0.5">
                          ₹20,000
                        </div>
                      </div>
                    </div>

                    {/* Modules Checklist */}
                    <ul className="mt-6 space-y-2.5 text-xs text-[#4B301B] font-sans border-t border-[#A9691C]/15 pt-5">
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Crystal mineralogy, vibrational resonance & chakra pairing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Cleansing, energizing & sacred programming of crystals</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Sacred geometry crystal grid layout design & space blessing</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle2 className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                        <span>Starter healing crystal kit, layout diagrams & certification</span>
                      </li>
                    </ul>
                  </div>

                  <div className="mt-8 pt-5 border-t border-[#A9691C]/15">
                    <button
                      type="button"
                      onClick={() => handleOpenConsultation("Academy Program: Crystal Healing (3 Months - ₹20,000)")}
                      className="w-full btn-red-luxury inline-flex items-center justify-center gap-2 rounded-md py-3.5 text-xs font-bold uppercase tracking-[0.16em] cursor-pointer shadow-md group/btn"
                    >
                      <span>Explore Program & Enroll</span>
                      <ArrowRight className="h-4 w-4 transition-transform duration-300 group-hover/btn:translate-x-1.5" />
                    </button>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* LEARN BEYOND THEORY (4 Pillars) */}
          <div className="mb-16">
            <Reveal delay={100}>
              <div className="text-center mb-8">
                <span className="text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold">
                  Our Pedagogical Foundation
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal mt-1">
                  Learn Beyond Theory
                </h3>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {[
                {
                  title: "Authentic",
                  subtitle: "Vedic & Energy Lineage",
                  desc: "Rooted in sacred, time-tested Vedic traditions and authentic energy sciences transmitted without compromise.",
                  icon: Flower2,
                },
                {
                  title: "Practical",
                  subtitle: "Experiential Sessions",
                  desc: "Hands-on scanning drills, live healing practice, and guided partner protocols from the very first module.",
                  icon: Zap,
                },
                {
                  title: "Guidance",
                  subtitle: "1-on-1 Mentorship",
                  desc: "Direct mentorship and doubt-clearing circles with experienced acharyas and seasoned master practitioners.",
                  icon: Compass,
                },
                {
                  title: "Community",
                  subtitle: "Spiritual Sangha",
                  desc: "Join a lifelong global sangha of healers, monthly practice circles, and collaborative service initiatives.",
                  icon: Users,
                },
              ].map((pillar, idx) => {
                const IconComp = pillar.icon;
                return (
                  <Reveal key={pillar.title} delay={idx * 70}>
                    <div className="h-full rounded-2xl border border-[#A9691C]/20 bg-[#FFFFFF] p-6 text-center hover:border-[#D49D44] hover:shadow-lg transition-all duration-300 flex flex-col justify-between group">
                      <div>
                        <div className="size-12 mx-auto rounded-2xl bg-[#FFF8E8] border border-[#D49D44]/30 flex items-center justify-center text-[#7A1717] mb-4 group-hover:bg-[#7A1717] group-hover:text-[#FFF8E8] transition duration-300 shadow-sm">
                          <IconComp className="h-6 w-6" />
                        </div>
                        <h4 className="font-display text-xl text-[#2B1208] font-bold group-hover:text-[#7A1717] transition">
                          {pillar.title}
                        </h4>
                        <div className="text-[11px] font-semibold uppercase tracking-wider text-[#D49D44] mt-0.5">
                          {pillar.subtitle}
                        </div>
                        <p className="mt-3 text-xs text-[#4B301B] font-sans leading-relaxed">
                          {pillar.desc}
                        </p>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* FROM KNOWLEDGE TO PRACTICE (5-Step Roadmap) */}
          <div className="mb-16">
            <Reveal delay={100}>
              <div className="text-center mb-10">
                <span className="text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold">
                  The Learning Arc
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal mt-1">
                  From Knowledge to Practice
                </h3>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="rounded-3xl border border-[#D49D44]/30 bg-[#FFF8E8]/60 p-6 sm:p-10 shadow-sm">
                <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-5 gap-6 relative">
                  {[
                    { step: "01", name: "Learn", desc: "Absorb foundational energy philosophy, subtle anatomy & ethics." },
                    { step: "02", name: "Experience", desc: "Awaken subtle sensory perception to scan and feel auric fields." },
                    { step: "03", name: "Practice", desc: "Execute hands-on protocols and guided case studies under supervision." },
                    { step: "04", name: "Integrate", desc: "Incorporate healing disciplines into personal sadhana and daily life." },
                    { step: "05", name: "Grow", desc: "Attain certification, expand your healing practice, and serve humanity." },
                  ].map((item, idx) => (
                    <div key={item.step} className="flex flex-col items-center text-center relative group">
                      {/* Step Number Badge */}
                      <div className="size-12 rounded-full border-2 border-[#D49D44] bg-[#FFFFFF] text-[#7A1717] font-display text-base font-bold flex items-center justify-center shadow-md group-hover:bg-[#7A1717] group-hover:text-[#FFFDF8] group-hover:border-[#7A1717] transition-all duration-300 mb-3">
                        {item.step}
                      </div>

                      <h4 className="font-display text-lg text-[#2B1208] font-bold">
                        {item.name}
                      </h4>
                      <p className="mt-1.5 text-xs text-[#4B301B] font-sans leading-relaxed">
                        {item.desc}
                      </p>

                      {/* Horizontal Connector arrow (desktop only) */}
                      {idx < 4 && (
                        <div className="hidden lg:block absolute top-6 -right-3 text-[#D49D44]/60 font-bold text-sm pointer-events-none">
                          →
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </Reveal>
          </div>

          {/* A PATH FOR EVERY SEEKER */}
          <div className="mb-16">
            <Reveal delay={100}>
              <div className="text-center mb-8">
                <span className="text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold">
                  Who Is This For?
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal mt-1">
                  A Path For Every Seeker
                </h3>
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="flex flex-wrap items-center justify-center gap-3 sm:gap-4 max-w-4xl mx-auto">
                {[
                  "Spiritual Seekers",
                  "Energy Practitioners",
                  "Wellness & Yoga Teachers",
                  "Holistic Healers",
                  "Life Coaches & Counselors",
                  "Ayurvedic Therapists",
                  "Mind-Body Enthusiasts",
                  "Caregivers & Families",
                ].map((seeker) => (
                  <div
                    key={seeker}
                    className="inline-flex items-center gap-2 rounded-full border border-[#A9691C]/25 bg-[#FFFFFF] px-5 py-2.5 text-xs sm:text-sm font-display text-[#2B1208] shadow-sm hover:border-[#D49D44] hover:bg-[#FFF8E8] hover:text-[#7A1717] transition-all duration-200 cursor-default"
                  >
                    <span className="size-1.5 rounded-full bg-[#D49D44]" />
                    <span>{seeker}</span>
                  </div>
                ))}
              </div>
            </Reveal>
          </div>

          {/* YOUR LEARNING JOURNEY BEGINS HERE (Final CTA Box) */}
          <Reveal delay={120}>
            <div className="rounded-3xl border border-[#A9691C]/30 bg-gradient-to-br from-[#FFF8E8] via-[#FFFFFF] to-[#FFF8E8] p-8 sm:p-12 text-center max-w-4xl mx-auto shadow-xl relative overflow-hidden">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold mb-3">
                <TempleDiya className="h-4 w-4 text-[#7A1717]" />
                <span>Admissions & Inquiries</span>
              </div>

              <h3 className="font-display text-2xl sm:text-4xl text-[#2B1208] font-normal">
                Your Learning Journey Begins Here
              </h3>

              <p className="mt-4 max-w-xl mx-auto text-sm text-[#4B301B] font-sans leading-relaxed">
                Connect with our academic counseling team to explore upcoming cohort schedules, syllabus details, and admission requirements.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <button
                  type="button"
                  onClick={() => handleOpenConsultation("Academy Admissions & Program Inquiry")}
                  className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-9 py-4 text-xs font-bold uppercase tracking-[0.2em] cursor-pointer shadow-lg hover:scale-105 transition-transform"
                >
                  <GraduationCap className="h-4 w-4" />
                  <span>Enquire Now</span>
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 09. CELEBRATIONS */}
      <section id="celebrations" className="py-16 sm:py-20 bg-[#FFF8E8] border-b border-[#A9691C]/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Celebrations"
            subtitle="Where devotion becomes music, colour, celebration, and togetherness."
          />

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {[
              { title: "Janmashtami", desc: "Celebrate the divine appearance of Sri Krishna with devotion and joy." },
              { title: "Radhashtami", desc: "Honour the divine love and grace of Sri Radhe." },
              { title: "Holi", desc: "Celebrate the festival of colours with devotion, music, joy, and togetherness." },
              { title: "Guru Purnima", desc: "Express gratitude and reverence towards the Guru and the path of wisdom." },
              { title: "Pournami", desc: "Gather under the fullness of the moon for prayer, meditation, and spiritual reflection." },
              { title: "Kirtan Evenings", desc: "Come together through sacred music, chanting, and joyful devotion." },
              { title: "Rasa Celebration", desc: "Celebrate the timeless divine love of Radhe and Krishna." },
              { title: "Bhajan Festivals", desc: "Experience devotion through sacred songs and collective prayer." },
              { title: "Seva & Community Events", desc: "Come together to serve, celebrate, and strengthen the spirit of community." },
            ].map((fest, idx) => (
              <Reveal key={fest.title} delay={idx * 50}>
                <div className="h-full rounded-xl border border-[#A9691C]/20 bg-[#FFFFFF] p-5 hover:border-[#D49D44] transition duration-300 flex flex-col justify-between group shadow-sm">
                  <div>
                    <h3 className="font-display text-lg text-[#2B1208] font-medium group-hover:text-[#D49D44] transition">
                      {fest.title}
                    </h3>
                    <p className="mt-2 text-xs text-[#4B301B] leading-relaxed font-sans">
                      {fest.desc}
                    </p>
                  </div>
                  <button
                    onClick={() => handleOpenConsultation(`Celebration: ${fest.title}`)}
                    className="mt-4 text-xs uppercase tracking-wider text-[#4B301B] hover:text-[#D49D44] font-semibold flex items-center gap-1 cursor-pointer"
                  >
                    <span>Participate</span>
                    <ChevronRight className="h-3 w-3" />
                  </button>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* WOMAN SHAKTI */}
      <section id="women-empowerment" className="py-16 sm:py-20 bg-[#FFF8E8] border-b border-[#A9691C]/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  The Vision of Sri Krishna Abhirra
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#7A1717] font-normal tracking-tight">
                  WOMAN SHAKTI
                </h2>
                <div className="gold-line mt-3 w-28 mb-6" />
              </Reveal>

              <Reveal delay={150}>
                <div className="space-y-4 text-sm sm:text-base text-[#4B301B] leading-relaxed font-sans">
                  <p>
                    At Radhe Krishna Tapovan, Woman Shakti is an essential expression of Sri Krishna Abhirra’s vision — creating a sacred space where women can feel safe, respected, nurtured and empowered to begin again. Inspired by the love and strength of Radhe and the consciousness of Krishna, the Tapovan envisions a compassionate community where women — including widows, single mothers, elderly women, women without family support, and those seeking a fresh beginning — can find dignified accommodation, meaningful work, education, skill development, spiritual guidance, healing and self-reliance. True empowerment is not simply giving a woman shelter; it is helping her rediscover her strength, dignity, purpose and freedom.
                  </p>

                  <div className="p-5 my-4 rounded-xl border border-[#D49D44]/40 bg-[#FFFFFF] shadow-sm">
                    <p className="font-display text-base text-[#7A1717] font-medium leading-loose italic whitespace-pre-line">
                      “I am safe here.
                      I am respected here.
                      I can heal here.
                      I can learn here.
                      I can work here.
                      I can grow here.
                      I can serve here.
                      I can discover who I truly am here.”
                    </p>
                  </div>

                  <p>
                    The dream of Sri Krishna Abhirra is to create a living spiritual community where Krishna Consciousness and social responsibility come together — where a woman’s emotional sensitivity becomes strength, her experiences become wisdom, and her life becomes an expression of Shakti and Seva. When a woman rises, a family rises; when families rise, society transforms. Radhe Krishna Tapovan aspires to become a place where every woman can find a safe beginning, a meaningful life and the freedom to become her fullest self.
                  </p>
                </div>
              </Reveal>

              <Reveal delay={250}>
                <div className="mt-8">
                  <button
                    onClick={() => handleOpenConsultation("Woman Shakti")}
                    className="rounded-md bg-[#D49D44] hover:bg-[#A9691C] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] transition cursor-pointer shadow-sm"
                  >
                    Discover Woman Shakti
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5">
              <Reveal delay={200}>
                <div className="relative rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-2xl">
                  <img
                    src={womenImg}
                    alt="Woman Shakti - Radhe Krishna Tapovan"
                    className="w-full h-auto max-h-[560px] object-cover rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8E8]/40 via-transparent to-transparent" />
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 09. PRODUCT GALLERY (STORE TEMPORARILY DISABLED) */}
      <section id="product-gallery" className="py-16 sm:py-24 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Product Gallery"
          />

          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 mb-12">
            {productImages.map((img, idx) => (
              <Reveal key={idx} delay={(idx % 8) * 40}>
                <div
                  onClick={() => setProductModalIdx(idx)}
                  className="group relative rounded-2xl overflow-hidden border border-[#A9691C]/20 bg-[#FFFFFF] shadow-sm hover:border-[#D49D44] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#FFF8E8] relative flex items-center justify-center">
                    <img
                      src={img}
                      alt={`Product Item ${idx + 1}`}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-xs text-[#EEC87B] font-display tracking-wider flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View Full Image</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-[#FFFFFF] flex items-center justify-between border-t border-[#A9691C]/15">
                    <span className="font-display text-xs sm:text-sm text-[#2B1208] font-medium group-hover:text-[#7A1717] transition">
                      Sacred Item #{idx + 1}
                    </span>
                    <button
                      onClick={(e) => {
                        e.stopPropagation();
                        handleOpenConsultation(`Product Inquiry: Item #${idx + 1}`);
                      }}
                      className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#7A1717] hover:text-[#D49D44] transition cursor-pointer"
                    >
                      Inquire
                    </button>
                  </div>
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => handleOpenConsultation("General Product Inquiries")}
              className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer shadow-md"
            >
              <span>Inquire About Our Products</span>
              <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
            </button>
          </div>
        </div>
      </section>

      {/* 10. RADHE KRISHNA SPIRITUAL STORE (SINGLE STORE SHOWCASE) */}
      <section id="store" className="py-16 sm:py-24 bg-[#FFF8E8] border-b border-[#A9691C]/20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Radhe Krishna Spiritual Store"
            subtitle="Visit our on-site spiritual store at Radhe Krishna Tapovan — a peaceful sanctuary filled with consecrated artifacts, pure puja essentials, and handcrafted devotional treasures."
          />

          {/* Master Single Store Showcase Card */}
          <div className="mt-8 lg:mt-12 rounded-3xl border border-[#A9691C]/25 bg-[#FFFFFF] shadow-xl overflow-hidden">
            <div className="grid grid-cols-1 lg:grid-cols-12 items-stretch">
              {/* Left Column: Interactive Store Multi-Angle Photo Studio */}
              <div className="lg:col-span-7 p-5 sm:p-7 md:p-8 flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-[#A9691C]/15 bg-[#FFFDF8]">
                <div>
                  {/* Category Pill & Store Status */}
                  <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
                    <div className="inline-flex items-center gap-2 rounded-full border border-[#D49D44]/50 bg-[#FFF8E8] px-3.5 py-1 text-[11px] font-bold uppercase tracking-[0.2em] text-[#7A1717]">
                      <span className="size-2 rounded-full bg-[#138808] animate-pulse" />
                      <span>On-Site Ashram Store</span>
                    </div>
                    <span className="text-[11px] font-sans font-semibold text-[#4B301B] bg-[#FFF8E8] px-3 py-1 rounded-full border border-[#A9691C]/15">
                      Photo {activeStorePhoto + 1} of {storeImages.length || 3}
                    </span>
                  </div>

                  {/* Primary Featured Store Photo Viewer */}
                  <div className="relative aspect-[16/11] sm:aspect-[16/10] w-full overflow-hidden rounded-2xl border border-[#A9691C]/20 bg-[#2B1208]/5 shadow-inner group">
                    {storeImages[activeStorePhoto] && (
                      <img
                        src={storeImages[activeStorePhoto]}
                        alt={storeItems[activeStorePhoto]?.title || "Radhe Krishna Spiritual Store"}
                        className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    )}

                    {/* Gradient Overlay for bottom caption & zoom button */}
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/85 via-transparent to-transparent flex flex-col justify-between p-4 sm:p-5">
                      <div className="flex justify-end">
                        <button
                          type="button"
                          onClick={() => setStoreModalIdx(activeStorePhoto)}
                          className="rounded-full bg-[#FFFDF8]/90 p-2.5 text-[#2B1208] hover:text-[#7A1717] hover:bg-[#FFFDF8] transition-all shadow-md cursor-pointer"
                          title="Expand Fullscreen"
                        >
                          <Maximize2 className="h-4 w-4" />
                        </button>
                      </div>

                      <div className="flex items-end justify-between gap-4">
                        <div>
                          <span className="text-[10px] sm:text-xs font-bold uppercase tracking-widest text-[#D49D44] block">
                            {storeItems[activeStorePhoto]?.subtitle || "Store Angle"}
                          </span>
                          <h4 className="font-display text-base sm:text-lg text-[#FFFDF8] font-medium leading-snug">
                            {storeItems[activeStorePhoto]?.title}
                          </h4>
                        </div>

                        {/* Navigation Arrows for Main Photo */}
                        <div className="flex items-center gap-1.5 shrink-0">
                          <button
                            type="button"
                            onClick={() =>
                              setActiveStorePhoto(
                                (activeStorePhoto - 1 + storeImages.length) % storeImages.length
                              )
                            }
                            className="size-8 rounded-full bg-[#FFF8E8]/90 text-[#2B1208] flex items-center justify-center hover:bg-[#D49D44] hover:text-[#2B1208] transition cursor-pointer shadow"
                            aria-label="Previous photo"
                          >
                            <ChevronLeft className="h-4 w-4" />
                          </button>
                          <button
                            type="button"
                            onClick={() =>
                              setActiveStorePhoto((activeStorePhoto + 1) % storeImages.length)
                            }
                            className="size-8 rounded-full bg-[#FFF8E8]/90 text-[#2B1208] flex items-center justify-center hover:bg-[#D49D44] hover:text-[#2B1208] transition cursor-pointer shadow"
                            aria-label="Next photo"
                          >
                            <ChevronRight className="h-4 w-4" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* 3 Interactive Thumbnail Switches */}
                <div className="mt-5">
                  <div className="text-[11px] font-sans font-semibold uppercase tracking-wider text-[#7A1717] mb-2.5 flex items-center gap-1.5">
                    <TempleDiya className="h-3.5 w-3.5 text-[#D49D44]" />
                    <span>Explore Store Views (Click to Preview)</span>
                  </div>

                  <div className="grid grid-cols-3 gap-3 sm:gap-4">
                    {storeImages.map((img, idx) => {
                      const isActive = activeStorePhoto === idx;
                      return (
                        <button
                          key={idx}
                          type="button"
                          onClick={() => setActiveStorePhoto(idx)}
                          className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer text-left ${
                            isActive
                              ? "border-[#D49D44] ring-2 ring-[#D49D44]/40 scale-[1.02] shadow-md"
                              : "border-[#A9691C]/20 opacity-70 hover:opacity-100 hover:border-[#D49D44]/70"
                          }`}
                        >
                          <img
                            src={img}
                            alt={`Store angle ${idx + 1}`}
                            className="w-full h-full object-cover"
                          />
                          <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/70 via-transparent to-transparent flex items-end p-2">
                            <span className="text-[10px] font-display text-[#FFFDF8] font-medium leading-tight line-clamp-1">
                              View {idx + 1}
                            </span>
                          </div>
                          {isActive && (
                            <div className="absolute top-1.5 right-1.5 size-2 rounded-full bg-[#D49D44] ring-2 ring-white" />
                          )}
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>

              {/* Right Column: Single Store Editorial Information & Features */}
              <div className="lg:col-span-5 p-6 sm:p-8 md:p-10 flex flex-col justify-between bg-[#FFFFFF]">
                <div>
                  <div className="inline-flex items-center gap-1.5 text-xs uppercase tracking-[0.24em] text-[#D49D44] font-semibold mb-2">
                    <Crown className="h-3.5 w-3.5 text-[#7A1717]" />
                    <span>Sacred Sanctuary Store</span>
                  </div>

                  <h3 className="font-display text-2xl sm:text-3xl text-[#2B1208] font-normal leading-tight">
                    Devotional Offerings & Sacred Artifacts
                  </h3>

                  <div className="gold-line mt-3 mb-5 w-24" />

                  <p className="font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed">
                    Step inside our physical devotional store located directly inside the quiet and spiritual atmosphere of Radhe Krishna Tapovan. The store is thoughtfully organized with sacred artifacts, consecrated deities, authentic Tulsi malas, and aromatic pooja essentials to enrich your spiritual journey at home.
                  </p>

                  {/* What you will find inside the store */}
                  <div className="mt-6">
                    <h4 className="text-xs font-bold uppercase tracking-[0.2em] text-[#7A1717] mb-3">
                      Available Inside The Store
                    </h4>

                    <div className="grid grid-cols-2 gap-2.5 font-sans text-xs text-[#2B1208]">
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFF8E8]/70 border border-[#D49D44]/30">
                        <Flower2 className="h-4 w-4 text-[#7A1717] shrink-0" />
                        <span className="font-medium">Idols & Vigrahas</span>
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFF8E8]/70 border border-[#D49D44]/30">
                        <Flame className="h-4 w-4 text-[#7A1717] shrink-0" />
                        <span className="font-medium">Tulsi & Rudraksha</span>
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFF8E8]/70 border border-[#D49D44]/30">
                        <BookOpen className="h-4 w-4 text-[#7A1717] shrink-0" />
                        <span className="font-medium">Vedic Books</span>
                      </div>
                      <div className="flex items-center gap-2 p-2.5 rounded-lg bg-[#FFF8E8]/70 border border-[#D49D44]/30">
                        <Gift className="h-4 w-4 text-[#7A1717] shrink-0" />
                        <span className="font-medium">Devotional Gifts</span>
                      </div>
                    </div>
                  </div>

                  {/* Store Key Highlights */}
                  <div className="mt-6 pt-5 border-t border-[#A9691C]/15 space-y-2.5 text-xs text-[#4B301B] font-sans">
                    <div className="flex items-start gap-2.5">
                      <ShieldCheck className="h-4 w-4 text-[#138808] shrink-0 mt-0.5" />
                      <span><strong>100% Consecrated:</strong> Every article is blessed during the daily temple aratis.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <Clock className="h-4 w-4 text-[#7A1717] shrink-0 mt-0.5" />
                      <span><strong>Open to Visitors:</strong> Accessible daily during morning and evening ashram hours.</span>
                    </div>
                    <div className="flex items-start gap-2.5">
                      <HandHeart className="h-4 w-4 text-[#D49D44] shrink-0 mt-0.5" />
                      <span><strong>Sevak Assistance:</strong> Dedicated devotees on-site to help you select items.</span>
                    </div>
                  </div>
                </div>

                {/* Store Action CTA Buttons */}
                <div className="mt-8 pt-6 border-t border-[#A9691C]/20 flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
                  <button
                    type="button"
                    onClick={() => handleOpenConsultation("Spiritual Store Visit & Inquiries")}
                    className="btn-red-luxury flex-1 inline-flex items-center justify-center gap-2 rounded-md px-6 py-3 text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md text-center"
                  >
                    <ShoppingBag className="h-4 w-4" />
                    <span>Inquire / Plan Visit</span>
                  </button>

                  <button
                    type="button"
                    onClick={() => setStoreModalIdx(activeStorePhoto)}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D49D44] bg-[#FFF8E8] px-5 py-3 text-xs font-bold uppercase tracking-wider text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition duration-300 cursor-pointer text-center"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>View All Photos</span>
                  </button>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Store Trust Strip */}
          <Reveal delay={120}>
            <div className="mt-10 rounded-2xl border border-[#D49D44]/30 bg-[#FFFDF8] p-6 sm:p-8 shadow-sm">
              <div className="grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
                <div className="flex flex-col items-center">
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 rounded-xl text-[#7A1717] mb-2">
                    <ShieldCheck className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#2B1208]">Sanctified Space</span>
                  <span className="text-[11px] text-[#4B301B] mt-0.5">Located inside Tapovan</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 rounded-xl text-[#7A1717] mb-2">
                    <HandHeart className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#2B1208]">Handpicked Items</span>
                  <span className="text-[11px] text-[#4B301B] mt-0.5">Vetted for spiritual authenticity</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 rounded-xl text-[#7A1717] mb-2">
                    <Flame className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#2B1208]">Arati Blessed</span>
                  <span className="text-[11px] text-[#4B301B] mt-0.5">Infused with holy mantras</span>
                </div>
                <div className="flex flex-col items-center">
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 rounded-xl text-[#7A1717] mb-2">
                    <Gift className="h-5 w-5" />
                  </div>
                  <span className="font-display text-sm font-semibold text-[#2B1208]">Pilgrim Souvenirs</span>
                  <span className="text-[11px] text-[#4B301B] mt-0.5">Carry blessings home</span>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 11. SEVA */}
      <section id="seva" className="py-16 sm:py-20 bg-[#FFF8E8] border-b border-[#A9691C]/20">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Seva"
            subtitle="Service becomes sacred when it is offered with love."
          />

          <Reveal delay={100}>
            <p className="text-center max-w-2xl mx-auto text-base text-[#4B301B] leading-relaxed font-sans mb-12 italic">
              "Every act of seva, whether small or great, can become an offering at the lotus feet of Sri Radhe and Sri Krishna."
            </p>
          </Reveal>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
            {[
              { title: "Annadanam", desc: "Share nourishing food and the warmth of compassion." },
              { title: "Supporting Children", desc: "Help create opportunities for children to learn, grow, and flourish." },
              { title: "Women's Empowerment", desc: "Support spaces that nurture dignity, confidence, education, and independence." },
              { title: "Tree Planting", desc: "Serve nature by planting and caring for trees." },
              { title: "Temple Seva", desc: "Contribute your time and effort to the care of sacred spaces." },
              { title: "Volunteer Opportunities", desc: "Offer your skills, time, and presence to the Tapovan community." },
              { title: "Supporting Retreats", desc: "Help create peaceful spaces for spiritual journeys and retreats." },
              { title: "Education", desc: "Support learning, wisdom, values, and meaningful growth." },
            ].map((s, i) => (
              <Reveal key={s.title} delay={i * 50}>
                <div className="p-5 rounded-xl border border-[#A9691C]/20 bg-[#FFFFFF] h-full hover:border-[#D49D44] transition duration-300 flex flex-col justify-between shadow-sm">
                  <div>
                    <h3 className="font-display text-lg text-[#2B1208] font-medium">{s.title}</h3>
                    <p className="text-xs text-[#4B301B] mt-1.5 leading-relaxed font-sans">{s.desc}</p>
                  </div>
                  <div className="gold-line mt-4 w-full" />
                </div>
              </Reveal>
            ))}
          </div>

          <div className="text-center">
            <button
              onClick={() => handleOpenConsultation("Join Seva")}
              className="rounded-md bg-[#D49D44] hover:bg-[#A9691C] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] transition cursor-pointer shadow-sm"
            >
              Join Seva
            </button>
          </div>
        </div>
      </section>

      {/* 11. THE VISION BEHIND RADHE KRISHNA TAPOVAN (FULL VERSION) */}
      <section id="founder" className="py-16 sm:py-24 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
            <div className="lg:col-span-5 lg:sticky lg:top-28">
              <Reveal>
                <div className="relative rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-2xl">
                  <img
                    src={founderImg}
                    alt="Sri Krishna Abhirra portrait"
                    className="w-full h-auto max-h-[560px] object-cover object-top rounded-2xl"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/85 via-transparent to-transparent" />
                  <div className="absolute bottom-6 left-6 right-6 text-[#FFFDF8]">
                    <div className="font-display text-2xl font-normal text-[#EEC87B]">
                      Sri Krishna Abhirra
                    </div>
                    <div className="text-xs uppercase tracking-[0.2em] text-[#FFFDF8]/80 font-sans mt-1 font-medium">
                      Founder &amp; Spiritual Visionary
                    </div>
                  </div>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  The Vision Behind Radhe Krishna Tapovan
                </span>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-[#7A1717] font-normal leading-tight">
                  Sri Krishna Abhirra
                </h2>
                <h3 className="mt-2 text-base sm:text-lg font-display text-[#D49D44] font-medium">
                  A Life Dedicated to Krishna Consciousness &amp; Woman Shakti
                </h3>
                <div className="gold-line mt-4 w-32 mb-8" />
              </Reveal>

              <Reveal delay={150}>
                <div className="space-y-6 font-sans text-base text-[#4B301B] leading-relaxed">
                  <p>
                    Sri Krishna Abhirra is the guiding founder and spiritual visionary behind Radhe Krishna Tapovan, inspired by a deep and enduring devotion to Sri Krishna and Radhe. Her vision is to share the timeless consciousness of Krishna with people across the world—not merely as a philosophy or belief, but as a living experience of love, devotion, awareness, compassion and inner transformation. Through the divine love of Radhe and Krishna, she envisions creating spaces where people can step away from the noise of life, reconnect with their inner self, experience devotion, discover spiritual wisdom and gradually bring Krishna Consciousness into their everyday living. Radhe represents the depth of divine love and surrender; Krishna represents consciousness, wisdom, joy and the art of living. Together, their eternal love becomes the heart of the Tapovan—a path that inspires people to live with greater love, awareness and purpose.
                  </p>

                  <p>
                    Alongside this spiritual vision stands another deeply important purpose: Woman Shakti. Sri Krishna Abhirra envisions Radhe Krishna Tapovan as a safe and nurturing ecosystem where women can discover their dignity, strength and purpose through education, spiritual awareness, meaningful work, financial independence, leadership and self-reliance. Women should have a place where they can say, <span className="font-medium text-[#7A1717]">“I am safe here. I am respected here. I can heal here. I can learn here. I can work here. I can grow here. I can serve here.”</span> Her dream is to nurture conscious, confident and compassionate women who can transform not only their own lives, but their families and communities. For Sri Krishna Abhirra, Krishna Consciousness and Woman Shakti are two expressions of one greater purpose—to awaken love within the individual and create a more conscious, compassionate and spiritually awakened world.
                  </p>

                  {/* SRI KRISHNA ABHIRRA’S VISION CALLOUT */}
                  <div className="p-7 sm:p-8 rounded-2xl border-2 border-[#D49D44]/50 bg-[#FFF8E8] shadow-md relative overflow-hidden my-6">
                    <Quote className="absolute top-4 right-4 h-12 w-12 text-[#D49D44]/20 pointer-events-none" />
                    <span className="text-xs uppercase tracking-[0.25em] text-[#7A1717] font-bold block mb-4">
                      Sri Krishna Abhirra’s Vision
                    </span>
                    <blockquote className="font-sans text-base sm:text-lg text-[#2B1208] leading-relaxed italic space-y-2">
                      <p className="font-medium">“Spread the love and consciousness of Radhe and Krishna across the world.</p>
                      <p className="font-medium">Awaken the Shakti within every woman.</p>
                      <p className="font-medium">And create a living community where devotion becomes life, awareness becomes wisdom, and Seva becomes the way we transform the world.”</p>
                    </blockquote>
                    <div className="mt-6 pt-4 border-t border-[#D49D44]/30 flex items-center justify-between flex-wrap gap-2">
                      <div className="font-display text-base text-[#7A1717] font-medium">
                        — Sri Krishna Abhirra
                      </div>
                      <span className="text-xs text-[#4B301B] font-sans">
                        Founder &amp; Spiritual Visionary
                      </span>
                    </div>
                  </div>

                  <div className="pt-2 flex flex-wrap items-center gap-4">
                    <button
                      onClick={() => handleOpenConsultation("Connect with Sri Krishna Abhirra's Vision")}
                      className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer"
                    >
                      <span>Connect with the Vision</span>
                      <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
                    </button>
                    <a
                      href="#women-empowerment"
                      className="inline-flex items-center gap-2 rounded-md border border-[#D49D44] bg-[#FFFFFF] px-6 py-3.5 text-xs font-bold uppercase tracking-[0.15em] text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition duration-300 shadow-sm"
                    >
                      <span>Explore Woman Shakti</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </div>
      </section>

      {/* 12. CONTACT */}
      <section id="contact" className="py-16 sm:py-20 bg-[#FFF8E8] border-b border-[#A9691C]/20 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img src={tapovanImg} alt="Tapovan Entrance" className="w-full h-full object-cover opacity-15" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#FFF8E8] via-[#FFF8E8]/80 to-[#FFF8E8]" />
        </div>

        <div className="relative z-10 mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Contact"
            subtitle="Connect with Radhe Krishna Tapovan for visits, guidance, seva, and inquiries."
          />

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-12 max-w-5xl mx-auto">
            {/* Phone */}
            <Reveal delay={50}>
              <div className="p-8 rounded-2xl border border-[#A9691C]/20 bg-[#FFFFFF] shadow-sm h-full flex flex-col justify-between hover:border-[#D49D44] transition duration-300">
                <div>
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 text-[#4B301B] rounded-xl w-fit mb-4">
                    <Phone className="h-6 w-6 text-[#7A1717]" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D49D44] font-semibold block mb-1">
                    Phone
                  </span>
                  <h3 className="font-display text-xl text-[#2B1208] font-medium mb-3">
                    Call Us
                  </h3>
                  <div className="space-y-2 font-sans text-sm text-[#4B301B]">
                    <div>
                      <a href="tel:9995969529" className="font-semibold text-base text-[#7A1717] hover:text-gold transition block">
                        99 95 96 95 29
                      </a>
                    </div>
                    <div>
                      <a href="tel:9995859292" className="font-semibold text-base text-[#7A1717] hover:text-gold transition block">
                        99 95 85 92 92
                      </a>
                    </div>
                  </div>
                </div>
                <div className="gold-line mt-6 w-full" />
              </div>
            </Reveal>

            {/* Mail id */}
            <Reveal delay={100}>
              <div className="p-8 rounded-2xl border border-[#A9691C]/20 bg-[#FFFFFF] shadow-sm h-full flex flex-col justify-between hover:border-[#D49D44] transition duration-300">
                <div>
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 text-[#4B301B] rounded-xl w-fit mb-4">
                    <Mail className="h-6 w-6 text-[#7A1717]" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D49D44] font-semibold block mb-1">
                    Mail ID
                  </span>
                  <h3 className="font-display text-xl text-[#2B1208] font-medium mb-3">
                    Email
                  </h3>
                  <p className="font-sans text-sm text-[#4B301B] mb-3 leading-relaxed">
                    Reach out to us via email for general inquiries, guidance, and programs.
                  </p>
                  <a
                    href="mailto:contact@radhekrishnatapovan.org"
                    className="font-medium text-sm text-[#7A1717] hover:text-gold transition break-all block"
                  >
                    contact@radhekrishnatapovan.org
                  </a>
                </div>
                <div className="gold-line mt-6 w-full" />
              </div>
            </Reveal>

            {/* Address */}
            <Reveal delay={150}>
              <div className="p-8 rounded-2xl border border-[#A9691C]/20 bg-[#FFFFFF] shadow-sm h-full flex flex-col justify-between hover:border-[#D49D44] transition duration-300">
                <div>
                  <div className="p-3 bg-[#FFF8E8] border border-[#D49D44]/30 text-[#4B301B] rounded-xl w-fit mb-4">
                    <MapPin className="h-6 w-6 text-[#7A1717]" />
                  </div>
                  <span className="text-xs uppercase tracking-[0.2em] text-[#D49D44] font-semibold block mb-1">
                    Address
                  </span>
                  <h3 className="font-display text-xl text-[#2B1208] font-medium mb-3">
                    Radhe Krishna Tapovan
                  </h3>
                  <div className="font-sans text-sm text-[#4B301B] leading-relaxed space-y-0.5">
                    <p className="font-medium text-[#2B1208]">Door no : 444</p>
                    <p>A4 - Bulding</p>
                    <p>Aristo road</p>
                    <p>Chembukkavu</p>
                    <p>Thrissur</p>
                    <p className="text-xs font-semibold text-[#7A1717] pt-1">680005</p>
                  </div>
                </div>
                <div className="gold-line mt-6 w-full" />
              </div>
            </Reveal>
          </div>

          <div className="text-center">
            <button
              onClick={() => handleOpenConsultation("Contact Inquiries")}
              className="rounded-md bg-[#D49D44] hover:bg-[#A9691C] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] transition cursor-pointer shadow-sm"
            >
              Get In Touch
            </button>
          </div>
        </div>
      </section>

      {/* 13. BLESSED OPPORTUNITY TO SERVE THE DIVINE (TEMPLE SPONSORSHIP) */}
      <section id="temple-sponsorship" className="py-16 sm:py-24 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative overflow-hidden">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <SectionHeaderCenter
            title="Blessed Opportunity to Serve the Divine"
            subtitle="Be part of manifesting a 50,000 sq. ft. sacred temple that will stand as a beacon of faith for generations to come."
          />

          {/* Intro Hero with Two Temple Images */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center mb-16">
            <div className="lg:col-span-7">
              <Reveal>
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  Sacred Temple Manifestation
                </span>
                <h3 className="font-display text-2xl sm:text-3xl lg:text-4xl text-[#7A1717] font-normal leading-tight mb-4">
                  A Heartfelt Invitation to All Devotees
                </h3>
                <div className="gold-line mt-2 w-24 mb-6" />

                <div className="space-y-4 font-sans text-base text-[#4B301B] leading-relaxed">
                  <p>
                    We extend a heartfelt invitation to all devotees to be part of this sacred journey. Your contribution and sponsorship hold immeasurable value in manifesting this divine project, spanning an expansive <strong>50,000 square feet</strong>. Each square foot is a steppingstone toward building a temple that will stand as a beacon of faith for generations to come.
                  </p>
                  <p>
                    Each square foot of this holy space can be sponsored at <strong>₹3,500</strong>. Your generous contribution will help cover the essential costs of temple construction and development, creating a legacy in your name or the name of your loved ones.
                  </p>
                </div>

                {/* Highlight Badge Card */}
                <div className="mt-6 p-5 rounded-xl border-2 border-[#D49D44]/60 bg-[#FFF8E8] shadow-sm flex flex-wrap items-center justify-between gap-4">
                  <div>
                    <span className="text-xs uppercase tracking-[0.2em] text-[#7A1717] font-bold block">
                      Sacred Contribution
                    </span>
                    <div className="font-display text-2xl sm:text-3xl text-[#2B1208] font-medium mt-1">
                      Sponsor a Square Foot: <span className="text-[#7A1717] font-bold">₹3,500</span>
                    </div>
                  </div>
                  <button
                    onClick={() => handleOpenConsultation("Sponsor Temple Square Feet")}
                    className="btn-red-luxury inline-flex items-center gap-2 rounded-md px-6 py-3 text-xs font-semibold uppercase tracking-[0.15em] cursor-pointer"
                  >
                    <span>Sponsor Now</span>
                    <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
                  </button>
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-6">
              <Reveal delay={150}>
                <div className="relative rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-xl group">
                  <img
                    src={temple1Img}
                    alt="Sacred Temple Architecture"
                    className="w-full h-[240px] sm:h-[260px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-xs font-display text-[#EEC87B] tracking-wider uppercase">
                    50,000 Sq. Ft. Temple Sanctuary
                  </div>
                </div>
              </Reveal>

              <Reveal delay={200}>
                <div className="relative rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-xl group">
                  <img
                    src={temple2Img}
                    alt="Sacred Temple Sanctum & Shrine"
                    className="w-full h-[240px] sm:h-[260px] object-cover object-center transition-transform duration-700 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/75 via-transparent to-transparent" />
                  <div className="absolute bottom-3 left-4 right-4 text-xs font-display text-[#EEC87B] tracking-wider uppercase">
                    Divine Temple Consecration
                  </div>
                </div>
              </Reveal>
            </div>
          </div>

          {/* Sacred Parts Sponsorship */}
          <div className="mb-16">
            <Reveal delay={100}>
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  Special Sponsorship
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                  Sponsorship of Sacred Temple Elements
                </h3>
                <div className="gold-line mt-3 mx-auto w-24 mb-4" />
                <p className="font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed">
                  In addition to square foot sponsorship, you have the blessed opportunity to sponsor various sacred parts of the temple, each of which carries profound spiritual significance.
                </p>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
              {[
                { name: "Upadevata Statues", desc: "Consecrate the divine sub-deities of the sacred shrine." },
                { name: "Ganapathi", desc: "Invoke the remover of obstacles for all spiritual endeavors." },
                { name: "Hanuman", desc: "Sponsor the deity of supreme devotion, courage, and seva." },
                { name: "Navagraha Statues", desc: "Sacred planetary shrines for balance, protection, and grace." },
                { name: "Stone Sculptures", desc: "Hand-carved traditional granite and stone temple artistry." },
                { name: "Kodi Maram (Flagpole)", desc: "The towering sacred flagpole connecting earth to heaven." },
                { name: "Talika Kudam (Sacred Crown)", desc: "The gilded temple shikhara crown radiating divine light." },
                { name: "Teertha Kulam (Holy Water Tank)", desc: "The sacred water body for divine ablution and purification." },
              ].map((item, idx) => (
                <Reveal key={item.name} delay={idx * 40}>
                  <div className="h-full p-5 rounded-xl border border-[#A9691C]/20 bg-[#FFFFFF] hover:border-[#D49D44] transition duration-300 shadow-sm flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center gap-2 text-[#7A1717] font-display text-base font-medium mb-2 group-hover:text-[#D49D44] transition">
                        <span className="text-[#D49D44] font-bold">»</span>
                        <span>{item.name}</span>
                      </div>
                      <p className="text-xs text-[#4B301B] font-sans leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                    <button
                      onClick={() => handleOpenConsultation(`Sponsor: ${item.name}`)}
                      className="mt-4 text-[11px] font-bold uppercase tracking-wider text-[#7A1717] hover:text-[#D49D44] transition text-left cursor-pointer inline-flex items-center gap-1"
                    >
                      <span>Inquire Sponsorship</span>
                      <ChevronRight className="h-3 w-3" />
                    </button>
                  </div>
                </Reveal>
              ))}
            </div>

            <Reveal delay={200}>
              <div className="p-6 rounded-2xl border border-[#D49D44]/40 bg-[#FFF8E8] text-center max-w-3xl mx-auto shadow-sm">
                <p className="font-display text-base sm:text-lg text-[#7A1717] italic leading-relaxed">
                  “This is a rare and blessed opportunity to be a part of this divine endeavor. By sponsoring these sacred elements, you are contributing to consecrate the space and invoke divine blessings for yourself and your family. Each offering is a pathway to spiritual fulfillment and eternal grace.”
                </p>
              </div>
            </Reveal>
          </div>

          {/* Donation for Temple Square Feet - Tier Table */}
          <div className="mb-16">
            <Reveal delay={100}>
              <div className="text-center max-w-3xl mx-auto mb-10">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  Contribution Tiers
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                  Donation for Temple Square Feet
                </h3>
                <div className="gold-line mt-3 mx-auto w-24" />
              </div>
            </Reveal>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
              {[
                { sqft: "For one thousand square feet", amount: "₹ 35,00,000", badge: "Grand Patron" },
                { sqft: "For five hundred square feet", amount: "₹ 17,50,000", badge: "Principal Benefactor" },
                { sqft: "For two fifty square feet", amount: "₹ 8,75,000", badge: "Sanctuary Pillar" },
                { sqft: "For one hundred square feet", amount: "₹ 3,50,000", badge: "Temple Guardian" },
                { sqft: "For fifty square feet", amount: "₹ 1,75,000", badge: "Sacred Builder" },
                { sqft: "For thirty square feet", amount: "₹ 1,05,000", badge: "Devotional Sponsor" },
                { sqft: "For twenty square feet", amount: "₹ 70,000", badge: "Seva Patron" },
                { sqft: "For ten square feet", amount: "₹ 35,000", badge: "Blessing Sponsor" },
                { sqft: "For five square feet", amount: "₹ 17,500", badge: "Faith Supporter" },
                { sqft: "For three square feet", amount: "₹ 10,500", badge: "Temple Seva" },
                { sqft: "For two square feet", amount: "₹ 7,000", badge: "Sacred Footstep" },
                { sqft: "For one square feet", amount: "₹ 3,500", badge: "Devotee Offering" },
              ].map((tier, idx) => (
                <Reveal key={tier.sqft} delay={idx * 30}>
                  <div className="h-full p-5 rounded-xl border border-[#A9691C]/20 bg-[#FFFFFF] hover:border-[#D49D44] transition duration-300 shadow-sm flex flex-col justify-between group">
                    <div>
                      <div className="flex items-center justify-between gap-2 mb-2">
                        <span className="text-[10px] uppercase font-bold tracking-widest text-[#D49D44] bg-[#FFF8E8] px-2 py-0.5 rounded border border-[#D49D44]/30">
                          {tier.badge}
                        </span>
                        <span className="text-xs font-semibold text-[#7A1717] font-mono">₹3,500/sqft</span>
                      </div>
                      <h4 className="font-display text-base text-[#2B1208] font-medium group-hover:text-[#7A1717] transition">
                        {tier.sqft}
                      </h4>
                      <div className="mt-2 font-display text-xl sm:text-2xl text-[#7A1717] font-bold">
                        {tier.amount}
                      </div>
                    </div>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Contact & Trust Management Information */}
          <Reveal delay={250}>
            <div className="p-8 sm:p-10 rounded-2xl border-2 border-[#D49D44]/60 bg-gradient-to-br from-[#FFF8E8] via-[#FFFFFF] to-[#FFF8E8] shadow-lg max-w-4xl mx-auto">
              <div className="text-center mb-8">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  Connect &amp; Contribute
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                  Temple Office &amp; Trust Management
                </h3>
                <p className="mt-2 font-sans text-sm text-[#4B301B]">
                  We warmly welcome your inquiries, donations, and other forms of support.
                </p>
                <div className="gold-line mt-3 mx-auto w-24" />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start mb-8">
                <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#A9691C]/20 shadow-sm space-y-2">
                  <span className="text-xs uppercase tracking-wider text-[#7A1717] font-bold block">
                    Temple Office Address
                  </span>
                  <div className="font-sans text-sm text-[#4B301B] space-y-0.5">
                    <p className="font-semibold text-[#2B1208]">Radhe Krishna Tapovan</p>
                    <p>Door no : 444, A4 – Building, Aristo road</p>
                    <p>Chembukkavu, Thrissur 680005</p>
                  </div>
                </div>

                <div className="p-5 rounded-xl bg-[#FFFFFF] border border-[#A9691C]/20 shadow-sm space-y-2">
                  <span className="text-xs uppercase tracking-wider text-[#7A1717] font-bold block">
                    Trust Management
                  </span>
                  <div className="font-sans text-sm text-[#4B301B] space-y-1">
                    <p>
                      <span className="font-medium text-[#2B1208]">WhatsApp: </span>
                      <a href="https://wa.me/919995969529" target="_blank" rel="noopener noreferrer" className="text-[#7A1717] hover:text-gold font-semibold transition">99 95 96 95 29</a>,{" "}
                      <a href="https://wa.me/919995859292" target="_blank" rel="noopener noreferrer" className="text-[#7A1717] hover:text-gold font-semibold transition">99 95 85 92 92</a>
                    </p>
                    <p>
                      <span className="font-medium text-[#2B1208]">Email: </span>
                      <a href="mailto:contact@radhekrishnatapovan.org" className="text-[#7A1717] hover:text-gold font-semibold transition">contact@radhekrishnatapovan.org</a>
                    </p>
                  </div>
                </div>
              </div>

              <div className="text-center border-t border-[#D49D44]/30 pt-6">
                <p className="font-display text-base text-[#7A1717] italic">
                  “May the grace of the Divine be with you always, and may your devotion lead to infinite blessings for you and your family.”
                </p>
                <div className="mt-6 flex justify-center">
                  <button
                    onClick={() => handleOpenConsultation("Blessed Opportunity to Serve the Divine")}
                    className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer shadow-md"
                  >
                    <span>Connect with Temple Office</span>
                    <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
                  </button>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 14. OUR NEXT DIVINE PROJECT (TRIDEVANA) */}
      <section id="tridevana" className="py-16 sm:py-20 bg-[#2B1208] text-[#FFF8E8] border-b border-[#D49D44]/30 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16">
              <span className="text-xs uppercase tracking-[0.3em] text-[#EEC87B] font-bold block mb-2">
                OUR NEXT DIVINE PROJECT
              </span>
              <h2 className="font-display text-4xl sm:text-5xl text-[#FFF8E8] font-normal tracking-tight">
                Tridevana – A Sacred Temple & Yogashram
              </h2>
              <p className="text-lg font-display text-[#EEC87B] mt-1">
                A Vision for the Future
              </p>
              <div className="gold-line mt-4 mx-auto w-32" />
            </div>
          </Reveal>

          <Reveal delay={100}>
            <div className="max-w-3xl mx-auto space-y-4 text-base text-[#FFF8E8]/90 leading-relaxed font-sans text-center mb-14">
              <p>
                Inspired by the divine love and teachings of Sri Radhe and Sri Krishna, our next sacred project, Tridevana Temple & Yogashram, is envisioned as a spiritual destination where ancient wisdom meets conscious living.
              </p>
              <p>
                Tridevana will be a divine space dedicated to devotion, meditation, yoga, spiritual learning, healing, and self-realization—a place where seekers can experience inner peace, divine connection, and the timeless beauty of Indian spiritual traditions.
              </p>
              <p>
                Through sacred architecture, peaceful gardens, meditation spaces, cultural activities, and spiritual gatherings, Tridevana aims to create an atmosphere where every visitor can reconnect with the Divine and discover harmony within themselves.
              </p>
            </div>
          </Reveal>

          {/* Vision of Tridevana */}
          <Reveal delay={150}>
            <div className="p-8 rounded-2xl border border-[#D49D44]/40 bg-[#5A1F16]/70 max-w-3xl mx-auto mb-14 text-center shadow-2xl">
              <h3 className="font-display text-xl text-[#EEC87B] font-medium mb-3">
                The Vision of Tridevana
              </h3>
              <p className="text-sm text-[#FFF8E8]/80 mb-4 font-sans italic">
                To create a living spiritual ecosystem where:
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#FFF8E8]/90 font-sans text-left">
                <div className="flex items-center gap-2 p-2 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Devotion becomes an experience</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Meditation becomes a way of life</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Wisdom becomes practical living</span>
                </div>
                <div className="flex items-center gap-2 p-2 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Nature becomes a place of healing</span>
                </div>
                <div className="flex items-center gap-2 p-2 sm:col-span-2 justify-center rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Community becomes a family of love and compassion</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Tridevana Will Include (10 items) */}
          <Reveal delay={200}>
            <div className="mb-14">
              <h3 className="font-display text-2xl text-center text-[#FFF8E8] font-normal mb-8">
                Tridevana Will Include
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
                {[
                  { title: "Sacred Temple Spaces", desc: "Spaces dedicated to prayer, devotion, and divine remembrance." },
                  { title: "Meditation & Yoga Halls", desc: "Peaceful environments for meditation, yoga, breathwork, and inner stillness." },
                  { title: "Spiritual Learning Centre", desc: "A place to explore spiritual wisdom, philosophy, culture, and conscious living." },
                  { title: "Bhagavad Gita & Vedic Wisdom Programs", desc: "Discover timeless teachings and their relevance to everyday life." },
                  { title: "Retreat Facilities", desc: "Spaces designed for deeper reflection, spiritual journeys, and transformative retreats." },
                  { title: "Nature Gardens & Sacred Groves", desc: "Peaceful natural spaces for walking, contemplation, meditation, and connection with nature." },
                  { title: "Sattvic Food & Community Dining", desc: "Simple, nourishing food shared in the spirit of gratitude and togetherness." },
                  { title: "Cultural Celebrations", desc: "Spaces for festivals, music, traditional arts, devotional gatherings, and cultural expression." },
                  { title: "Healing & Wellness Experiences", desc: "Holistic experiences that encourage balance, awareness, and inner wellbeing." },
                  { title: "Spaces for Seva and Gatherings", desc: "Open spaces where people can come together in service, devotion, learning, and community." },
                ].map((feat) => (
                  <div key={feat.title} className="p-4 rounded-xl border border-[#D49D44]/30 bg-[#5A1F16]/60 hover:border-[#EEC87B] transition duration-300 flex flex-col justify-between shadow-md">
                    <div>
                      <Flower2 className="h-4 w-4 text-[#EEC87B] mb-2" />
                      <h4 className="font-display text-sm text-[#EEC87B] font-medium">{feat.title}</h4>
                      <p className="text-xs text-[#FFF8E8]/85 mt-1 leading-relaxed font-sans">{feat.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Reveal>

          {/* Epilogue Banner */}
          <Reveal delay={250}>
            <div className="p-8 rounded-2xl border border-[#D49D44]/50 bg-gradient-to-r from-[#5A1F16] via-[#2B1208] to-[#5A1F16] text-center max-w-3xl mx-auto shadow-2xl space-y-3">
              <span className="text-xs uppercase tracking-[0.25em] text-[#EEC87B] font-bold block">
                A Divine Abode in the Making
              </span>
              <p className="text-base text-[#FFF8E8]/90 font-sans italic">
                "From the love of Radhe and Krishna, a vision is born—to create sacred spaces where every soul can experience devotion, peace, wisdom, and the presence of the Divine."
              </p>
              <div className="pt-2 font-display text-2xl text-[#EEC87B] font-medium">
                Coming Soon – Tridevana Temple & Yogashram
              </div>
              <p className="text-xs text-[#EEC87B]/75 uppercase tracking-widest font-sans">
                A journey from devotion to realization, from knowledge to experience, from seeking to becoming.
              </p>
              <div className="pt-3">
                <button
                  onClick={() => handleOpenConsultation("Tridevana Project Inquiry")}
                  className="rounded-md bg-gradient-to-r from-[#EEC87B] to-[#D49D44] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] hover:brightness-105 transition cursor-pointer shadow-md"
                >
                  Inquire & Support Tridevana
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-[#D49D44]/30 bg-[#2B1208] text-[#FFF8E8] py-14">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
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

              <div className="pt-2 text-xs text-[#FFF8E8]/80 font-sans space-y-1">
                <p className="text-gold font-medium">Radhe Krishna Tapovan</p>
                <p>Door no : 444, A4 - Bulding, Aristo road</p>
                <p>Chembukkavu, Thrissur 680005</p>
                <p className="pt-1">
                  <span className="text-gold font-medium">Ph: </span>
                  <a href="tel:9995969529" className="hover:text-gold transition font-medium">99 95 96 95 29</a>,{" "}
                  <a href="tel:9995859292" className="hover:text-gold transition font-medium">99 95 85 92 92</a>
                </p>
              </div>

              <div className="pt-2">
                <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-2">
                  Stay Connected
                </div>
                <p className="text-xs text-[#FFF8E8]/70 leading-relaxed mb-3">
                  Receive spiritual updates, event information, inspiration, and retreat news from the Tapovan.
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
              <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Quick Links</div>
              <ul className="space-y-2 text-xs text-[#FFF8E8]/85 font-sans">
                <li><a href="#hero" className="hover:text-gold transition">Home</a></li>
                <li><a href="#about" className="hover:text-gold transition">Our Tapovan</a></li>
                <li><a href="#offerings" className="hover:text-gold transition">Experience</a></li>
                <li><a href="#programs" className="hover:text-gold transition">Spiritual Journeys</a></li>
                <li><a href="#academy" className="hover:text-gold transition">Academy</a></li>
                <li><a href="#celebrations" className="hover:text-gold transition">Celebrations</a></li>
                <li><a href="#seva" className="hover:text-gold transition">Seva</a></li>
                <li><a href="#store" className="hover:text-gold transition">Store</a></li>
                <li><a href="#life" className="hover:text-gold transition">Gallery</a></li>
                <li><a href="#contact" className="hover:text-gold transition">Contact</a></li>
              </ul>
            </div>

            {/* Legal Links & Social */}
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Legal & Information</div>
              <ul className="space-y-2 text-xs text-[#FFF8E8]/85 font-sans">
                <li>
                  <button
                    onClick={() => setLegalType("privacy")}
                    className="hover:text-gold transition text-left cursor-pointer"
                  >
                    Privacy Policy
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setLegalType("terms")}
                    className="hover:text-gold transition text-left cursor-pointer"
                  >
                    Terms & Conditions
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setLegalType("refund")}
                    className="hover:text-gold transition text-left cursor-pointer"
                  >
                    Refund & Cancellation Policy
                  </button>
                </li>
              </ul>

              <div className="pt-4 flex items-center gap-3 text-gold">
                <a href="#" aria-label="Instagram" className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"><Instagram className="h-4 w-4" /></a>
                <a href="#" aria-label="YouTube" className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"><Youtube className="h-4 w-4" /></a>
                <a href="#" aria-label="Facebook" className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"><Facebook className="h-4 w-4" /></a>
                <a href="#" aria-label="WhatsApp" className="p-2 border border-gold/30 rounded hover:bg-gold hover:text-[#2B1208] transition"><MessageCircle className="h-4 w-4" /></a>
              </div>
            </div>
          </div>

          <div className="mt-12 pt-6 border-t border-[#D49D44]/20 flex flex-col sm:flex-row items-center justify-between text-xs text-[#FFF8E8]/60 gap-3">
            <div>
              © 2025 Radhe Krishna Tapovan. All Rights Reserved.
            </div>
            <div className="text-[#EEC87B] font-medium tracking-widest font-serif">
              ॥ Radhe Radhe · Hare Krishna ॥
            </div>
          </div>
        </div>
      </footer>

      {/* Interactive Modals */}
      <ConsultationModal
        isOpen={consultationOpen}
        onClose={() => setConsultationOpen(false)}
        defaultProgram={selectedProgram}
      />
      <LegalDialog type={legalType} onClose={() => setLegalType(null)} />
      <GalleryModal
        items={galleryItems}
        currentIndex={galleryModalIdx}
        onClose={() => setGalleryModalIdx(null)}
        onSelectIndex={(idx) => setGalleryModalIdx(idx)}
      />
      <GalleryModal
        items={productItems}
        currentIndex={productModalIdx}
        onClose={() => setProductModalIdx(null)}
        onSelectIndex={(idx) => setProductModalIdx(idx)}
      />
      <GalleryModal
        items={storeItems}
        currentIndex={storeModalIdx}
        onClose={() => setStoreModalIdx(null)}
        onSelectIndex={(idx) => setStoreModalIdx(idx)}
      />
    </div>
  );
}
