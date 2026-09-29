import React from "react";

export function SEOStructuredData() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://radhekrishnatapovan.com/#website",
        "url": "https://radhekrishnatapovan.com/",
        "name": "Radhe Krishna Tapovan",
        "alternateName": [
          "Radhe Krishna Tapovan Digital Sanctuary",
          "Radhe Krishna Tapovan Spiritual Sanctuary & Devotional Home",
          "Radhe Krishna Tapovan Academy",
          "Sri Radhe Krishna Tapovan"
        ],
        "description": "A sacred digital sanctuary and devotional home dedicated to Sri Radhe Krishna, meditation, sound healing, Vedic sciences, and personal transformation.",
        "publisher": {
          "@id": "https://radhekrishnatapovan.com/#organization"
        },
        "inLanguage": "en-US",
        "potentialAction": {
          "@type": "SearchAction",
          "target": "https://radhekrishnatapovan.com/?q={search_term_string}",
          "query-input": "required name=search_term_string"
        }
      },
      {
        "@type": ["Organization", "PlaceOfWorship"],
        "@id": "https://radhekrishnatapovan.com/#organization",
        "name": "Radhe Krishna Tapovan",
        "legalName": "Radhe Krishna Tapovan",
        "alternateName": "Radhe Krishna Tapovan Sanctuary",
        "url": "https://radhekrishnatapovan.com/",
        "logo": {
          "@type": "ImageObject",
          "@id": "https://radhekrishnatapovan.com/#logo",
          "url": "https://radhekrishnatapovan.com/Logo.jpeg",
          "contentUrl": "https://radhekrishnatapovan.com/Logo.jpeg",
          "caption": "Radhe Krishna Tapovan Logo",
          "width": "1080",
          "height": "1080"
        },
        "image": "https://radhekrishnatapovan.com/Logo.jpeg",
        "description": "A sacred home where every soul is invited to experience the eternal love of Sri Radhe and Sri Krishna through devotion, meditation, seva, and joyful living.",
        "founder": {
          "@type": "Person",
          "name": "Sri Krishna Abhirra",
          "jobTitle": "Founder & Spiritual Visionary",
          "description": "Founder and Spiritual Visionary behind Radhe Krishna Tapovan, dedicated to the wisdom and love of Sri Krishna and the awakening of Woman Shakti."
        },
        "telephone": "+91 99 95 96 95 29",
        "email": "sreeradhesreekrishna@gmail.com",
        "address": {
          "@type": "PostalAddress",
          "streetAddress": "Door no 444, Mission Quarters, Aristo road, Eastfort, Chembukkavu",
          "addressLocality": "Thrissur",
          "addressRegion": "Kerala",
          "postalCode": "680001",
          "addressCountry": "IN"
        },
        "geo": {
          "@type": "GeoCoordinates",
          "latitude": 10.5157182,
          "longitude": 76.2261403
        },
        "hasMap": "https://share.google/SwNDabaxFXFMwGvMF",
        "sameAs": [
          "https://share.google/SwNDabaxFXFMwGvMF",
          "https://www.instagram.com/radhekrishna_tapovan",
          "https://youtube.com/@radhekrishnathapovan",
          "https://wa.me/919995969529"
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://radhekrishnatapovan.com/#courses",
        "name": "Radhe Krishna Tapovan Academy Diploma Programs",
        "description": "Professional diploma courses in ancient Vedic sciences, vibrational healing, and spiritual practices.",
        "itemListElement": [
          {
            "@type": "Course",
            "position": 1,
            "name": "Vedic Astrology (Jyotish Shastra) Diploma",
            "description": "Understand your karma. Align your destiny. Live with purpose through the ancient science of stars.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P6M",
            "educationalCredentialAwarded": "Professional Diploma in Vedic Astrology",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 2,
            "name": "Sound Healing (Nada Chikitsa) Diploma",
            "description": "Heal with the power of vibrations, singing bowls, and sacred frequencies to restore balance and elevate consciousness.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P3M",
            "educationalCredentialAwarded": "Professional Diploma in Sound Healing & Vibrational Therapy",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 3,
            "name": "Vedic Vastu Shastra (Sthapatya Veda) Diploma",
            "description": "Harmonize energy, enhance living, and create prosperity in homes and workplaces using ancient spatial architecture.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P4M",
            "educationalCredentialAwarded": "Professional Diploma in Vedic Vastu Shastra",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 4,
            "name": "Vedic Numerology (Sankhya Shastra) Diploma",
            "description": "Decode cosmic numbers, discover destiny, and design a meaningful life through traditional name and birth number vibrations.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P6M",
            "educationalCredentialAwarded": "Professional Diploma in Vedic Numerology",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 5,
            "name": "Kapalabhati Shastra (Samudrika Shastra) Diploma",
            "description": "Awaken insight, explore ancestral and karmic patterns, and undergo deep spiritual transformation.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P6M",
            "educationalCredentialAwarded": "Professional Diploma in Kapalabhati Shastra",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 6,
            "name": "Reiki Healing (Universal Life Energy) Diploma",
            "description": "Master the hands-on vibrational energy channel for deep physical and emotional healing.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P3M",
            "educationalCredentialAwarded": "Professional Diploma in Reiki Healing",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 7,
            "name": "Pranic Healing (Prana Vidya Chikitsa) Diploma",
            "description": "Harness the subtle life force (Prana) to cleanse, balance, and revitalize the energy bodies.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P3M",
            "educationalCredentialAwarded": "Professional Diploma in Pranic Healing",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 8,
            "name": "Crystal Healing (Ratna & Sphatik Chikitsa) Diploma",
            "description": "Ancient mineral crystal therapy, chakra grid realignment, and sacred gems healing techniques.",
            "provider": {
              "@id": "https://radhekrishnatapovan.com/#organization"
            },
            "timeRequired": "P2M",
            "educationalCredentialAwarded": "Professional Diploma in Crystal Healing",
            "courseMode": ["online", "onsite"]
          }
        ]
      },
      {
        "@type": "ItemList",
        "@id": "https://radhekrishnatapovan.com/#site-navigation",
        "name": "Tapovan Site Navigation",
        "itemListElement": [
          {
            "@type": "SiteNavigationElement",
            "position": 1,
            "name": "Home",
            "description": "Welcome to Radhe Krishna Tapovan Sanctuary",
            "url": "https://radhekrishnatapovan.com/#hero"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 2,
            "name": "Our Tapovan",
            "description": "Sacred Ashram & Spiritual Roots",
            "url": "https://radhekrishnatapovan.com/#about"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 3,
            "name": "Experience",
            "description": "Daily Aarti, Kirtan, Satsang, and Sattvic Bhojan",
            "url": "https://radhekrishnatapovan.com/#offerings"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 4,
            "name": "Spiritual Journeys",
            "description": "Meditation Retreats & Transformative Journeys",
            "url": "https://radhekrishnatapovan.com/#programs"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 5,
            "name": "Academy",
            "description": "Vedic Astrology, Sound Healing & Vastu Diplomas",
            "url": "https://radhekrishnatapovan.com/#academy"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 6,
            "name": "Spiritual Store",
            "description": "Sacred Idols, Japa Malas, Consecrated Puja Items",
            "url": "https://radhekrishnatapovan.com/#store"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 7,
            "name": "Woman Shakti",
            "description": "Awakening Divine Feminine Energy & Empowerment",
            "url": "https://radhekrishnatapovan.com/#women-empowerment"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 8,
            "name": "Seva & Sponsorship",
            "description": "Selfless Devotional Service & Temple Sponsorship",
            "url": "https://radhekrishnatapovan.com/#seva"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 9,
            "name": "Tridevana Temple & Yogashram",
            "description": "Upcoming Sacred Temple & Yogashram Project",
            "url": "https://radhekrishnatapovan.com/#tridevana"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 10,
            "name": "Contact & Visit",
            "description": "Location, Directions, Phone, and Inquiries",
            "url": "https://radhekrishnatapovan.com/#contact"
          }
        ]
      }
    ]
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(schemaData) }}
    />
  );
}
