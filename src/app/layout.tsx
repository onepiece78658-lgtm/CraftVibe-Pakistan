import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Geist_Mono } from "next/font/google";
import "./globals.css";

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-sans",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CraftVibe Pakistan | Smartphones & Mobile Accessories",
    template: "%s",
  },
  description:
    "CraftVibe Pakistan offers PTA-approved smartphones, Apple AirPods Pro, AMOLED smartwatches, and fast MagSafe & GaN chargers with nationwide Cash on Delivery.",
  keywords: [
    "CraftVibe Pakistan",
    "smartphones Pakistan",
    "Apple AirPods Pro Pakistan",
    "mobile accessories Pakistan",
    "PTA approved phones",
  ],
  openGraph: {
    title: "CraftVibe Pakistan | Smartphones & Mobile Accessories",
    description:
      "Shop PTA-approved smartphones, wireless earbuds, smartwatches, and fast chargers across Pakistan with Free Delivery above PKR 5,000 and Cash on Delivery.",
    type: "website",
    locale: "en_PK",
    siteName: "CraftVibe Pakistan",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${plusJakarta.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-[#FAF8F5] text-[#2C2420] selection:bg-[#C05621]/20 selection:text-[#2C2420]">
        {children}
      </body>
    </html>
  );
}
