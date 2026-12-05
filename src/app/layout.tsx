import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "CraftVibe Pakistan | Smart Lifestyle & Workspace Essentials",
    template: "%s",
  },
  description:
    "CraftVibe Pakistan is an academic e-commerce demonstration store offering reliable, fairly priced tech, workspace, and everyday carry essentials with nationwide Cash on Delivery.",
  keywords: [
    "CraftVibe Pakistan",
    "workspace essentials Pakistan",
    "wireless headphones Pakistan",
    "desk setup accessories",
    "academic e-commerce demo",
  ],
  openGraph: {
    title: "CraftVibe Pakistan | Smart Lifestyle & Workspace Essentials",
    description:
      "Shop curated tech, audio, and ergonomic workspace essentials delivered across Pakistan with Free Delivery above PKR 5,000 and Cash on Delivery.",
    type: "website",
    locale: "en_PK",
    siteName: "CraftVibe Pakistan",
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-slate-50 text-slate-900 selection:bg-indigo-100 selection:text-indigo-900">
        {children}
      </body>
    </html>
  );
}
