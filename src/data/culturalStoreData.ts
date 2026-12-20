import culturalStoreShowcaseImg from "@/assets/cultural-store/cultural-store-showcase.jpg";
import templeCafeImg from "@/assets/cultural-store/temple-cafe.jpg";
import pureLeatherImg from "@/assets/cultural-store/pure-leather-collection.jpg";
import crystalsMalasImg from "@/assets/cultural-store/crystals-spiritual-malas.jpg";
import terracottaClayImg from "@/assets/cultural-store/terracotta-clay-art.jpg";
import paintingsGalleryImg from "@/assets/cultural-store/paintings-art-gallery.jpg";
import homeFragranceBrassImg from "@/assets/cultural-store/home-fragrance-brass.jpg";
import jewelleryWoodenImg from "@/assets/cultural-store/jewellery-wooden-crafts.jpg";
import traditionalFoodsImg from "@/assets/cultural-store/traditional-food-products.jpg";
import { buildWhatsAppUrl } from "@/utils/whatsapp";

export const TEMPLE_CAFE_MAPS_URL = "https://share.google/Jf8N4Qtp1z4v9ul9VP";

export interface CulturalStoreCategory {
  id: string;
  title: string;
  badge?: string;
  shortDesc: string;
  items: string[];
  image: string;
  imageAlt: string;
  whatsappMessage: string;
}

export const CULTURAL_STORE_HIGHLIGHT = {
  title: "Radhe Krishna Tapovan Cultural Store",
  badge: "Wholesale & Retail Available",
  description:
    "Discover authentic Pure Leather Bags, Healing Crystals, Rudraksha & Karingali Spiritual Malas, Kerala Mural Paintings, Terracotta Clay Art, Perfumed Candles, Silver Jewellery, and Traditional Kerala Foods.",
  highlights: [
    "Pure Leather Bags",
    "Healing Crystals",
    "Spiritual Malas",
    "Mural Paintings",
    "Clay Art",
    "Candles & Traditional Foods",
  ],
  image: culturalStoreShowcaseImg,
  imageAlt:
    "Radhe Krishna Tapovan Cultural Store Thrissur featuring Pure Leather Bags, Healing Crystals, Spiritual Malas, Kerala Mural Paintings, and brass lamps",
};

export const TEMPLE_CAFE_HIGHLIGHT = {
  title: "Temple Cafe",
  badge: "Fresh Sattvic Food & Beverages",
  description:
    "Unwind in a serene, welcoming traditional-modern courtyard cafe alongside the sanctuary — offering freshly prepared homemade snacks, wholesome food, filter coffee, and soothing herbal beverages.",
  highlights: [
    "Fresh Homemade Snacks",
    "Traditional Beverages",
    "Peaceful Sanctuary Vibe",
  ],
  image: templeCafeImg,
  imageAlt:
    "Temple Cafe at Radhe Krishna Tapovan Thrissur with warm teak seating, brass lamps, fresh traditional sattvic snacks, filter coffee, and serene courtyard greenery",
  mapsUrl: TEMPLE_CAFE_MAPS_URL,
};

export const CULTURAL_STORE_CATEGORIES: CulturalStoreCategory[] = [
  {
    id: "pure-leather-collection",
    title: "Pure Leather Collection",
    badge: "Wholesale & Retail",
    shortDesc:
      "Premium handcrafted pure leather bags, office accessories, and timeless travel essentials crafted for durability and elegance.",
    items: [
      "Handbags",
      "Executive & Laptop Bags",
      "Travelling Bags",
      "Daily Wear & Jute Bags",
      "Leather Files",
      "Wallets & Purses",
      "Party Bags",
      "Jewellery Boxes",
    ],
    image: pureLeatherImg,
    imageAlt:
      "Pure Leather Collection at Radhe Krishna Tapovan Cultural Store Thrissur featuring handcrafted leather handbags, executive laptop bags, travelling bags, wallets, purses, and leather files",
    whatsappMessage:
      "Hi, I would like to enquire about the Pure Leather Collection (Wholesale/Retail) at Radhe Krishna Tapovan Cultural Store.",
  },
  {
    id: "crystals-spiritual-malas",
    title: "Crystals & Spiritual Malas",
    badge: "Wholesale & Retail",
    shortDesc:
      "Authentic energy-charged healing crystals, gemstone accents, and consecrated japa malas for meditation and daily sadhana.",
    items: [
      "Healing Crystals",
      "Crystal Bracelets",
      "Neck Chains & Pendants",
      "Crystal Decor",
      "Natural Gemstones",
      "Rudraksha (All Faces)",
      "Karingali Mala",
      "Spadika Mala",
    ],
    image: crystalsMalasImg,
    imageAlt:
      "Natural Healing Crystals, crystal bracelets, Rudraksha malas of all faces, Karingali malas, and Spadika malas at Radhe Krishna Tapovan Cultural Store Thrissur",
    whatsappMessage:
      "Hi, I would like to enquire about Crystals & Spiritual Malas (Wholesale/Retail) at Radhe Krishna Tapovan Cultural Store.",
  },
  {
    id: "terracotta-clay-art",
    title: "Terracotta & Clay Art",
    badge: "Customised Designs Available",
    shortDesc:
      "Earthy, hand-thrown traditional terracotta pottery and bespoke clay art decor sculpted by skilled Kerala artisans.",
    items: [
      "Handcrafted Terracotta Pots",
      "Sculpted Clay Urulis & Diyas",
      "Customised Clay Art & Decor",
    ],
    image: terracottaClayImg,
    imageAlt:
      "Handcrafted traditional terracotta pots, earthen urulis, and customised clay art decor at Radhe Krishna Tapovan Cultural Store Kerala",
    whatsappMessage:
      "Hi, I would like to enquire about Terracotta & Clay Art (Customised Designs Available) at Radhe Krishna Tapovan Cultural Store.",
  },
  {
    id: "paintings-art-gallery",
    title: "Paintings & Art Gallery",
    badge: "Customised Art Works",
    shortDesc:
      "Vibrant heritage Kerala mural paintings and expressive natural canvas artworks available ready-to-hang or custom-commissioned.",
    items: [
      "Kerala Mural Paintings",
      "Natural Pigment Paintings",
      "Traditional Canvas Artworks",
      "Customised Commissioned Art",
    ],
    image: paintingsGalleryImg,
    imageAlt:
      "Vibrant Kerala mural paintings and traditional natural canvas artworks in the Paintings & Art Gallery at Radhe Krishna Tapovan Thrissur",
    whatsappMessage:
      "Hi, I would like to enquire about Paintings & Art Gallery (Customised Art Works) at Radhe Krishna Tapovan Cultural Store.",
  },
  {
    id: "home-fragrance-brass",
    title: "Home Fragrance & Brass Items",
    badge: "Wholesale & Retail",
    shortDesc:
      "Sacred aromatic essentials paired with traditional handcrafted brass lamps and auspicious devotional gift articles.",
    items: [
      "Perfumed Natural Candles",
      "Pure Essential Oils",
      "Hand-Rolled Agarbatti",
      "Traditional Brass & Gift Items",
    ],
    image: homeFragranceBrassImg,
    imageAlt:
      "Perfumed natural candles, essential oil bottles, agarbatti incense sticks, and traditional Kerala brass lamps and gift items at Radhe Krishna Tapovan",
    whatsappMessage:
      "Hi, I would like to enquire about Home Fragrance & Brass Items at Radhe Krishna Tapovan Cultural Store.",
  },
  {
    id: "silver-jewellery-wooden-handicrafts",
    title: "Silver Jewellery & Wooden Handicrafts",
    badge: "Customised Craftsmanship",
    shortDesc:
      "Bespoke silver jewellery creations alongside intricately hand-carved rosewood and sandalwood traditional figurines.",
    items: [
      "Customised Silver Jewellery",
      "Artisan Pendants, Rings & Bangles",
      "Handcrafted Wooden Art",
      "Carved Keepsake Boxes & Sculptures",
    ],
    image: jewelleryWoodenImg,
    imageAlt:
      "Customised silver jewellery pieces and intricate handcrafted wooden art and carved figurines at Radhe Krishna Tapovan Cultural Store Thrissur",
    whatsappMessage:
      "Hi, I would like to enquire about Silver Jewellery & Wooden Handicrafts at Radhe Krishna Tapovan Cultural Store.",
  },
  {
    id: "traditional-food-products",
    title: "Traditional Food Products",
    badge: "Pure & Homemade",
    shortDesc:
      "Wholesome, chemical-free Kerala pantry staples and traditional homemade condiments prepared with care and purity.",
    items: [
      "Homemade Pickles",
      "Natural Ragi",
      "Heritage Wheat",
      "Wholesome Corn",
      "Roasted Avalose Podi",
    ],
    image: traditionalFoodsImg,
    imageAlt:
      "Traditional Kerala food products including neatly packed homemade pickles, ragi, wheat, corn, and avalose podi at Radhe Krishna Tapovan Cultural Store",
    whatsappMessage:
      "Hi, I would like to enquire about Traditional Food Products at Radhe Krishna Tapovan Cultural Store.",
  },
];

export function getCategoryWhatsAppHref(category: CulturalStoreCategory): string {
  return buildWhatsAppUrl(category.whatsappMessage);
}
