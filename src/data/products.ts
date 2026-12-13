export type ProductCategory =
  | "Smartphones"
  | "Audio & Earbuds"
  | "Smartwatches"
  | "Chargers & Accessories";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
  originalPrice?: number;
  shortDescription: string;
  fullDescription: string;
  image: string;
  specs: string[];
  isFlagshipSeo?: boolean;
  seoTitle: string;
  seoDescription: string;
  badge?: string;
}

export const CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Smartphones",
  "Audio & Earbuds",
  "Smartwatches",
  "Chargers & Accessories",
];

export const CATEGORY_SHOWCASE: Array<{
  category: ProductCategory;
  subtitle: string;
  image: string;
}> = [
  {
    category: "Smartphones",
    subtitle: "PTA Approved Flagships",
    image:
      "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?auto=format&fit=crop&w=600&q=80",
  },
  {
    category: "Audio & Earbuds",
    subtitle: "ANC Headphones & Pods",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=600&q=80",
  },
  {
    category: "Smartwatches",
    subtitle: "Fitness & AMOLED Wearables",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=600&q=80",
  },
  {
    category: "Chargers & Accessories",
    subtitle: "MagSafe, GaN & Power Banks",
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=600&q=80",
  },
];

export const HERO_MOBILE_IMAGE =
  "https://images.unsplash.com/photo-1592899677977-9c10ca588bbd?auto=format&fit=crop&w=1200&q=80";

export const PRODUCTS: Product[] = [
  {
    id: "airpods-pro-2",
    slug: "apple-airpods-pro-2nd-gen-usbc",
    name: "Apple AirPods Pro (2nd Gen) with MagSafe USB-C",
    category: "Audio & Earbuds",
    price: 64500,
    originalPrice: 69900,
    badge: "Flagship SEO Product",
    isFlagshipSeo: true,
    shortDescription:
      "H2 chip Active Noise Cancellation, Adaptive Audio, and Precision Finding USB-C MagSafe charging case.",
    fullDescription:
      "Powered by the Apple H2 headphone chip, AirPods Pro (2nd Generation) deliver up to 2x more Active Noise Cancellation, Personalized Spatial Audio, and Adaptive Transparency. Includes a dust-, sweat-, and water-resistant MagSafe Charging Case (USB-C) with built-in speaker and lanyard loop.",
    image:
      "https://images.unsplash.com/photo-1606220588913-b3aacb4d2f46?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "Apple H2 chip with up to 2x Active Noise Cancellation",
      "Adaptive Audio & Conversation Awareness",
      "Up to 6 hours listening time (30 hours with MagSafe USB-C case)",
      "IP54 dust, sweat, and water resistant (earbuds & case)",
      "4 pairs of silicone ear tips (XS, S, M, L) included",
    ],
    seoTitle:
      "Buy Apple AirPods Pro 2nd Gen USB-C in Pakistan | Original Price | CraftVibe",
    seoDescription:
      "Shop original Apple AirPods Pro (2nd Generation) with MagSafe USB-C case in Pakistan. Active Noise Cancellation, official warranty, and fast Cash on Delivery at CraftVibe.",
  },
  {
    id: "samsung-s24-ultra",
    slug: "samsung-galaxy-s24-ultra-256gb-pta",
    name: "Samsung Galaxy S24 Ultra 5G (12GB / 256GB — PTA Approved)",
    category: "Smartphones",
    price: 389000,
    originalPrice: 415000,
    badge: "PTA Approved",
    shortDescription:
      "6.8\" QHD+ Dynamic AMOLED 2X, Titanium frame, 200MP quad camera, and integrated S Pen.",
    fullDescription:
      "Built with a durable Titanium exterior and Corning Gorilla Armor display, the Samsung Galaxy S24 Ultra brings Galaxy AI, a 200MP pro-grade camera with 5x optical telephoto zoom, Snapdragon 8 Gen 3 performance, and an embedded S Pen for productivity.",
    image:
      "https://images.unsplash.com/photo-1610945415295-d9bbf067e59c?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "6.8\" QHD+ Dynamic AMOLED 2X, 120Hz (2600 nits peak)",
      "Snapdragon 8 Gen 3 for Galaxy • 12GB RAM • 256GB UFS 4.0",
      "200MP Wide + 50MP 5x Telephoto + 12MP Ultra-Wide",
      "5,000mAh battery with 45W Super Fast Charging",
      "Official PTA Approved • Dual SIM + eSIM",
    ],
    seoTitle:
      "Samsung Galaxy S24 Ultra 256GB PTA Approved Price in Pakistan | CraftVibe",
    seoDescription:
      "Order PTA Approved Samsung Galaxy S24 Ultra 5G (12GB/256GB) Titanium in Pakistan with nationwide insured delivery and verified warranty.",
  },
  {
    id: "iphone-15-pro-max",
    slug: "apple-iphone-15-pro-max-256gb-titanium",
    name: "Apple iPhone 15 Pro Max (256GB — Natural Titanium)",
    category: "Smartphones",
    price: 425000,
    badge: "PTA Approved",
    shortDescription:
      "Aerospace-grade titanium design, A17 Pro chip, Action Button, and 5x Tetraprism telephoto camera.",
    fullDescription:
      "Forged in aerospace-grade titanium, iPhone 15 Pro Max features the groundbreaking A17 Pro chip, a customizable Action button, USB-C with USB 3 transfer speeds, and a 48MP Main camera system paired with a 5x Telephoto lens.",
    image:
      "https://images.unsplash.com/photo-1695048133142-1a20484d2569?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "6.7\" Super Retina XDR ProMotion OLED (120Hz)",
      "Apple A17 Pro 3nm chip • 256GB storage",
      "48MP Main + 12MP 5x Telephoto + 12MP Ultra-Wide",
      "USB-C connector with USB 3 (up to 10Gb/s)",
      "PTA Approved • Factory Unlocked",
    ],
    seoTitle:
      "Apple iPhone 15 Pro Max 256GB PTA Price in Pakistan | CraftVibe",
    seoDescription:
      "Buy Apple iPhone 15 Pro Max 256GB Natural Titanium PTA Approved in Pakistan. Factory sealed with insured delivery at CraftVibe.",
  },
  {
    id: "pixel-8-pro",
    slug: "google-pixel-8-pro-128gb-obsidian",
    name: "Google Pixel 8 Pro (12GB / 128GB — Obsidian)",
    category: "Smartphones",
    price: 195000,
    shortDescription:
      "6.7\" Super Actua LTPO OLED, Google Tensor G3, Pro camera controls, and 7 years of OS updates.",
    fullDescription:
      "Google Pixel 8 Pro pairs the custom Tensor G3 chip with Google's brightest Super Actua display and a triple rear camera system featuring a 50MP main sensor, 48MP ultrawide with Macro Focus, and 48MP 5x telephoto.",
    image:
      "https://images.unsplash.com/photo-1598327105666-5b89351aff97?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "6.7\" Super Actua LTPO OLED (1–120Hz)",
      "Google Tensor G3 + Titan M2 security coprocessor",
      "50MP Main + 48MP Ultrawide + 48MP 5x Telephoto",
      "5,050mAh battery with 30W fast charging & Qi wireless",
      "IP68 water and dust protection",
    ],
    seoTitle:
      "Google Pixel 8 Pro 128GB Price in Pakistan | CraftVibe",
    seoDescription:
      "Shop Google Pixel 8 Pro Obsidian in Pakistan. Pro-grade AI photography, Super Actua 120Hz OLED, and fast nationwide COD.",
  },
  {
    id: "apple-watch-s9",
    slug: "apple-watch-series-9-45mm-midnight",
    name: "Apple Watch Series 9 GPS (45mm — Midnight Aluminum)",
    category: "Smartwatches",
    price: 112000,
    originalPrice: 119000,
    badge: "Bestseller",
    shortDescription:
      "S9 SiP dual-core processor, Double Tap gesture, 2,000-nit Always-On Retina display.",
    fullDescription:
      "Apple Watch Series 9 features the custom S9 SiP for faster on-device Siri, the magical Double Tap gesture for one-handed control, Blood Oxygen and ECG sensors, Crash Detection, and a brilliant 2,000-nit Always-On Retina display.",
    image:
      "https://images.unsplash.com/photo-1546868871-7041f2a55e12?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "45mm Midnight Aluminum case with Sport Band",
      "S9 SiP with 4-core Neural Engine & Double Tap gesture",
      "Always-On Retina LTPO OLED (up to 2,000 nits)",
      "ECG, Blood Oxygen, Heart Rate & Sleep Stages tracking",
      "WR50 swimproof + fast USB-C magnetic charging",
    ],
    seoTitle:
      "Apple Watch Series 9 45mm GPS Price in Pakistan | CraftVibe",
    seoDescription:
      "Buy Apple Watch Series 9 45mm Midnight Aluminum in Pakistan. Official S9 SiP smartwatch with fast nationwide delivery.",
  },
  {
    id: "galaxy-watch-6-classic",
    slug: "samsung-galaxy-watch-6-classic-47mm",
    name: "Samsung Galaxy Watch 6 Classic (47mm — Rotating Bezel)",
    category: "Smartwatches",
    price: 78500,
    shortDescription:
      "Iconic stainless steel rotating bezel, Sapphire Crystal glass, BIA body composition & Wear OS.",
    fullDescription:
      "Combining timeless watchmaking with smart health tracking, the Galaxy Watch 6 Classic brings back the tactile stainless steel rotating bezel alongside a larger Sapphire Crystal AMOLED display, sleep coaching, and Google Wear OS.",
    image:
      "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "47mm Stainless Steel case with physical rotating bezel",
      "1.5\" Super AMOLED with Sapphire Crystal protection",
      "Exynos W930 Dual-Core • 2GB RAM • 16GB storage",
      "BIA Body Composition, ECG & Sleep Coaching",
      "5ATM + IP68 + MIL-STD-810H durability",
    ],
    seoTitle:
      "Samsung Galaxy Watch 6 Classic 47mm in Pakistan | CraftVibe",
    seoDescription:
      "Order Samsung Galaxy Watch 6 Classic 47mm with rotating bezel in Pakistan. Fast Cash on Delivery and digital payments.",
  },
  {
    id: "sony-wh1000xm5",
    slug: "sony-wh-1000xm5-wireless-anc-headphones",
    name: "Sony WH-1000XM5 Wireless Noise Cancelling Headphones",
    category: "Audio & Earbuds",
    price: 89900,
    originalPrice: 96000,
    badge: "Top Rated",
    shortDescription:
      "Industry-leading 8-microphone ANC, 30-hour battery life, LDAC Hi-Res Audio, and multipoint Bluetooth.",
    fullDescription:
      "Equipped with two processors controlling 8 microphones, the Sony WH-1000XM5 delivers exceptional noise cancellation from airplane cabins to busy cafes. Enjoy crystal-clear voice calls, soft fit leather earpads, and 3 hours of playback from a 3-minute USB-C PD charge.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "8 microphones + Auto NC Optimizer for best-in-class ANC",
      "30mm precision-engineered carbon fiber driver unit",
      "Up to 30 hours battery life (ANC On) + USB-C PD quick charge",
      "Multipoint Bluetooth 5.2 + Speak-to-Chat",
      "Collapsible carrying case & 3.5mm audio cable included",
    ],
    seoTitle:
      "Sony WH-1000XM5 Wireless ANC Headphones Price in Pakistan | CraftVibe",
    seoDescription:
      "Buy Sony WH-1000XM5 wireless noise cancelling headphones in Pakistan with fast COD and nationwide courier shipping.",
  },
  {
    id: "anker-737-powerbank",
    slug: "anker-737-powercore-24000mah-140w",
    name: "Anker 737 PowerCore 24,000mAh 140W PD Power Bank",
    category: "Chargers & Accessories",
    price: 24500,
    badge: "Fast Charging",
    shortDescription:
      "140W bidirectional USB-C PD 3.1 power bank with smart digital wattage display for phones & MacBooks.",
    fullDescription:
      "Built for power users and load-shedding backup, the Anker 737 (GaNPrime) delivers up to 140W two-way USB-C Power Delivery 3.1—charging an iPhone 15 Pro up to 5 times or a MacBook Pro 16-inch at full speed while displaying real-time wattage on its crisp OLED screen.",
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "24,000mAh high-capacity airline-approved battery",
      "140W Max USB-C PD 3.1 (2x USB-C + 1x USB-A)",
      "Smart Digital Display showing real-time wattage & temp",
      "ActiveShield 2.0 continuous temperature monitoring",
      "Recharges to 70% in just 30 minutes",
    ],
    seoTitle:
      "Anker 737 24,000mAh 140W Power Bank in Pakistan | CraftVibe",
    seoDescription:
      "Shop Anker 737 140W PD 3.1 power bank (24,000mAh) in Pakistan for smartphones and laptops. Cash on Delivery nationwide.",
  },
  {
    id: "apple-magsafe-combo",
    slug: "apple-magsafe-15w-charger-20w-adapter",
    name: "Apple MagSafe 15W Wireless Charger + 20W USB-C Adapter",
    category: "Chargers & Accessories",
    price: 12800,
    shortDescription:
      "Magnetic snap-on 15W fast wireless charging bundle for iPhone 12 through iPhone 16 series.",
    fullDescription:
      "Perfectly aligned magnets attach cleanly to your iPhone for faster wireless charging up to 15W. This ready-to-use bundle pairs the official Apple MagSafe Charger (1m braided USB-C cable) with the Apple 20W USB-C Power Adapter.",
    image:
      "https://images.unsplash.com/photo-1586816879360-004f5b0c51e5?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "Up to 15W fast magnetic wireless charging for iPhone",
      "Qi-compatible for AirPods wireless charging cases",
      "Includes genuine Apple 20W USB-C Power Adapter",
      "1-meter integrated USB-C cable",
      "Precision magnetic alignment with MagSafe cases",
    ],
    seoTitle:
      "Apple MagSafe 15W Charger + 20W Adapter Bundle Pakistan | CraftVibe",
    seoDescription:
      "Order Apple MagSafe 15W Wireless Charger with 20W USB-C Adapter in Pakistan. Fast Cash on Delivery at CraftVibe.",
  },
  {
    id: "spigen-magfit-case",
    slug: "spigen-ultra-hybrid-magfit-iphone-15-pro",
    name: "Spigen Ultra Hybrid MagFit Case (iPhone 15 Pro)",
    category: "Chargers & Accessories",
    price: 4850,
    shortDescription:
      "Crystal-clear anti-yellowing hybrid bumper with integrated MagSafe ring and Air Cushion corners.",
    fullDescription:
      "Show off your iPhone's titanium finish without sacrificing drop protection. The Spigen Ultra Hybrid MagFit combines a shock-absorbent TPU bumper, rigid polycarbonate back, raised screen/camera bezels, and a strong built-in magnetic ring for MagSafe wallets and chargers.",
    image:
      "https://images.unsplash.com/photo-1601593346740-925612772716?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "Integrated MagSafe magnetic ring for wallets & chargers",
      "Air Cushion Technology on all four corners",
      "Infused blue-resin PC back resists yellowing",
      "Raised bezels protect Super Retina display & cameras",
      "Tactile covered buttons with precise port cutouts",
    ],
    seoTitle:
      "Spigen Ultra Hybrid MagFit Case iPhone 15 Pro Pakistan | CraftVibe",
    seoDescription:
      "Buy original Spigen Ultra Hybrid MagFit clear case for iPhone 15 Pro in Pakistan. Drop protection + MagSafe ready.",
  },
];

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}
