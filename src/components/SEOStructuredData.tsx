import React from "react";

export function SEOStructuredData() {
  const schemaData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebSite",
        "@id": "https://radhekrishnatapovan.com/#website",
        "url": "https://radhekrishnatapovan.com/",
        "name": "Radhe Krishna Tapovan — Cultural Store & Temple Cafe",
        "alternateName": [
          "Radhe Krishna Tapovan Cultural Store",
          "Radhe Krishna Tapovan Temple Cafe",
          "Radhe Krishna Tapovan Digital Sanctuary",
          "Radhe Krishna Tapovan Academy",
          "Sri Radhe Krishna Tapovan"
        ],
        "description":
          "Explore Radhe Krishna Tapovan in Thrissur, Kerala — featuring our Cultural Store (Wholesale & Retail Pure Leather Bags, Healing Crystals, Rudraksha, Karingali Mala, Mural Paintings, Clay Art, Candles & Traditional Foods), Temple Cafe, and Spiritual Sanctuary.",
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
        "@type": ["LocalBusiness", "Store", "CafeOrCoffeeShop"],
        "@id": "https://radhekrishnatapovan.com/#cultural-store-cafe",
        "name": "Radhe Krishna Tapovan - Cultural Store & Temple Cafe",
        "url": "https://radhekrishnatapovan.com/cultural-store",
        "image": "https://radhekrishnatapovan.com/cultural-store-og.jpg",
        "logo": "https://radhekrishnatapovan.com/Logo.jpeg",
        "description":
          "Radhe Krishna Tapovan Cultural Store (Wholesale & Retail) & Temple Cafe in Thrissur, Kerala offering Pure Leather Bags, Healing Crystals, Rudraksha & Karingali Malas, Terracotta & Customised Clay Art, Kerala Mural Paintings, Perfumed Natural Candles, Silver Jewellery, Wooden Handicrafts, Traditional Food Products, and a peaceful Temple Cafe.",
        "telephone": ["+91-9995969529", "+91-9787109292"],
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
        "hasMap": "https://share.google/Jf8N4Qtp1z4v9ul9VP",
        "servesCuisine": "Sattvic Vegetarian Snacks & Traditional Beverages",
        "priceRange": "$$",
        "currenciesAccepted": "INR",
        "sameAs": [
          "https://share.google/Jf8N4Qtp1z4v9ul9VP",
          "https://www.instagram.com/radhekrishna_tapovan",
          "https://youtube.com/@radhekrishnathapovan",
          "https://wa.me/919995969529"
        ],
        "department": [
          {
            "@type": "Store",
            "name": "Pure Leather Collection (Wholesale & Retail)",
            "description": "Handbags, Executive & Laptop Bags, Travelling Bags, Daily Wear & Jute Bags, Leather Files, Wallets, Purses, Party Bags, and Jewellery Boxes."
          },
          {
            "@type": "Store",
            "name": "Crystals & Spiritual Malas (Wholesale & Retail)",
            "description": "Healing Crystals, Crystal Bracelets, Neck Chains, Pendants, Crystal Decor, Gemstones, Rudraksha (All Faces), Karingali Mala, and Spadika Mala."
          },
          {
            "@type": "Store",
            "name": "Terracotta, Clay Art & Handicrafts",
            "description": "Handcrafted Terracotta Pots, Customised Clay Art, Kerala Mural Paintings, Natural & Canvas Paintings, Customised Silver Jewellery, and Handcrafted Wooden Art."
          },
          {
            "@type": "Store",
            "name": "Home Fragrance, Brass & Traditional Foods",
            "description": "Perfumed Natural Candles, Essential Oils, Agarbatti, Brass & Gift Items, Homemade Pickles, Ragi, Wheat, Corn, and Avalose Podi."
          },
          {
            "@type": "CafeOrCoffeeShop",
            "name": "Temple Cafe",
            "description": "Serene traditional-modern temple cafe in Thrissur serving fresh sattvic food, homemade snacks, filter coffee, and herbal beverages alongside the sanctuary.",
            "hasMap": "https://share.google/Jf8N4Qtp1z4v9ul9VP"
          }
        ],
        "hasOfferCatalog": {
          "@type": "OfferCatalog",
          "name": "Cultural Store Wholesale & Retail Catalog and Temple Cafe",
          "itemListElement": [
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Pure Leather Collection (Wholesale & Retail)",
                "category": "Leather Goods",
                "description": "Handbags, Executive & Laptop Bags, Travelling Bags, Daily Wear & Jute Bags, Leather Files, Wallets, Purses, Party Bags, Jewellery Boxes."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Crystals & Spiritual Malas (Wholesale & Retail)",
                "category": "Spiritual Crystals & Malas",
                "description": "Healing Crystals, Crystal Bracelets, Neck Chains, Pendants, Crystal Decor, Gemstones, Rudraksha (All Faces), Karingali Mala, Spadika Mala."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Terracotta & Clay Art (Customised Designs Available)",
                "category": "Handicrafts & Pottery",
                "description": "Handcrafted terracotta pots, clay urulis, and customised clay decor items."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Paintings & Art Gallery (Customised Art Works)",
                "category": "Fine Art",
                "description": "Vibrant Kerala mural paintings and traditional natural & canvas paintings."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Home Fragrance & Brass Items",
                "category": "Home Fragrance & Brassware",
                "description": "Perfumed natural candles, essential oils, agarbatti, and brass gift items."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Silver Jewellery & Wooden Handicrafts",
                "category": "Jewellery & Woodcraft",
                "description": "Customised silver jewellery and intricate handcrafted wooden art."
              }
            },
            {
              "@type": "Offer",
              "itemOffered": {
                "@type": "Product",
                "name": "Traditional Food Products",
                "category": "Artisan Traditional Foods",
                "description": "Homemade pickles, ragi, wheat, corn, and avalose podi."
              }
            }
          ]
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
        "image": "https://radhekrishnatapovan.com/cultural-store-og.jpg",
        "description": "A sacred home where every soul is invited to experience the eternal love of Sri Radhe and Sri Krishna through devotion, meditation, seva, Cultural Store offerings, Temple Cafe, and joyful living.",
        "founder": {
          "@type": "Person",
          "name": "Sri Krishna Abhirra",
          "jobTitle": "Founder & Spiritual Visionary",
          "description": "Founder and Spiritual Visionary behind Radhe Krishna Tapovan, dedicated to the wisdom and love of Sri Krishna and the awakening of Woman Shakti."
        },
        "telephone": ["+91-9995969529", "+91-9787109292"],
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
        "hasMap": "https://share.google/Jf8N4Qtp1z4v9ul9VP",
        "sameAs": [
          "https://share.google/Jf8N4Qtp1z4v9ul9VP",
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
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P6M",
            "educationalCredentialAwarded": "Professional Diploma in Vedic Astrology",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 2,
            "name": "Sound Healing (Nada Chikitsa) Diploma",
            "description": "Heal with the power of vibrations, singing bowls, and sacred frequencies to restore balance and elevate consciousness.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P3M",
            "educationalCredentialAwarded": "Professional Diploma in Sound Healing & Vibrational Therapy",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 3,
            "name": "Vedic Vastu Shastra (Sthapatya Veda) Diploma",
            "description": "Harmonize energy, enhance living, and create prosperity in homes and workplaces using ancient spatial architecture.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P4M",
            "educationalCredentialAwarded": "Professional Diploma in Vedic Vastu Shastra",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 4,
            "name": "Vedic Numerology (Sankhya Shastra) Diploma",
            "description": "Decode cosmic numbers, discover destiny, and design a meaningful life through traditional name and birth number vibrations.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P6M",
            "educationalCredentialAwarded": "Professional Diploma in Vedic Numerology",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 5,
            "name": "Kapalabhati Shastra (Samudrika Shastra) Diploma",
            "description": "Awaken insight, explore ancestral and karmic patterns, and undergo deep spiritual transformation.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P6M",
            "educationalCredentialAwarded": "Professional Diploma in Kapalabhati Shastra",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 6,
            "name": "Reiki Healing (Universal Life Energy) Diploma",
            "description": "Master the hands-on vibrational energy channel for deep physical and emotional healing.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P3M",
            "educationalCredentialAwarded": "Professional Diploma in Reiki Healing",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 7,
            "name": "Pranic Healing (Prana Vidya Chikitsa) Diploma",
            "description": "Harness the subtle life force (Prana) to cleanse, balance, and revitalize the energy bodies.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
            "timeRequired": "P3M",
            "educationalCredentialAwarded": "Professional Diploma in Pranic Healing",
            "courseMode": ["online", "onsite"]
          },
          {
            "@type": "Course",
            "position": 8,
            "name": "Crystal Healing (Ratna & Sphatik Chikitsa) Diploma",
            "description": "Ancient mineral crystal therapy, chakra grid realignment, and sacred gems healing techniques.",
            "provider": { "@id": "https://radhekrishnatapovan.com/#organization" },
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
            "description": "Welcome to Radhe Krishna Tapovan Sanctuary, Cultural Store & Temple Cafe",
            "url": "https://radhekrishnatapovan.com/"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 2,
            "name": "Cultural Store (Wholesale & Retail)",
            "description": "Pure Leather Bags, Healing Crystals, Spiritual Malas, Clay Art, Mural Paintings, Candles & Traditional Foods",
            "url": "https://radhekrishnatapovan.com/cultural-store"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 3,
            "name": "Temple Cafe",
            "description": "Fresh food, snacks, and serene cafe ambiance in Thrissur",
            "url": "https://share.google/Jf8N4Qtp1z4v9ul9VP"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 4,
            "name": "Our Tapovan",
            "description": "Sacred Ashram & Spiritual Roots",
            "url": "https://radhekrishnatapovan.com/#about"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 5,
            "name": "Experience",
            "description": "Daily Aarti, Kirtan, Satsang, and Sattvic Bhojan",
            "url": "https://radhekrishnatapovan.com/#offerings"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 6,
            "name": "Academy",
            "description": "Vedic Astrology, Sound Healing & Vastu Diplomas",
            "url": "https://radhekrishnatapovan.com/#academy"
          },
          {
            "@type": "SiteNavigationElement",
            "position": 7,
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
