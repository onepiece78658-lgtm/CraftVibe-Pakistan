"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, Search, SearchCheck, ShoppingBag, X } from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { ProductCategory } from "@/data/products";

interface NavbarProps {
  cartCount: number;
  searchQuery: string;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: "All" | ProductCategory) => void;
  onOpenCart: () => void;
  onOpenSeoDemo: () => void;
}

const SUB_NAV_CATEGORIES: Array<"All" | ProductCategory> = [
  "All",
  "Smartphones",
  "Audio & Earbuds",
  "Smartwatches",
  "Chargers & Accessories",
];

export default function Navbar({
  cartCount,
  searchQuery,
  onSearchChange,
  onSelectCategory,
  onOpenCart,
  onOpenSeoDemo,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleCategoryClick = (cat: "All" | ProductCategory) => {
    onSelectCategory(cat);
    setMobileMenuOpen(false);
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Top Tier: Logo, Search Bar, Actions */}
      <div className="border-b border-slate-200/80">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            href="/#home"
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          >
            <span className="transition-transform duration-200 group-hover:scale-105">
              <BrandLogo />
            </span>
            <span className="flex items-center gap-1.5 text-lg font-extrabold tracking-tight text-slate-900">
              CraftVibe
              <span className="rounded-md bg-slate-900 px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                PK
              </span>
            </span>
          </Link>

          {/* Center: Electronics Store Search Input */}
          <div className="hidden max-w-md flex-1 md:block">
            <div className="relative">
              <Search className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => {
                  onSearchChange(e.target.value);
                  const el = document.getElementById("products");
                  if (el && e.target.value.length === 1) {
                    el.scrollIntoView({ behavior: "smooth" });
                  }
                }}
                placeholder="Search iPhone 15, S24 Ultra, AirPods, MagSafe..."
                aria-label="Search mobile phones and accessories"
                className="w-full rounded-full border border-slate-200 bg-slate-50 py-2 pl-10 pr-4 text-xs text-slate-900 outline-none transition-colors focus:border-indigo-500 focus:bg-white focus:ring-2 focus:ring-indigo-500/15"
              />
            </div>
          </div>

          {/* Right: SEO Demo & Cart */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSeoDemo}
              className="hidden items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition-colors hover:bg-indigo-100 sm:inline-flex"
            >
              <SearchCheck className="h-3.5 w-3.5" />
              SEO Demo
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white transition-colors hover:bg-indigo-600"
            >
              <ShoppingBag className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Cart</span>
              <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-500 px-1.5 text-[11px] font-bold text-white">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-lg border border-slate-200 p-2 text-slate-700 hover:bg-slate-100 md:hidden"
            >
              {mobileMenuOpen ? (
                <X className="h-4 w-4" />
              ) : (
                <Menu className="h-4 w-4" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Bottom Dark Tier: Electronics Store Navigation Bar (AMANTO style) */}
      <nav
        aria-label="Store Categories and Pages"
        className="hidden bg-slate-900 text-white md:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-6 py-2.5 text-xs font-medium">
            <Link
              href="/#home"
              className="text-slate-200 transition-colors hover:text-white"
            >
              Home
            </Link>
            {SUB_NAV_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className="text-slate-300 transition-colors hover:text-white"
              >
                {cat === "All" ? "All Products" : cat}
              </button>
            ))}
            <Link
              href="/#about"
              className="text-slate-300 transition-colors hover:text-white"
            >
              About Us
            </Link>
            <Link
              href="/#contact"
              className="text-slate-300 transition-colors hover:text-white"
            >
              Contact Us
            </Link>
          </div>

          <span className="text-[11px] font-medium text-emerald-400">
            Free COD Delivery Above PKR 5,000
          </span>
        </div>
      </nav>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-white px-4 py-4 md:hidden">
          <div className="relative mb-3">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search phones & accessories..."
              className="w-full rounded-xl border border-slate-200 bg-slate-50 py-2 pl-9 pr-3 text-xs text-slate-900 outline-none focus:border-indigo-500"
            />
          </div>
          <nav className="flex flex-col space-y-1">
            <Link
              href="/#home"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Home
            </Link>
            {SUB_NAV_CATEGORIES.map((cat) => (
              <button
                key={cat}
                type="button"
                onClick={() => handleCategoryClick(cat)}
                className="rounded-lg px-3 py-2 text-left text-sm font-medium text-slate-700 hover:bg-slate-100"
              >
                {cat === "All" ? "All Products" : cat}
              </button>
            ))}
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              About Us
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 text-sm font-medium text-slate-700 hover:bg-slate-100"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSeoDemo();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-xl border border-indigo-200 bg-indigo-50 px-3 py-2.5 text-sm font-semibold text-indigo-700"
            >
              <SearchCheck className="h-4 w-4" />
              SEO Product Demo
            </button>
          </nav>
        </div>
      )}
    </header>
  );
}
