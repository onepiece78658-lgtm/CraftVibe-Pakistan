export type ProductCategory =
  | "Audio & Tech"
  | "Desk & Workspace"
  | "Everyday Carry";

export interface Product {
  id: string;
  slug: string;
  name: string;
  category: ProductCategory;
  price: number;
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
  "Audio & Tech",
  "Desk & Workspace",
  "Everyday Carry",
];

export const HERO_WORKSPACE_IMAGE =
  "https://images.unsplash.com/photo-1593642632559-0c6d3fc62b89?auto=format&fit=crop&w=1200&q=80";

export const PRODUCTS: Product[] = [
  {
    id: "cv-anc-40",
    slug: "studiopro-anc-40-wireless-headphones",
    name: "StudioPro ANC 40 Wireless Over-Ear Headphones",
    category: "Audio & Tech",
    price: 12950,
    badge: "Flagship SEO Product",
    isFlagshipSeo: true,
    shortDescription:
      "Hybrid active noise cancellation with 40-hour battery life and studio-grade 40mm drivers.",
    fullDescription:
      "Engineered for Pakistani university students, remote developers, and commuters who need distraction-free focus. The StudioPro ANC 40 combines hybrid -38dB active noise cancellation with plush memory-foam earcups, multipoint Bluetooth 5.3 pairing, and USB-C fast charging that delivers 5 hours of playback in just 10 minutes.",
    image:
      "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "Hybrid Active Noise Cancellation (-38dB) + Transparency Mode",
      "Up to 40 hours continuous playback (ANC On)",
      "40mm custom neodymium dynamic drivers",
      "Bluetooth 5.3 multipoint + 3.5mm wired backup cable",
      "USB-C rapid charge (10 min = 5 hours listening)",
    ],
    seoTitle:
      "Buy StudioPro ANC 40 Wireless Noise Cancelling Headphones in Pakistan | CraftVibe",
    seoDescription:
      "Shop StudioPro ANC 40 Bluetooth over-ear headphones with 40-hour battery life and active noise cancellation. Fast Cash on Delivery across Pakistan at CraftVibe.",
  },
  {
    id: "cv-ergo-stand",
    slug: "ergolift-aluminum-laptop-stand",
    name: "ErgoLift Aluminum Laptop Stand",
    category: "Desk & Workspace",
    price: 4950,
    badge: "Bestseller",
    shortDescription:
      "CNC-machined anodized aluminum riser with 6-level tilt adjustment and open airflow cooling.",
    fullDescription:
      "Say goodbye to neck strain during long study or coding sessions. The ErgoLift Aluminum Laptop Stand elevates your 11-inch to 17-inch laptop to an ergonomic eye level while its open-frame bridge dissipates heat naturally—keeping your machine cool even in warm summer weather.",
    image:
      "https://images.unsplash.com/photo-1527443224154-c4a3942d3acf?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "Aerospace-grade anodized aluminum alloy body",
      "Supports laptops from 11\" to 17\" (up to 6 kg)",
      "Non-slip silicone pads prevent scratches and wobble",
      "Folds flat for easy backpack portability",
      "Open-back ventilation reduces thermal throttling",
    ],
    seoTitle:
      "ErgoLift Aluminum Laptop Stand in Pakistan | Ergonomic Desk Riser | CraftVibe",
    seoDescription:
      "Order the ErgoLift CNC aluminum laptop stand for better posture and cooling. Ideal for students and remote workers in Pakistan with nationwide COD.",
  },
  {
    id: "cv-keychrono-kb",
    slug: "keychrono-mechanical-wireless-keyboard",
    name: "KeyChrono Mechanical Wireless Keyboard",
    category: "Desk & Workspace",
    price: 14500,
    shortDescription:
      "Compact 75% hot-swappable mechanical keyboard with dual-mode wireless and Mac/Windows layout.",
    fullDescription:
      "Built for crisp tactile feedback without cluttering your desk. The KeyChrono 75% mechanical keyboard pairs seamlessly with up to three devices via Bluetooth 5.1 or low-latency USB-C wired mode, featuring pre-lubed tactile switches, double-shot PBT keycaps, and a 4,000mAh rechargeable battery.",
    image:
      "https://images.unsplash.com/photo-1587829741301-dc798b83add3?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "Compact 84-key (75%) space-saving layout",
      "Hot-swappable PCB compatible with 3-pin & 5-pin switches",
      "Tri-device Bluetooth 5.1 + USB-C wired connectivity",
      "Durable double-shot PBT keycaps with warm white backlight",
      "4,000mAh battery lasting up to 180 hours (backlight off)",
    ],
    seoTitle:
      "KeyChrono Mechanical Wireless Keyboard Pakistan | 75% Hot-Swappable | CraftVibe",
    seoDescription:
      "Upgrade your typing experience with the KeyChrono 75% wireless mechanical keyboard. Dual Mac/Windows support and Cash on Delivery across Pakistan.",
  },
  {
    id: "cv-voltbank-20k",
    slug: "voltbank-20000mah-pd-fast-power-bank",
    name: "VoltBank 20,000mAh PD Fast Power Bank",
    category: "Audio & Tech",
    price: 6850,
    shortDescription:
      "65W USB-C Power Delivery portable charger built for smartphones, tablets, and ultrabooks.",
    fullDescription:
      "Reliable backup power for load-shedding, campus days, and intercity travel. The VoltBank 20,000mAh delivers up to 65W bidirectional USB-C PD output—capable of fast-charging a MacBook Air, iPad, or flagship Android phone simultaneously with intelligent multi-protect surge circuitry.",
    image:
      "https://images.unsplash.com/photo-1609091839311-d5365f9ff1c5?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "20,000mAh high-density lithium-polymer cell capacity",
      "65W USB-C PD output + dual 18W USB-A QC 3.0 ports",
      "Digital LED percentage display for exact charge status",
      "Airline-safe capacity with over-voltage & thermal protection",
      "Matte scratch-resistant polycarbonate shell",
    ],
    seoTitle:
      "VoltBank 20,000mAh 65W PD Fast Power Bank in Pakistan | CraftVibe",
    seoDescription:
      "Buy VoltBank 20,000mAh 65W USB-C PD power bank for laptops and phones. Reliable backup power with fast delivery across Pakistan.",
  },
  {
    id: "cv-nomadtech-pack",
    slug: "nomadtech-water-resistant-everyday-backpack",
    name: "NomadTech Water-Resistant Everyday Backpack",
    category: "Everyday Carry",
    price: 7400,
    shortDescription:
      "Minimalist 22L commuter pack with suspended 16-inch laptop sleeve and hidden anti-theft pocket.",
    fullDescription:
      "Designed for daily university commutes and co-working spaces across Lahore, Islamabad, and Karachi. Crafted from 900D water-repellent ballistic nylon with YKK weather-sealed zippers, the NomadTech Backpack organizes your laptop, charger, headphones, and notebook in a sleek, structured silhouette.",
    image:
      "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "22L capacity with dedicated padded 16\" laptop compartment",
      "900D water-resistant fabric + weather-sealed main zipper",
      "Breathable air-mesh back panel & luggage pass-through strap",
      "Hidden rear passport/wallet pocket for secure travel",
      "Internal tech organizer for cables, SSDs, and power bank",
    ],
    seoTitle:
      "NomadTech Water-Resistant Laptop Backpack in Pakistan | Everyday Carry | CraftVibe",
    seoDescription:
      "Shop the NomadTech 22L water-resistant everyday backpack with 16-inch padded laptop sleeve. Built for Pakistani commuters with COD delivery.",
  },
  {
    id: "cv-auradesk-lamp",
    slug: "auradesk-minimalist-led-task-lamp",
    name: "AuraDesk Minimalist LED Task Lamp",
    category: "Desk & Workspace",
    price: 5400,
    shortDescription:
      "Flicker-free asymmetrical desk light with stepless dimming and 3 color temperature presets.",
    fullDescription:
      "Protect your eyes during late-night assignment sprints and design reviews. The AuraDesk LED Task Lamp uses high-CRI (Ra>95) flicker-free LEDs with a weighted matte-black base and precision-hinged arm that illuminates your desk evenly without screen glare.",
    image:
      "https://images.unsplash.com/photo-1507473885765-e6ed057f782c?auto=format&fit=crop&w=1000&q=80",
    specs: [
      "High CRI (Ra > 95) flicker-free & low-blue-light LEDs",
      "3 color temperatures: Warm (3000K), Neutral (4500K), Cool (6000K)",
      "Touch-sensitive stepless brightness slider",
      "Weighted non-slip base with 180° articulating aluminum arm",
      "Low 10W USB-C power draw (works with power banks too)",
    ],
    seoTitle:
      "AuraDesk Minimalist LED Task Lamp in Pakistan | Eye-Care Desk Light | CraftVibe",
    seoDescription:
      "Illuminate your study or home office with the AuraDesk flicker-free LED task lamp. 3 color modes, stepless dimming, and COD across Pakistan.",
  },
];

export function formatPKR(amount: number): string {
  return `PKR ${amount.toLocaleString("en-PK")}`;
}
