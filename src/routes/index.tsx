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
import { CourseModal, AcademyCourse } from "@/components/CourseModal";
import productsData from "@/data/products.json";
import { getWhatsAppUrl, getSectionWhatsAppUrl, RADHE_KRISHNA_MAPS_URL, RADHE_KRISHNA_WHATSAPP_PHONE } from "@/utils/whatsapp";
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
  Gem,
  Award,
} from "lucide-react";

export const Route = createFileRoute("/")({
  component: IndexPage,
  head: () => ({
    meta: [
      { title: "Radhe Krishna Tapovan — Spiritual Sanctuary, Vedic Academy & Devotional Home" },
      {
        name: "description",
        content:
          "Welcome to Radhe Krishna Tapovan (radhekrishnatapovan.com). Experience the eternal love of Sri Radhe and Sri Krishna through devotion, Vedic astrology diplomas, sound healing, Vastu, meditation retreats, and Woman Shakti empowerment in Thrissur, Kerala.",
      },
      {
        name: "keywords",
        content:
          "Radhe Krishna Tapovan, radhekrishnatapovan.com, Sri Krishna Abhirra, Radha Krishna, Krishna Consciousness, Vedic Astrology, Jyotish Shastra, Sound Healing, Nada Chikitsa, Vedic Vastu Shastra, Numerology, Meditation Sanctuary Kerala, Spiritual Healing, Woman Shakti, Satsang, Tridevana Temple, Temple Seva, Spiritual Store",
      },
      { property: "og:site_name", content: "Radhe Krishna Tapovan" },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "https://radhekrishnatapovan.com/" },
      { property: "og:title", content: "Radhe Krishna Tapovan — Spiritual Sanctuary, Vedic Academy & Devotional Home" },
      {
        property: "og:description",
        content:
          "A sacred home where every soul is invited to experience the eternal love of Sri Radhe and Sri Krishna through devotion, meditation, seva, Vedic courses, and joyful living.",
      },
      { property: "og:image", content: "https://radhekrishnatapovan.com/Logo.jpeg" },
      { property: "og:image:secure_url", content: "https://radhekrishnatapovan.com/Logo.jpeg" },
      { property: "og:image:type", content: "image/jpeg" },
      { property: "og:image:width", content: "1080" },
      { property: "og:image:height", content: "1080" },
      { property: "og:image:alt", content: "Radhe Krishna Tapovan Sanctuary Logo" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: "Radhe Krishna Tapovan — Spiritual Sanctuary & Devotional Home" },
      {
        name: "twitter:description",
        content:
          "Experience the eternal love of Sri Radhe and Sri Krishna through devotion, meditation, Vedic diplomas, and spiritual healing at Radhe Krishna Tapovan.",
      },
      { name: "twitter:image", content: "https://radhekrishnatapovan.com/Logo.jpeg" },
    ],
    links: [
      { rel: "canonical", href: "https://radhekrishnatapovan.com/" },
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
            className={`rounded-2xl object-cover border-none bg-transparent shadow-none group-hover:scale-105 transition-all duration-300 transform shrink-0 ${scrolled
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
  const academyCourses: AcademyCourse[] = [
    {
      id: "vedic-astrology",
      title: "Vedic Astrology",
      sanskritName: "Jyotish Shastra",
      tagline: "Understand your karma. Align your destiny. Live with purpose.",
      duration: "6 Months",
      mode: "Offline & Online",
      accent: "gold",
      badge: "Vedic Science",
      description:
        "Vedic Astrology is the ancient science of stars that explores the influence of planets on our lives and guides us toward clarity, purpose and spiritual growth.",
      modules: [
        "Fundamentals of Astrology",
        "Grahas & Rashis",
        "Birth Chart Analysis",
        "Dasha & Transit",
        "Predictive Techniques",
        "Remedial Measures",
      ],
      benefits: [
        "Understand your karma and align with your true destiny",
        "Master birth chart decoding, dasha cycles and planetary transits",
        "Learn traditional astrological remedies, gems and mantras",
        "Receive recognized professional diploma certification",
      ],
      eligibility: "Open to spiritual seekers, Vedic students, and beginners looking for cosmic clarity and guidance.",
      certification: "Professional Diploma in Vedic Astrology certified by Radhe Krishna Tapovan Academy.",
    },
    {
      id: "sound-healing",
      title: "Sound Healing",
      sanskritName: "Nada Chikitsa",
      tagline: "Heal with the power of vibrations. Restore balance. Elevate consciousness.",
      duration: "3 Months",
      mode: "Offline & Online",
      accent: "yellowGold",
      badge: "Vibrational Science",
      description:
        "Explore the ancient practice of sound, frequencies and healing instruments to support relaxation, balance and holistic wellbeing.",
      modules: [
        "Principles of Sound & Vibration",
        "Chakras & Sound Frequencies",
        "Tibetan Singing Bowls",
        "Mantras & Bija Sounds",
        "Sound Therapy Techniques",
        "Gong & Tuning Fork Healing",
        "Voice Healing & Toning",
        "Practical Healing Sessions",
      ],
      benefits: [
        "Conduct 1-on-1 and group sound baths with Tibetan bowls & gongs",
        "Harmonize chakras and energy bodies through resonant frequencies",
        "Master sacred mantras, bija sounds, and voice healing toning",
        "Certified credential to practice as a professional Sound Healer",
      ],
      eligibility: "Open to yoga teachers, meditation practitioners, therapists, and all wellness enthusiasts.",
      certification: "Professional Diploma in Sound Healing & Vibrational Therapy.",
    },
    {
      id: "vedic-vastu",
      title: "Vedic Vastu Shastra",
      sanskritName: "Sthapatya Veda",
      tagline: "Harmonize Energy. Enhance Living. Create Prosperity.",
      duration: "4 Months",
      mode: "Offline & Online",
      accent: "parrotGreen",
      badge: "Spatial Architecture",
      description:
        "Explore the traditional principles of Vastu Shastra and their application to homes, workplaces and living environments.",
      modules: [
        "Fundamentals of Vastu Shastra",
        "Vastu Purusha Mandala",
        "Directions, Elements & Energy Flow",
        "Land Selection & Plot Vastu",
        "Home Vastu & Room Placement",
        "Office, Shop & Factory Vastu",
        "Colors, Pyramids & Remedies",
        "Vastu Analysis Techniques",
        "Karmic Vastu & Energy Healing",
        "Practical Case Studies",
      ],
      benefits: [
        "Optimize residential, office, shop, and industrial spaces",
        "Implement non-demolition remedies using pyramids, colors, and metals",
        "Analyze land selection, plot geometry, and directional energy flows",
        "Professional certification to offer comprehensive Vastu consultations",
      ],
      eligibility: "Ideal for architects, interior designers, homeowners, builders, and Vastu seekers.",
      certification: "Professional Diploma in Vedic Vastu Shastra.",
    },
    {
      id: "vedic-numerology",
      title: "Vedic Numerology",
      sanskritName: "Sankhya Shastra",
      tagline: "Decode Numbers. Discover Destiny. Design a Meaningful Life.",
      duration: "6 Months",
      mode: "Offline & Online",
      accent: "orange",
      badge: "Cosmic Numbers",
      description:
        "Explore the traditional study of numbers, their vibrations and their relationship with life patterns, choices and personal growth.",
      modules: [
        "Basics of Numerology",
        "Numbers & Their Vibrations",
        "Name Correction Techniques",
        "Birth Date & Life Path Analysis",
        "Destiny Number & Life Purpose",
        "Pinnacle Cycles & Challenges",
        "Compatibility & Relationships",
        "Business & Name Numerology",
        "Advanced Prediction Methods",
        "Practical Case Studies",
      ],
      benefits: [
        "Decode birth dates, destiny numbers, and life purpose cycles",
        "Master business and personal name correction techniques",
        "Analyze compatibility for relationships and partnerships",
        "Launch an independent consulting practice as a certified Numerologist",
      ],
      eligibility: "Open to life coaches, counselors, personal growth seekers, and enthusiasts of numbers.",
      certification: "Professional Diploma in Vedic Numerology.",
    },
    {
      id: "kapalabhati-shastra",
      title: "Kapalabhati Shastra",
      sanskritName: "Samudrika Shastra",
      tagline: "Awaken Insight. Explore Ancient Wisdom. Transform Your Journey.",
      duration: "3–6 Months",
      mode: "Offline & Online",
      accent: "red",
      badge: "Karmic Wisdom",
      description:
        "Explore traditional concepts related to karmic patterns, ancestral influences, spiritual practices, energy and personal transformation.",
      modules: [
        "Introduction to Kapalabhati Shastra",
        "Anatomy & Symbolism of the Skull",
        "Karma, Manas & Ancestral Imprints",
        "Past Life Analysis Techniques",
        "Karmic Cleansing & Remedies",
        "Rituals for Protection & Blessings",
        "Case Studies & Practical Sessions",
        "Healing & Transformation Practices",
      ],
      benefits: [
        "Understand karmic imprints, mental tendencies (Manas), and ancestral roots",
        "Master past life analysis techniques and karmic cleansing remedies",
        "Learn rituals for spiritual protection, inner alignment, and blessings",
        "Specialized diploma recognition in Kapalabhati Shastra",
      ],
      eligibility: "Recommended for counselors, spiritual seekers, energy healers, and Vedic researchers.",
      certification: "Professional Diploma in Kapalabhati Shastra.",
    },
    {
      id: "reiki-healing",
      title: "Reiki Healing",
      sanskritName: "Universal Life Energy",
      tagline: "Heal Yourself. Heal the World.",
      duration: "3 Months",
      mode: "Offline & Online",
      accent: "green",
      badge: "Spiritual Energy",
      description:
        "Explore Reiki as an energy-based spiritual practice through principles, energy centres, symbols, meditation and guided healing practices.",
      modules: [
        "Introduction to Reiki — History, Principles & Origin",
        "Reiki Energy & How It Works",
        "Chakras & Energy Centers",
        "Self-Healing Techniques",
        "Distance & Group Healing",
        "Reiki Symbols, Mantras & Their Uses",
        "Emotional Healing & Energy Clearing",
        "Practical Healing on Self & Others",
        "Reiki Ethics & Professional Practice",
      ],
      benefits: [
        "Channel universal healing energy for physical and emotional wellbeing",
        "Master Reiki symbols, distant transmission, and space clearing",
        "Cleanse energy centers, release emotional blocks, and elevate vitality",
        "Attain Master Practitioner certification to guide and heal others",
      ],
      eligibility: "Open to anyone with an open heart and desire for healing and holistic health.",
      certification: "Professional Master Practitioner Diploma in Reiki Healing.",
    },
    {
      id: "pranic-healing",
      title: "Pranic Healing",
      sanskritName: "Prana Vidya Chikitsa",
      tagline: "Heal Energy. Heal Life. Heal the World.",
      duration: "3–4 Months",
      mode: "Offline & Online",
      accent: "amber",
      badge: "Prana Science",
      description:
        "Explore Prana, the human energy system and traditional energy-healing practices for cleansing, energizing and balancing.",
      modules: [
        "Introduction to Pranic Healing",
        "Understanding Prana & Energy",
        "Human Energy System",
        "Chakras & Their Functions",
        "Energy Cleansing Techniques",
        "Scanning & Energizing",
        "Distance Healing",
        "Self-Healing Techniques",
        "Advanced Healing Protocols",
        "Pranic Psychotherapy Basics",
        "Ethics & Professional Practice",
      ],
      benefits: [
        "Learn non-touch bioplasmic scanning, cleansing, and energizing",
        "Restore balance to all major chakras and subtle energy bodies",
        "Apply distance healing and advanced self-healing protocols",
        "Professional certification to establish a certified Pranic Healing practice",
      ],
      eligibility: "Open to all seekers, therapists, medical and wellness professionals, and caregivers.",
      certification: "Professional Diploma in Pranic Energy Healing.",
    },
    {
      id: "crystal-healing",
      title: "Crystal Healing",
      sanskritName: "Ratna & Sphatik Chikitsa",
      tagline: "Heal Yourself. Harmonize Your Space.",
      duration: "3 Months",
      mode: "Offline & Online",
      accent: "purple",
      badge: "Mineral Frequencies",
      description:
        "Explore crystals, their traditional properties and practical applications for meditation, energy practices and holistic wellbeing.",
      modules: [
        "Introduction to Crystal Healing",
        "Types, Origins & Properties of Crystals",
        "Chakras & Crystal Correspondences",
        "How Crystals Work",
        "Emotional & Physical Healing with Crystals",
        "Crystals for Love, Wealth, Protection, Health & Success",
        "Crystal Grids & Layouts",
        "Cleansing, Charging & Programming Crystals",
        "Crystal Healing for Home & Business",
        "How to Start Your Own Crystal Healing Practice",
        "Ethics & Professional Guidance",
      ],
      benefits: [
        "Master crystal correspondences for health, protection, love, and wealth",
        "Construct potent sacred geometry grids for homes and workplaces",
        "Learn cleansing, charging, programming, and body layout protocols",
        "Gain professional certification to launch your crystal healing practice",
      ],
      eligibility: "Open to all spiritual seekers, crystal enthusiasts, and holistic wellness practitioners.",
      certification: "Professional Diploma in Sacred Crystal Healing.",
    },
  ];

  const [consultationOpen, setConsultationOpen] = useState(false);
  const [selectedProgram, setSelectedProgram] = useState<string | undefined>();
  const [legalType, setLegalType] = useState<"privacy" | "terms" | "refund" | null>(null);
  const [galleryModalIdx, setGalleryModalIdx] = useState<number | null>(null);
  const [productModalIdx, setProductModalIdx] = useState<number | null>(null);
  const [storeModalIdx, setStoreModalIdx] = useState<number | null>(null);
  const [selectedAcademyCourse, setSelectedAcademyCourse] = useState<AcademyCourse | null>(null);
  const [activeStorePhoto, setActiveStorePhoto] = useState(0);
  const [newsletterEmail, setNewsletterEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const productGalleryModules = import.meta.glob<{ default: string }>(
    "@/assets/Products/*.jpeg",
    { eager: true }
  );
  const productItems = productsData.map((prod) => {
    const matchingKey = Object.keys(productGalleryModules).find((p) =>
      p.includes(prod.filename)
    );
    const img = matchingKey ? productGalleryModules[matchingKey].default : "";
    return {
      id: prod.id,
      title: prod.name,
      category: prod.category,
      img,
      caption: prod.caption,
    };
  });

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
                  onClick={() => handleOpenConsultation("Spiritual Journeys & Tapovan Experience")}
                  className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] cursor-pointer shadow-md hover:scale-105 transition-transform"
                >
                  <span>Begin Your Journey</span>
                  <ChevronRight className="h-4 w-4 text-[#FFFDF8]" />
                </button>

                <a
                  href={RADHE_KRISHNA_MAPS_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md border border-[#D49D44] bg-[#FFF8E8] px-7 py-4 text-xs font-bold uppercase tracking-[0.18em] text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition duration-300 shadow-xs"
                >
                  <MapPin className="h-4 w-4 text-[#7A1717]" />
                  <span>Visit / Get Directions</span>
                </a>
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
                  THE VISION BEHIND RADHE KRISHNA TAPOVAN
                </span>
                <h2 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                  Sri Krishna Abhirra
                </h2>
                <p className="text-sm font-sans text-[#D49D44] font-medium tracking-wide mt-1">
                  A Life Dedicated to the Wisdom &amp; Love of Sri Krishna, and the Awakening of Woman Shakti
                </p>
                <div className="gold-line mt-3 w-24 mb-5" />

                <p className="font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed mb-4 font-light">
                  Sri Krishna Abhirra is the Founder and Spiritual Visionary behind Radhe Krishna Tapovan. Her vision is to bring the wisdom, love and consciousness of Radhe Krishna into everyday life — creating a living path of love, devotion, inner transformation and Seva, while awakening the dignity, strength and purpose within every woman.
                </p>

                <blockquote className="space-y-2 font-sans text-sm sm:text-base text-[#4B301B] leading-relaxed italic border-l-2 border-[#D49D44] pl-4 py-2 bg-[#FFF8E8]/70 rounded-r-lg">
                  <p className="font-medium text-[#2B1208] not-italic">
                    “Let the love of Radhe Krishna become a living experience, the wisdom of Sri Krishna become a way of life, and the Shakti within every woman become a force of compassion, strength and transformation.”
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

            <div className="lg:col-span-5 lg:sticky lg:top-28 space-y-4">
              <Reveal delay={200}>
                <div className="rounded-2xl overflow-hidden border border-[#A9691C]/25 shadow-2xl group bg-[#FFFFFF]">
                  <div className="overflow-hidden">
                    <img
                      src={tapovanImg}
                      alt="Yugala Radhe Krishna Tapovan Sanctuary"
                      className="w-full h-auto max-h-[480px] object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  </div>
                  <div className="p-6 bg-gradient-to-br from-[#FFF8E8] via-[#FFFFFF] to-[#FFF8E8] border-t border-[#D49D44]/30 text-center">
                    <span className="text-xs uppercase tracking-[0.25em] text-[#7A1717] font-bold block mb-1.5 font-sans">
                      DIVINE SANCTUARY
                    </span>
                    <p className="font-display text-base sm:text-lg text-[#2B1208] italic leading-snug">
                      Where Radhe Krishna lives in every moment.
                    </p>
                    <div className="mt-3 pt-2.5 border-t border-[#D49D44]/30 text-xs font-bold uppercase tracking-widest text-[#A9691C] font-sans">
                      YUGALA RADHEKRISHNA TAPOVAN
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
            <a
              href={getWhatsAppUrl("Registration for: Experience a Day at the Tapovan", "Prayer, Meditation, Satsang, Seva")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md bg-[#D49D44] hover:bg-[#A9691C] px-8 py-4 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] transition shadow-md hover:scale-105"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Experience a Day at the Tapovan</span>
            </a>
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
      <section id="academy" className="py-16 sm:py-28 bg-[#FFFDF8] border-b border-[#A9691C]/20 relative overflow-hidden">
        {/* Subtle decorative background ambient glows */}
        <div className="pointer-events-none absolute -left-40 top-1/4 size-[520px] rounded-full bg-[#D49D44]/8 blur-3xl" />
        <div className="pointer-events-none absolute -right-40 bottom-1/4 size-[520px] rounded-full bg-[#7A1717]/5 blur-3xl" />

        <div className="relative mx-auto max-w-7xl px-6 lg:px-10">
          {/* Section Header */}
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-16 sm:mb-20">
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
                Explore professional diploma programs in Vedic sciences and healing arts, designed to bring traditional knowledge into practical learning and personal transformation.
              </p>
            </div>
          </Reveal>

          {/* COURSE GRID: 8 Professional Diploma Courses */}
          <div id="academy-courses" className="mb-20 sm:mb-28">
            <Reveal delay={80}>
              <div className="text-center mb-10 sm:mb-12">
                <div className="inline-flex items-center gap-2.5 rounded-full border border-[#D49D44]/35 bg-[#FFF8E8] px-5 py-2 shadow-xs hover:border-[#D49D44]/60 transition-colors">
                  <TempleDiya className="h-3.5 w-3.5 text-[#D49D44]" />
                  <span className="text-xs sm:text-[13px] font-display font-medium uppercase tracking-[0.22em] text-[#A9691C]">
                    Explore Our 8 Accredited Courses
                  </span>
                  <TempleDiya className="h-3.5 w-3.5 text-[#D49D44]" />
                </div>
              </div>
            </Reveal>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
              {academyCourses.map((c, idx) => {
                const accentBorder = {
                  gold: "border-[#D49D44]/70 hover:border-[#D49D44] shadow-[0_6px_24px_-4px_rgba(212,157,68,0.25)] ring-1 ring-[#D49D44]/20",
                  purple: "border-purple-300 hover:border-purple-500 shadow-[0_6px_24px_-4px_rgba(168,85,247,0.25)] ring-1 ring-purple-300/30",
                  red: "border-red-300 hover:border-[#7A1717] shadow-[0_6px_24px_-4px_rgba(220,38,38,0.25)] ring-1 ring-red-300/30",
                  green: "border-emerald-300 hover:border-emerald-600 shadow-[0_6px_24px_-4px_rgba(16,185,129,0.25)] ring-1 ring-emerald-300/30",
                  amber: "border-amber-300 hover:border-amber-600 shadow-[0_6px_24px_-4px_rgba(245,158,11,0.25)] ring-1 ring-amber-300/30",
                  orange: "border-[#FB923C] hover:border-[#EA580C] shadow-[0_6px_28px_-4px_rgba(251,146,60,0.40)] ring-1 ring-[#FB923C]/50",
                  parrotGreen: "border-[#84CC16] hover:border-[#65A30D] shadow-[0_6px_28px_-4px_rgba(132,204,22,0.40)] ring-1 ring-[#84CC16]/50",
                  yellowGold: "border-[#EAB308] hover:border-[#CA8A04] shadow-[0_6px_28px_-4px_rgba(234,179,8,0.40)] ring-1 ring-[#EAB308]/50",
                }[c.accent] || "border-[#D49D44]/60 hover:border-[#D49D44]";

                const accentBg = {
                  gold: "bg-gradient-to-br from-[#FFFDF5] via-[#FFF8E8] to-[#FFF0C8]",
                  purple: "bg-gradient-to-br from-[#FAF5FF] via-[#F3E8FF] to-[#E9D5FF]/80",
                  red: "bg-gradient-to-br from-[#FFF1F2] via-[#FFE4E6] to-[#FECDD3]/90",
                  green: "bg-gradient-to-br from-[#F0FDF4] via-[#DCFCE7] to-[#BBF7D0]/80",
                  amber: "bg-gradient-to-br from-[#FFFBEB] via-[#FEF3C7] to-[#FDE68A]/80",
                  orange: "bg-gradient-to-br from-[#FFF7ED] via-[#FFEDD5] to-[#FED7AA]",
                  parrotGreen: "bg-gradient-to-br from-[#F7FEE7] via-[#ECFCCB] to-[#D9F99D]",
                  yellowGold: "bg-gradient-to-br from-[#FEFCE8] via-[#FEF08A]/90 to-[#FDE047]/80",
                }[c.accent] || "bg-gradient-to-b from-[#FFFDF5] via-[#FFF8E8] to-[#FFF2D0]/70";

                const accentBadge = {
                  gold: "bg-[#FFFFFF] text-[#7A1717] border-[#D49D44]/70 shadow-xs",
                  purple: "bg-[#FFFFFF] text-purple-950 border-purple-400 shadow-xs",
                  red: "bg-[#FFFFFF] text-[#7A1717] border-red-400 shadow-xs",
                  green: "bg-[#FFFFFF] text-emerald-950 border-emerald-400 shadow-xs",
                  amber: "bg-[#FFFFFF] text-amber-950 border-amber-400 shadow-xs",
                  orange: "bg-[#FFEDD5] text-[#9A3412] border-[#FB923C] font-bold shadow-xs",
                  parrotGreen: "bg-[#ECFCCB] text-[#365314] border-[#84CC16] font-bold shadow-xs",
                  yellowGold: "bg-[#FEF08A] text-[#713F12] border-[#EAB308] font-bold shadow-xs",
                }[c.accent] || "bg-[#FFFFFF] text-[#7A1717] border-[#D49D44]/50 shadow-xs";

                const accentHairline = {
                  gold: "via-[#D49D44]",
                  purple: "via-purple-500",
                  red: "via-[#7A1717]",
                  green: "via-emerald-500",
                  amber: "via-amber-500",
                  orange: "via-[#EA580C]",
                  parrotGreen: "via-[#65A30D]",
                  yellowGold: "via-[#CA8A04]",
                }[c.accent] || "via-[#D49D44]";

                const accentBullet = {
                  gold: "bg-[#D49D44]",
                  purple: "bg-purple-600",
                  red: "bg-[#7A1717]",
                  green: "bg-emerald-600",
                  amber: "bg-amber-600",
                  orange: "bg-[#EA580C]",
                  parrotGreen: "bg-[#65A30D]",
                  yellowGold: "bg-[#CA8A04]",
                }[c.accent] || "bg-[#D49D44]";

                const accentCta = {
                  gold: "border-[#D49D44]/70 bg-[#FFFFFF] text-[#7A1717] hover:bg-[#7A1717] hover:text-[#FFFDF8] hover:border-[#7A1717]",
                  purple: "border-purple-400 bg-[#FFFFFF] text-purple-950 hover:bg-purple-900 hover:text-purple-50 hover:border-purple-900",
                  red: "border-red-400 bg-[#FFFFFF] text-[#7A1717] hover:bg-[#7A1717] hover:text-[#FFFDF8] hover:border-[#7A1717]",
                  green: "border-emerald-400 bg-[#FFFFFF] text-emerald-950 hover:bg-emerald-900 hover:text-emerald-50 hover:border-emerald-900",
                  amber: "border-amber-400 bg-[#FFFFFF] text-amber-950 hover:bg-amber-900 hover:text-amber-50 hover:border-amber-900",
                  orange: "border-[#FB923C] bg-[#FFF7ED] text-[#9A3412] hover:bg-[#EA580C] hover:text-[#FFFFFF] hover:border-[#EA580C] font-bold",
                  parrotGreen: "border-[#84CC16] bg-[#F7FEE7] text-[#365314] hover:bg-[#65A30D] hover:text-[#FFFFFF] hover:border-[#65A30D] font-bold",
                  yellowGold: "border-[#EAB308] bg-[#FEFCE8] text-[#713F12] hover:bg-[#CA8A04] hover:text-[#FFFFFF] hover:border-[#CA8A04] font-bold",
                }[c.accent] || "border-[#D49D44]/60 bg-[#FFFFFF] text-[#7A1717]";

                return (
                  <Reveal key={c.id} delay={(idx % 2) * 80}>
                    <div className={"group rounded-3xl border " + accentBorder + " " + accentBg + " p-7 sm:p-9 shadow-sm hover:shadow-2xl transition-all duration-300 flex flex-col justify-between h-full relative overflow-hidden"}>
                      {/* Top Hairline Accent */}
                      <div className={"absolute top-0 inset-x-0 h-1.5 bg-gradient-to-r from-transparent " + accentHairline + " to-transparent opacity-80 group-hover:opacity-100 transition-opacity"} />

                      <div>
                        {/* Course Badge & Number */}
                        <div className="flex items-center justify-between gap-2 mb-4">
                          <span className={"inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider " + accentBadge}>
                            {c.badge}
                          </span>
                          <span className="font-serif italic text-xs text-[#A9691C] font-semibold">
                            #{String(idx + 1).padStart(2, "0")}
                          </span>
                        </div>

                        {/* Title & Tagline */}
                        <h4 className="font-display text-xl sm:text-2xl text-[#2B1208] font-bold group-hover:text-[#7A1717] transition-colors leading-tight">
                          {String(idx + 1).padStart(2, "0")}. {c.title}
                        </h4>

                        <p className="mt-2 font-serif italic text-xs sm:text-sm text-[#7A1717] font-medium leading-relaxed">
                          "{c.tagline}"
                        </p>

                        {/* Full Description */}
                        <p className="mt-3 text-xs text-[#4B301B] font-sans leading-relaxed">
                          {c.description}
                        </p>

                        {/* What You Will Learn List */}
                        <div className="mt-4 pt-3.5 border-t border-[#A9691C]/15">
                          <div className="text-[11px] font-bold uppercase tracking-wider text-[#7A1717] mb-2.5 flex items-center gap-1.5">
                            <span>What You Will Learn</span>
                          </div>
                          <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-2 text-xs sm:text-[13px] text-[#2B1208]/90 font-sans">
                            {c.modules.map((mod, mIdx) => (
                              <li key={mIdx} className="flex items-start gap-2">
                                <span className={"size-1.5 rounded-full shrink-0 mt-1.5 " + accentBullet} />
                                <span className="leading-snug">{mod}</span>
                              </li>
                            ))}
                          </ul>
                        </div>

                        {/* Duration & Mode */}
                        <div className="mt-5 pt-3.5 border-t border-[#A9691C]/15 space-y-1.5 text-xs font-sans text-[#4B301B]">
                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-[#4B301B]/80 font-medium">Duration:</span>
                            <span className="font-semibold text-[#2B1208]">{c.duration}</span>
                          </div>

                          <div className="flex items-center justify-between">
                            <span className="text-[11px] text-[#4B301B]/80 font-medium">Mode:</span>
                            <span className="font-semibold text-[#2B1208]">{c.mode}</span>
                          </div>
                        </div>
                      </div>

                      {/* Explore Course CTA */}
                      <div className="mt-6 pt-4 border-t border-[#A9691C]/15 flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => setSelectedAcademyCourse(c)}
                          className={"flex-1 inline-flex items-center justify-center gap-1.5 rounded-xl border px-3 py-2.5 text-xs font-bold uppercase tracking-wider transition-all duration-300 cursor-pointer group/cta shadow-xs " + accentCta}
                        >
                          <span>Explore Details</span>
                          <span className="transition-transform duration-300 group-hover/cta:translate-x-1">→</span>
                        </button>
                        <a
                          href={getWhatsAppUrl("Academy Admission: " + c.title)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-1.5 rounded-xl border border-[#7A1717] bg-[#7A1717] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-[#FFFDF8] hover:bg-[#5C0F0F] transition shadow-xs"
                        >
                          <MessageCircle className="size-3.5" />
                          <span>Enquire</span>
                        </a>
                      </div>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>

          {/* FINAL CTA: Begin Your Journey of Knowledge & Transformation */}
          <Reveal delay={120}>
            <div className="rounded-3xl border border-[#A9691C]/30 bg-gradient-to-br from-[#FFF8E8] via-[#FFFFFF] to-[#FFF8E8] p-8 sm:p-14 text-center max-w-4xl mx-auto shadow-xl relative overflow-hidden">
              <div className="inline-flex items-center gap-2 text-xs uppercase tracking-[0.24em] text-[#D49D44] font-bold mb-3">
                <TempleDiya className="h-4 w-4 text-[#7A1717]" />
                <span>Admissions Open</span>
                <TempleDiya className="h-4 w-4 text-[#7A1717]" />
              </div>

              <h3 className="font-display text-2xl sm:text-4xl lg:text-5xl text-[#2B1208] font-normal leading-tight">
                Begin Your Journey of Knowledge & Transformation
              </h3>

              <p className="mt-4 max-w-xl mx-auto text-sm sm:text-base text-[#4B301B] font-sans leading-relaxed">
                Explore the program that resonates with your path.
              </p>

              <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
                <a
                  href="#academy-courses"
                  className="rounded-md border border-[#D49D44] bg-[#FFF8E8] px-7 py-3.5 text-xs font-bold uppercase tracking-[0.18em] text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition duration-300 shadow-sm"
                >
                  Explore All Courses
                </a>

                <a
                  href={getWhatsAppUrl("Academy Admission & Program Guidance")}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-red-luxury inline-flex items-center gap-2.5 rounded-md px-8 py-3.5 text-xs font-bold uppercase tracking-[0.18em] cursor-pointer shadow-lg hover:scale-105 transition-transform"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Enquire on WhatsApp</span>
                </a>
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
            {productItems.map((prod, idx) => (
              <Reveal key={prod.title} delay={(idx % 8) * 40}>
                <div
                  onClick={() => setProductModalIdx(idx)}
                  className="group relative rounded-2xl overflow-hidden border border-[#A9691C]/20 bg-[#FFFFFF] shadow-sm hover:border-[#D49D44] hover:shadow-xl transition-all duration-300 cursor-pointer flex flex-col justify-between"
                >
                  <div className="aspect-square w-full overflow-hidden bg-[#FFF8E8] relative flex items-center justify-center">
                    <img
                      src={prod.img}
                      alt={prod.title}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-108"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#2B1208]/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end p-4">
                      <span className="text-xs text-[#EEC87B] font-display tracking-wider flex items-center gap-1.5">
                        <Maximize2 className="h-3.5 w-3.5" />
                        <span>View Full Image</span>
                      </span>
                    </div>
                  </div>

                  <div className="p-3 sm:p-4 bg-[#FFFFFF] flex flex-col justify-between flex-1 border-t border-[#A9691C]/15 gap-2">
                    <div>
                      <span className="text-[10px] uppercase font-bold tracking-widest text-[#D49D44] bg-[#FFF8E8] px-2 py-0.5 rounded border border-[#D49D44]/30 mb-1 inline-block">
                        {prod.category}
                      </span>
                      <h4 className="font-display text-xs sm:text-sm text-[#2B1208] font-medium group-hover:text-[#7A1717] transition leading-snug line-clamp-2">
                        {prod.title}
                      </h4>
                    </div>
                    <div className="flex items-center justify-between pt-1 border-t border-[#A9691C]/10">
                      <span className="text-[10px] text-[#4B301B]/80 italic">Authentic &amp; Consecrated</span>
                      <button
                        onClick={(e) => {
                          e.stopPropagation();
                          handleOpenConsultation(`Product Inquiry: ${prod.title}`);
                        }}
                        className="text-[10px] sm:text-xs font-bold uppercase tracking-wider text-[#7A1717] hover:text-[#D49D44] transition cursor-pointer"
                      >
                        Inquire
                      </button>
                    </div>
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
                          className={`relative aspect-[4/3] rounded-xl overflow-hidden border-2 transition-all duration-300 cursor-pointer text-left ${isActive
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
                  <a
                    href={getWhatsAppUrl("Store: Sacred Sanctuary Store", "Idols, Malas, Crystals, Pooja essentials")}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-red-luxury flex-1 inline-flex items-center justify-center gap-2 rounded-md px-6 py-3.5 text-xs font-bold uppercase tracking-wider cursor-pointer shadow-md text-center hover:scale-[1.02] transition-transform"
                  >
                    <MessageCircle className="h-4 w-4" />
                    <span>Inquire on WhatsApp</span>
                  </a>

                  <a
                    href={RADHE_KRISHNA_MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#D49D44] bg-[#FFF8E8] px-5 py-3.5 text-xs font-bold uppercase tracking-wider text-[#7A1717] hover:bg-[#D49D44] hover:text-[#2B1208] transition duration-300 text-center"
                  >
                    <MapPin className="h-4 w-4 text-[#7A1717]" />
                    <span>Store Location</span>
                  </a>

                  <button
                    type="button"
                    onClick={() => setStoreModalIdx(activeStorePhoto)}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-[#A9691C]/30 bg-[#FFFFFF] px-4 py-3.5 text-xs font-bold uppercase tracking-wider text-[#4B301B] hover:bg-[#FFF8E8] transition duration-300 cursor-pointer text-center"
                  >
                    <Maximize2 className="h-3.5 w-3.5" />
                    <span>Photos</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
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
                  A Life Dedicated to the Wisdom &amp; Love of Sri Krishna, and the Awakening of Woman Shakti
                </h3>
                <div className="gold-line mt-4 w-32 mb-8" />
              </Reveal>

              <Reveal delay={150}>
                <div className="space-y-6 font-sans text-base text-[#4B301B] leading-relaxed">
                  <p>
                    Sri Krishna Abhirra is the guiding founder and spiritual visionary behind Radhe Krishna Tapovan, inspired by a deep and enduring devotion to Sri Radhe and Sri Krishna. Her vision is to share the timeless consciousness of Krishna with people across the world—not merely as a philosophy or belief, but as a living experience of love, devotion, awareness, compassion and inner transformation. Through the divine love of Sri Radhe and Sri Krishna, she envisions creating spaces where people can step away from the noise of life, reconnect with their inner self, experience devotion, discover spiritual wisdom and gradually bring Krishna Consciousness into their everyday living. Radhe represents the depth of divine love and surrender; Krishna represents consciousness, wisdom, joy and the art of living. Together, their eternal love becomes the heart of the Tapovan—a path that inspires people to live with greater love, awareness and purpose.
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
                      <a href="tel:+919995969529" className="font-semibold text-base text-[#7A1717] hover:text-gold transition block">
                        +91 99 95 96 95 29
                      </a>
                    </div>
                    <div>
                      <a href="tel:+919995859292" className="font-semibold text-base text-[#7A1717] hover:text-gold transition block">
                        +91 99 95 85 92 92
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
                    href="mailto:sreeradhesreekrishna@gmail.com"
                    className="font-medium text-sm text-[#7A1717] hover:text-gold transition break-all block"
                  >
                    sreeradhesreekrishna@gmail.com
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
                    <p className="font-medium text-[#2B1208]">Door no 444, Mission Quarters</p>
                    <p>Aristo road, Eastfort</p>
                    <p>Chembukkavu, Thrissur</p>
                    <p className="text-xs font-semibold text-[#7A1717] pt-1">PIN: 680001</p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-[#A9691C]/15">
                    <a
                      href={RADHE_KRISHNA_MAPS_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#7A1717] hover:text-[#D49D44] transition"
                    >
                      <MapPin className="h-3.5 w-3.5 text-[#D49D44]" />
                      <span>Open in Google Maps →</span>
                    </a>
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

      {/* 13. OUR NEXT DIVINE PROJECT (TRIDEVANA) - UPCOMING PROJECT */}
      <section id="tridevana" className="py-16 sm:py-20 bg-[#2B1208] text-[#FFF8E8] border-b border-[#D49D44]/30 relative">
        <div className="mx-auto max-w-7xl px-6 lg:px-10">
          <Reveal>
            <div className="text-center max-w-3xl mx-auto mb-14">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#EEC87B]/40 bg-[#5A1F16]/80 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.25em] text-[#EEC87B] mb-3">
                <TempleDiya className="h-3.5 w-3.5 text-[#EEC87B]" />
                <span>AN UPCOMING PROJECT</span>
                <TempleDiya className="h-3.5 w-3.5 text-[#EEC87B]" />
              </div>
              <h2 className="font-display text-4xl sm:text-5xl text-[#FFF8E8] font-normal tracking-tight">
                Tridevana – A Sacred Temple &amp; Yogashram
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
                Inspired by the divine love and teachings of Sri Radhe and Sri Krishna, our next sacred project, Tridevana Temple &amp; Yogashram, is envisioned as a spiritual destination where ancient wisdom meets conscious living.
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
                <div className="flex items-center gap-2 p-2.5 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Devotion becomes an experience</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Meditation becomes a way of life</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Wisdom becomes practical living</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Nature becomes a place of healing</span>
                </div>
                <div className="flex items-center gap-2 p-2.5 sm:col-span-2 justify-center rounded bg-[#2B1208] border border-[#D49D44]/30">
                  <Flower2 className="h-4 w-4 text-[#EEC87B] shrink-0" />
                  <span>Community becomes a family of love and compassion</span>
                </div>
              </div>
            </div>
          </Reveal>

          {/* Epilogue Banner */}
          <Reveal delay={200}>
            <div className="p-8 sm:p-10 rounded-2xl border border-[#D49D44]/50 bg-gradient-to-r from-[#5A1F16] via-[#2B1208] to-[#5A1F16] text-center max-w-3xl mx-auto shadow-2xl space-y-3">
              <span className="text-xs uppercase tracking-[0.25em] text-[#EEC87B] font-bold block">
                A Divine Abode in the Making
              </span>
              <p className="text-base text-[#FFF8E8]/90 font-sans italic">
                "From the love of Radhe and Krishna, a vision is born—to create sacred spaces where every soul can experience devotion, peace, wisdom, and the presence of the Divine."
              </p>
              <div className="pt-2 font-display text-2xl sm:text-3xl text-[#EEC87B] font-medium">
                Coming Soon – Tridevana Temple &amp; Yogashram
              </div>
              <p className="text-xs text-[#EEC87B]/75 uppercase tracking-widest font-sans">
                A journey from devotion to realization, from knowledge to experience, from seeking to becoming.
              </p>
              <div className="pt-3">
                <button
                  onClick={() => handleOpenConsultation("Tridevana Project Inquiry")}
                  className="rounded-md bg-gradient-to-r from-[#EEC87B] to-[#D49D44] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] hover:brightness-105 transition cursor-pointer shadow-md inline-flex items-center gap-2"
                >
                  <span>Inquire &amp; Support Tridevana</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 14. BLESSED OPPORTUNITY TO SERVE THE DIVINE (TEMPLE SPONSORSHIP) */}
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
                      onClick={() => window.open(getWhatsAppUrl(`Sponsor: ${item.name}`), "_blank")}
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

          {/* Donation for Temple Square Feet - Simple Responsive Table */}
          <div>
            <Reveal delay={100}>
              <div className="text-center max-w-3xl mx-auto mb-8">
                <span className="text-xs uppercase tracking-[0.25em] text-[#D49D44] font-semibold block mb-2">
                  Contribution Tiers
                </span>
                <h3 className="font-display text-2xl sm:text-3xl text-[#7A1717] font-normal">
                  Donation for Temple Square Feet
                </h3>
                <p className="font-sans text-sm text-[#4B301B] mt-2">
                  Sponsor sacred square footage at ₹3,500/sqft and build an eternal legacy of faith.
                </p>
                <div className="gold-line mt-3 mx-auto w-24" />
              </div>
            </Reveal>

            <Reveal delay={150}>
              <div className="max-w-4xl mx-auto overflow-hidden rounded-2xl border border-[#A9691C]/30 bg-[#FFFFFF] shadow-md">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse font-sans text-xs sm:text-sm">
                    <thead>
                      <tr className="bg-[#FFF8E8] border-b border-[#A9691C]/25 text-[#7A1717]">
                        <th className="py-3.5 px-4 sm:px-6 font-display font-bold uppercase tracking-wider text-xs">
                          Category / Patron Tier
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 font-display font-bold uppercase tracking-wider text-xs">
                          Square Feet
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 font-display font-bold uppercase tracking-wider text-xs text-center">
                          Rate
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 font-display font-bold uppercase tracking-wider text-xs text-right">
                          Sacred Offering
                        </th>
                        <th className="py-3.5 px-4 sm:px-6 font-display font-bold uppercase tracking-wider text-xs text-center">
                          Action
                        </th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-[#A9691C]/15 text-[#4B301B]">
                      {[
                        { tier: "Grand Patron", sqft: "For one thousand square feet (1,000 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 35,00,000" },
                        { tier: "Principal Benefactor", sqft: "For five hundred square feet (500 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 17,50,000" },
                        { tier: "Sanctuary Pillar", sqft: "For two fifty square feet (250 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 8,75,000" },
                        { tier: "Temple Guardian", sqft: "For one hundred square feet (100 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 3,50,000" },
                        { tier: "Sacred Builder", sqft: "For fifty square feet (50 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 1,75,000" },
                        { tier: "Devotional Sponsor", sqft: "For thirty square feet (30 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 1,05,000" },
                        { tier: "Seva Patron", sqft: "For twenty square feet (20 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 70,000" },
                        { tier: "Blessing Sponsor", sqft: "For ten square feet (10 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 35,000" },
                        { tier: "Faith Supporter", sqft: "For five square feet (5 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 17,500" },
                        { tier: "Temple Seva", sqft: "For three square feet (3 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 10,500" },
                        { tier: "Sacred Footstep", sqft: "For two square feet (2 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 7,000" },
                        { tier: "Devotee Offering", sqft: "For one square feet (1 sq.ft)", rate: "₹3,500/sqft", amount: "₹ 3,500" },
                      ].map((item, idx) => (
                        <tr
                          key={item.tier}
                          className={`hover:bg-[#FFF8E8]/70 transition-colors ${
                            idx % 2 === 0 ? "bg-[#FFFFFF]" : "bg-[#FFFDF8]"
                          }`}
                        >
                          <td className="py-3.5 px-4 sm:px-6 font-display font-medium text-[#2B1208]">
                            <span className="inline-block">{item.tier}</span>
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 font-medium text-[#4B301B]">
                            {item.sqft}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 text-center text-xs font-mono text-[#7A1717]">
                            {item.rate}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 text-right font-display text-base sm:text-lg font-bold text-[#7A1717]">
                            {item.amount}
                          </td>
                          <td className="py-3.5 px-4 sm:px-6 text-center">
                            <button
                              type="button"
                              onClick={() => handleOpenConsultation(`Sponsor: ${item.tier} (${item.sqft})`)}
                              className="inline-flex items-center justify-center rounded-md border border-[#D49D44] bg-[#FFF8E8] px-3 py-1.5 text-[11px] font-bold uppercase tracking-wider text-[#7A1717] hover:bg-[#7A1717] hover:text-[#FFFDF8] hover:border-[#7A1717] transition shadow-2xs cursor-pointer"
                            >
                              Sponsor
                            </button>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </div>
            </Reveal>
          </div>
        </div>
      </section>

      {/* 15. COMBINED FOOTER & TEMPLE OFFICE & TRUST MANAGEMENT */}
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
                We warmly welcome your inquiries, donations, and other forms of support.
              </p>
              <div className="gold-line mt-3 mx-auto w-24" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-3xl mx-auto mb-8">
              <div className="p-5 rounded-xl bg-[#2B1208]/90 border border-[#D49D44]/30 shadow-md space-y-2">
                <span className="text-xs uppercase tracking-wider text-[#EEC87B] font-bold block">
                  Temple Office Address
                </span>
                <div className="font-sans text-sm text-[#FFF8E8]/90 space-y-0.5">
                  <p className="font-semibold text-[#FFFDF8]">Radhe Krishna Tapovan</p>
                  <p>Door no 444, Mission Quarters, Aristo road, Eastfort</p>
                  <p>Chembukkavu, Thrissur 680001</p>
                </div>
              </div>

              <div className="p-5 rounded-xl bg-[#2B1208]/90 border border-[#D49D44]/30 shadow-md space-y-2">
                <span className="text-xs uppercase tracking-wider text-[#EEC87B] font-bold block">
                  Trust Management
                </span>
                <div className="font-sans text-sm text-[#FFF8E8]/90 space-y-1.5">
                  <p>
                    <span className="font-medium text-[#EEC87B]">WhatsApp: </span>
                    <a href="https://wa.me/919995969529" target="_blank" rel="noopener noreferrer" className="text-[#FFF8E8] hover:text-[#EEC87B] font-semibold transition">+91 99 95 96 95 29</a>,{" "}
                    <a href="https://wa.me/919995859292" target="_blank" rel="noopener noreferrer" className="text-[#FFF8E8] hover:text-[#EEC87B] font-semibold transition">+91 99 95 85 92 92</a>
                  </p>
                  <p>
                    <span className="font-medium text-[#EEC87B]">Email: </span>
                    <a href="mailto:sreeradhesreekrishna@gmail.com" className="text-[#FFF8E8] hover:text-[#EEC87B] font-semibold transition">sreeradhesreekrishna@gmail.com</a>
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
              <div className="mt-6 flex justify-center">
                <button
                  onClick={() => handleOpenConsultation("Connect with Temple Office")}
                  className="rounded-md bg-gradient-to-r from-[#EEC87B] to-[#D49D44] px-8 py-3.5 text-xs font-bold uppercase tracking-[0.2em] text-[#2B1208] hover:brightness-105 transition cursor-pointer shadow-md inline-flex items-center gap-2"
                >
                  <span>Connect with Temple Office</span>
                  <ChevronRight className="h-4 w-4" />
                </button>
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
                <li><a href="#women-empowerment" className="hover:text-gold transition">Woman Shakti</a></li>
                <li><a href="#seva" className="hover:text-gold transition">Seva</a></li>
                <li><a href="#product-gallery" className="hover:text-gold transition">Product Gallery</a></li>
                <li><a href="#store" className="hover:text-gold transition">Store</a></li>
                <li><a href="#tridevana" className="hover:text-gold transition font-medium text-[#EEC87B]">Tridevana Temple &amp; Yogashram</a></li>
                <li><a href="#temple-sponsorship" className="hover:text-gold transition">Temple Sponsorship</a></li>
                <li><a href="#contact" className="hover:text-gold transition">Contact</a></li>
              </ul>
            </div>

            {/* Legal Links & Social */}
            <div className="lg:col-span-4 space-y-2">
              <div className="text-xs uppercase tracking-[0.2em] text-gold font-semibold mb-3">Legal &amp; Information</div>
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
                    Terms &amp; Conditions
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => setLegalType("refund")}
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
                  href="https://wa.me/919995969529"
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
      <CourseModal
        course={selectedAcademyCourse}
        isOpen={!!selectedAcademyCourse}
        onClose={() => setSelectedAcademyCourse(null)}
        onEnroll={(title) => handleOpenConsultation("Academy Admission: " + title)}
      />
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
