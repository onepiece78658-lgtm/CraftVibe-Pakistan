"use client";

import { useState } from "react";
import Link from "next/link";
import {
  ChevronDown,
  Heart,
  MapPin,
  Menu,
  Search,
  SearchCheck,
  ShoppingBag,
  Truck,
  User,
  X,
} from "lucide-react";
import BrandLogo from "@/components/BrandLogo";
import { CATEGORIES, formatPKR, ProductCategory } from "@/data/products";

interface NavbarProps {
  cartCount: number;
  cartSubtotal: number;
  searchQuery: string;
  selectedCategory: "All" | ProductCategory;
  onSearchChange: (q: string) => void;
  onSelectCategory: (cat: "All" | ProductCategory) => void;
  onOpenCart: () => void;
  onOpenSeoDemo: () => void;
  onUtilityNotice: (msg: string) => void;
}

export default function Navbar({
  cartCount,
  cartSubtotal,
  searchQuery,
  selectedCategory,
  onSearchChange,
  onSelectCategory,
  onOpenCart,
  onOpenSeoDemo,
  onUtilityNotice,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  const handleSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    scrollToSection("products");
  };

  return (
    <header className="sticky top-0 z-40 w-full bg-white shadow-xs">
      {/* Tier 1: Top Utility Bar */}
      <div className="border-b border-slate-100 bg-white text-[11px] text-[#666666]">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-2">
            <MapPin className="h-3.5 w-3.5 text-[#111111]" />
            <span>
              Welcome to <strong className="text-[#111111]">Craft Vibe Pakistan</strong> • PKR (Pakistan)
            </span>
          </div>

          <div className="hidden items-center gap-5 sm:flex">
            <button
              type="button"
              onClick={() =>
                onUtilityNotice("Academic Demo Store — No account login required.")
              }
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111111]"
            >
              <User className="h-3 w-3" />
              Account
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("hot-products")}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111111]"
            >
              <Heart className="h-3 w-3" />
              Wishlist
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="inline-flex items-center gap-1 transition-colors hover:text-[#111111]"
            >
              <Truck className="h-3 w-3" />
              Track Order
            </button>
          </div>
        </div>
      </div>

      {/* Tier 2: Main Middle Header */}
      <div className="bg-white py-3.5 sm:py-4">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 sm:px-6 lg:px-8">
          {/* Left: Brand Logo */}
          <Link
            href="/#home"
            className="group flex shrink-0 items-center gap-2.5 focus:outline-none"
          >
            <span className="transition-transform duration-200 group-hover:scale-105">
              <BrandLogo />
            </span>
            <div className="leading-tight">
              <span className="block text-base font-extrabold tracking-tight text-[#111111] sm:text-lg">
                Craft Vibe
              </span>
              <span className="block text-[10px] font-bold uppercase tracking-[0.18em] text-[#666666]">
                Pakistan
              </span>
            </div>
          </Link>

          {/* Center: Wide Pill Search Bar with Category Dropdown */}
          <form
            onSubmit={handleSearchSubmit}
            className="hidden max-w-xl flex-1 items-center rounded-full border border-slate-200 bg-[#F4F5F7] p-1 transition-colors focus-within:border-[#111111] focus-within:bg-white md:flex"
          >
            <div className="relative flex items-center border-r border-slate-200 pr-2">
              <select
                aria-label="Filter search by category"
                value={selectedCategory}
                onChange={(e) => {
                  onSelectCategory(e.target.value as "All" | ProductCategory);
                  scrollToSection("products");
                }}
                className="appearance-none bg-transparent py-1.5 pl-3 pr-7 text-xs font-semibold text-[#111111] outline-none cursor-pointer"
              >
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>
                    {cat === "All" ? "All Categories" : cat}
                  </option>
                ))}
              </select>
              <ChevronDown className="pointer-events-none absolute right-2.5 h-3.5 w-3.5 text-[#666666]" />
            </div>

            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search smartphones, AirPods, watches, chargers..."
              aria-label="Search products"
              className="flex-1 bg-transparent px-4 py-1.5 text-xs text-[#111111] placeholder:text-[#666666] outline-none"
            />

            <button
              type="submit"
              aria-label="Search catalog"
              className="flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-white transition-colors hover:bg-[#65B32E]"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </form>

          {/* Right: SEO Demo + Shopping Cart with Live Subtotal */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={onOpenSeoDemo}
              className="hidden items-center gap-1.5 rounded-full border border-slate-200 bg-[#F4F5F7] px-3.5 py-2 text-xs font-semibold text-[#111111] transition-colors hover:border-[#111111] hover:bg-white sm:inline-flex"
            >
              <SearchCheck className="h-3.5 w-3.5 text-[#65B32E]" />
              SEO Demo
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Open shopping cart with ${cartCount} items`}
              className="flex items-center gap-2.5 rounded-full border border-slate-200 bg-white px-3 py-1.5 text-left transition-colors hover:border-[#111111]"
            >
              <span className="relative flex h-8 w-8 items-center justify-center rounded-full bg-[#000000] text-white">
                <ShoppingBag className="h-4 w-4" />
                <span className="absolute -right-1 -top-1 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#65B32E] px-1 text-[10px] font-bold text-white">
                  {cartCount}
                </span>
              </span>
              <div className="hidden sm:block">
                <span className="block text-[10px] font-semibold uppercase tracking-wider text-[#666666]">
                  My Cart
                </span>
                <span className="block text-xs font-bold tabular-nums text-[#111111]">
                  {formatPKR(cartSubtotal)}
                </span>
              </div>
            </button>

            <button
              type="button"
              onClick={() => setMobileMenuOpen((prev) => !prev)}
              aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
              aria-expanded={mobileMenuOpen}
              className="inline-flex items-center justify-center rounded-full border border-slate-200 p-2 text-[#111111] hover:bg-[#F4F5F7] md:hidden"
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

      {/* Tier 3: Primary Jet-Black Navigation Bar */}
      <nav
        aria-label="Primary Navigation"
        className="hidden bg-[#111111] text-white md:block"
      >
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <div className="flex items-center gap-7 py-3 text-xs font-semibold uppercase tracking-wider">
            <Link
              href="/#home"
              className="text-white transition-colors hover:text-[#65B32E]"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("All");
                scrollToSection("products");
              }}
              className="text-slate-200 transition-colors hover:text-[#65B32E]"
            >
              Shop
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("categories")}
              className="text-slate-200 transition-colors hover:text-[#65B32E]"
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("hot-products")}
              className="text-slate-200 transition-colors hover:text-[#65B32E]"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("deals")}
              className="text-slate-200 transition-colors hover:text-[#65B32E]"
            >
              Deals
            </button>
            <Link
              href="/#about"
              className="text-slate-200 transition-colors hover:text-[#65B32E]"
            >
              About
            </Link>
            <Link
              href="/#contact"
              className="text-slate-200 transition-colors hover:text-[#65B32E]"
            >
              Contact
            </Link>
          </div>

          <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#65B32E]">
            <Truck className="h-3.5 w-3.5" />
            Free Shipping Above PKR 5,000
          </span>
        </div>
      </nav>

      {/* Mobile Collapsible Menu */}
      {mobileMenuOpen && (
        <div className="border-t border-slate-200 bg-[#111111] px-4 py-4 text-white md:hidden">
          <form
            onSubmit={handleSearchSubmit}
            className="mb-3 flex items-center rounded-full bg-white p-1"
          >
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchChange(e.target.value)}
              placeholder="Search phones & accessories..."
              className="flex-1 bg-transparent px-3 py-1.5 text-xs text-[#111111] outline-none"
            />
            <button
              type="submit"
              aria-label="Search"
              className="flex h-7 w-7 items-center justify-center rounded-full bg-[#000000] text-white"
            >
              <Search className="h-3.5 w-3.5" />
            </button>
          </form>

          <nav className="flex flex-col space-y-1 text-sm font-semibold">
            <Link
              href="/#home"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Home
            </Link>
            <button
              type="button"
              onClick={() => {
                onSelectCategory("All");
                scrollToSection("products");
              }}
              className="rounded-lg px-3 py-2 text-left hover:bg-white/10"
            >
              Shop All Products
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("categories")}
              className="rounded-lg px-3 py-2 text-left hover:bg-white/10"
            >
              Categories
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("hot-products")}
              className="rounded-lg px-3 py-2 text-left hover:bg-white/10"
            >
              New Arrivals
            </button>
            <button
              type="button"
              onClick={() => scrollToSection("deals")}
              className="rounded-lg px-3 py-2 text-left hover:bg-white/10"
            >
              Deals
            </button>
            <Link
              href="/#about"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              About Us
            </Link>
            <Link
              href="/#contact"
              onClick={() => setMobileMenuOpen(false)}
              className="rounded-lg px-3 py-2 hover:bg-white/10"
            >
              Contact Us
            </Link>
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSeoDemo();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-full bg-[#65B32E] px-4 py-2.5 text-xs font-bold uppercase tracking-wider text-white"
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
