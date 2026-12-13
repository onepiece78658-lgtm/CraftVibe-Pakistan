"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  Clock,
  ExternalLink,
  Headphones,
  Mail,
  MapPin,
  Phone,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Star,
  Store,
  Target,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import BrandLogo from "@/components/BrandLogo";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import ContactForm from "@/components/ContactForm";
import {
  CATEGORIES,
  CATEGORY_SHOWCASE,
  formatPKR,
  Product,
  ProductCategory,
  PRODUCTS,
} from "@/data/products";

const HERO_SLIDES = [
  {
    eyebrow: "New Arrivals • Pakistan",
    title: "Flagship Smartphones & Mobile Tech",
    subtitle:
      "PTA-approved Apple iPhone 15 Pro Max, Samsung Galaxy S24 Ultra, and Pixel 8 Pro delivered nationwide with Cash on Delivery.",
    ctaLabel: "Shop Now",
    targetCategory: "Smartphones" as ProductCategory,
    primaryProduct: PRODUCTS[2], // iPhone 15 Pro Max
    secondaryProduct: PRODUCTS[1], // S24 Ultra
    accentProduct: PRODUCTS[3], // Pixel 8 Pro
  },
  {
    eyebrow: "Audio & Wearables • 2026",
    title: "AirPods Pro & AMOLED Smartwatches",
    subtitle:
      "Original Apple AirPods Pro (2nd Gen), Sony WH-1000XM5 ANC headphones, and Apple Watch Series 9 with fast nationwide COD.",
    ctaLabel: "Explore Audio",
    targetCategory: "Audio & Earbuds" as ProductCategory,
    primaryProduct: PRODUCTS[4], // Apple Watch S9
    secondaryProduct: PRODUCTS[0], // AirPods Pro 2
    accentProduct: PRODUCTS[6], // Sony WH-1000XM5
  },
];

type HotFilter = "All" | "Best Sellers" | "New Arrivals";

export default function StorefrontClient() {
  const [heroSlide, setHeroSlide] = useState(0);
  const [hotFilter, setHotFilter] = useState<HotFilter>("All");
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const flagshipSeoProduct =
    PRODUCTS.find((p) => p.isFlagshipSeo) ?? PRODUCTS[0];

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);
  const cartSubtotal = cartItems.reduce(
    (sum, item) => sum + item.product.price * item.quantity,
    0
  );

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => {
      setToastMessage((current) => (current === msg ? null : current));
    }, 3000);
  };

  const handleAddToCart = (
    product: Product,
    quantity = 1,
    openDrawer = false
  ) => {
    setCartItems((prev) => {
      const existing = prev.find((item) => item.product.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.product.id === product.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        );
      }
      return [...prev, { product, quantity }];
    });

    if (openDrawer) {
      setIsCartOpen(true);
    } else {
      showToast(`Added ${product.name} to cart`);
    }
  };

  const handleUpdateQuantity = (productId: string, delta: number) => {
    setCartItems((prev) =>
      prev
        .map((item) =>
          item.product.id === productId
            ? { ...item, quantity: item.quantity + delta }
            : item
        )
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (productId: string) => {
    setCartItems((prev) =>
      prev.filter((item) => item.product.id !== productId)
    );
  };

  const handleClearCart = () => {
    setCartItems([]);
  };

  const handleCategoryShowcaseClick = (category: ProductCategory) => {
    setSelectedCategory(category);
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  // Hot Products Asymmetric Bento data
  const hotSpotlight =
    hotFilter === "New Arrivals" ? PRODUCTS[1] : PRODUCTS[4]; // Apple Watch S9 or S24 Ultra
  const hotGridFour =
    hotFilter === "Best Sellers"
      ? [PRODUCTS[0], PRODUCTS[2], PRODUCTS[6], PRODUCTS[7]]
      : hotFilter === "New Arrivals"
        ? [PRODUCTS[3], PRODUCTS[5], PRODUCTS[8], PRODUCTS[9]]
        : [PRODUCTS[0], PRODUCTS[6], PRODUCTS[7], PRODUCTS[8]];

  // Trending Now / Full Catalog filter
  const normalizedQuery = searchQuery.trim().toLowerCase();
  const filteredProducts = PRODUCTS.filter((product) => {
    const matchesCategory =
      selectedCategory === "All" || product.category === selectedCategory;
    const matchesSearch =
      normalizedQuery === "" ||
      product.name.toLowerCase().includes(normalizedQuery) ||
      product.category.toLowerCase().includes(normalizedQuery) ||
      product.shortDescription.toLowerCase().includes(normalizedQuery);
    return matchesCategory && matchesSearch;
  });

  const activeSlide = HERO_SLIDES[heroSlide];

  return (
    <div className="flex min-h-screen flex-col bg-white text-[#111111]">
      <Navbar
        cartCount={cartCount}
        cartSubtotal={cartSubtotal}
        searchQuery={searchQuery}
        selectedCategory={selectedCategory}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSeoDemo={() => setActiveProduct(flagshipSeoProduct)}
        onUtilityNotice={showToast}
      />

      <main className="flex-1">
        {/* 3. Hero Section (Amanto Split White + Diagonal #F3F4F6 + Carousel Arrows) */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-slate-200/80 bg-[#F3F4F6]"
        >
          {/* White left geometric backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[54%] bg-white lg:block"
            style={{
              clipPath: "polygon(0 0, 100% 0, 78% 100%, 0 100%)",
            }}
          />

          {/* Left / Right Minimal Carousel Arrows */}
          <button
            type="button"
            onClick={() =>
              setHeroSlide((s) => (s === 0 ? HERO_SLIDES.length - 1 : s - 1))
            }
            aria-label="Previous hero slide"
            className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-[#111111] shadow-sm transition-colors hover:bg-[#000000] hover:text-white sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setHeroSlide((s) => (s + 1) % HERO_SLIDES.length)
            }
            aria-label="Next hero slide"
            className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-slate-200 bg-white/90 text-[#111111] shadow-sm transition-colors hover:bg-[#000000] hover:text-white sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-10 md:py-16 lg:grid-cols-12 lg:px-12">
            {/* Left Side: Bold Dark Headline, Concise Subtitle, Black Pill CTA */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#65B32E]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#65B32E]">
                {activeSlide.eyebrow}
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#111111] sm:text-5xl sm:leading-[1.08]">
                {activeSlide.title}
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#666666]">
                {activeSlide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleCategoryShowcaseClick(activeSlide.targetCategory)
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#000000] px-7 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-[#65B32E]"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href="#about"
                  className="inline-flex items-center rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#111111] transition-colors hover:border-[#111111]"
                >
                  Business Model
                </a>
              </div>

              {/* Slide Dots */}
              <div className="mt-6 flex items-center gap-2">
                {HERO_SLIDES.map((slide, idx) => (
                  <button
                    key={slide.title}
                    type="button"
                    aria-label={`Go to slide ${idx + 1}`}
                    onClick={() => setHeroSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      heroSlide === idx
                        ? "w-6 bg-[#000000]"
                        : "w-2 bg-slate-300 hover:bg-slate-400"
                    }`}
                  />
                ))}
              </div>
            </div>

            {/* Right Side: Clean Floating Product Showcase Imagery */}
            <div className="relative flex min-h-[300px] items-center justify-center sm:min-h-[360px] lg:col-span-7">
              <div className="relative flex h-[300px] w-full max-w-lg items-center justify-center sm:h-[360px]">
                {/* Top-Right Floating Product */}
                <button
                  type="button"
                  onClick={() => setActiveProduct(activeSlide.accentProduct)}
                  aria-label={`Inspect ${activeSlide.accentProduct.name}`}
                  className="absolute right-8 top-2 h-44 w-28 rotate-[22deg] overflow-hidden rounded-[1.4rem] border-[5px] border-[#111111] bg-[#111111] shadow-2xl transition-transform hover:scale-105 sm:right-16 sm:h-52 sm:w-32"
                >
                  <Image
                    src={activeSlide.accentProduct.image}
                    alt={activeSlide.accentProduct.name}
                    fill
                    sizes="140px"
                    className="object-cover"
                  />
                </button>

                {/* Center Hero Product */}
                <button
                  type="button"
                  onClick={() => setActiveProduct(activeSlide.primaryProduct)}
                  aria-label={`Inspect ${activeSlide.primaryProduct.name}`}
                  className="relative z-10 h-60 w-40 -translate-x-4 translate-y-3 -rotate-[16deg] overflow-hidden rounded-[2rem] border-[7px] border-[#111111] bg-[#111111] shadow-[0_25px_50px_-12px_rgba(17,17,17,0.4)] transition-transform hover:scale-105 sm:h-72 sm:w-48"
                >
                  <Image
                    src={activeSlide.primaryProduct.image}
                    alt={activeSlide.primaryProduct.name}
                    fill
                    priority
                    sizes="200px"
                    className="object-cover"
                  />
                </button>

                {/* Right-Edge Secondary Product */}
                <button
                  type="button"
                  onClick={() => setActiveProduct(activeSlide.secondaryProduct)}
                  aria-label={`Inspect ${activeSlide.secondaryProduct.name}`}
                  className="absolute -right-1 bottom-4 h-48 w-32 rotate-[15deg] overflow-hidden rounded-[1.6rem] border-[6px] border-white bg-white shadow-xl transition-transform hover:scale-105 sm:right-0 sm:h-56 sm:w-36"
                >
                  <Image
                    src={activeSlide.secondaryProduct.image}
                    alt={activeSlide.secondaryProduct.name}
                    fill
                    sizes="150px"
                    className="object-cover"
                  />
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* 4. Quick Category Strip (4-Column Grid Directly Beneath Hero) */}
        <section id="categories" className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {CATEGORY_SHOWCASE.map((item) => (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleCategoryShowcaseClick(item.category)}
                  className="group flex flex-col items-center rounded-2xl border border-slate-200/80 bg-white p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#111111] hover:shadow-md"
                >
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-[#F4F5F7]">
                    <Image
                      src={item.image}
                      alt={item.category}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h2 className="mt-3.5 text-sm font-bold text-[#111111]">
                    {item.category}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#666666]">
                    {item.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Featured Products Asymmetric Bento Grid ("HOT PRODUCTS") */}
        <section id="hot-products" className="bg-white py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Centered Header + Filter Tabs */}
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#65B32E]">
                Featured Electronics
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl">
                Hot Products
              </h2>

              <div className="mt-5 inline-flex flex-wrap justify-center gap-2">
                {(["All", "Best Sellers", "New Arrivals"] as HotFilter[]).map(
                  (tab) => (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => setHotFilter(tab)}
                      className={`rounded-full px-5 py-1.5 text-xs font-bold transition-colors ${
                        hotFilter === tab
                          ? "bg-[#000000] text-white"
                          : "bg-[#F4F5F7] text-[#666666] hover:text-[#111111]"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Asymmetric Grid: Left Tall Spotlight Card (2 rows) + Right 2x2 Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
              {/* Left Tall Spotlight Card */}
              <div className="flex flex-col overflow-hidden rounded-2xl border border-slate-200/80 bg-[#F4F5F7] p-6 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#65B32E] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Featured Pick
                  </span>
                  <div className="flex items-center gap-1 text-amber-500">
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <Star className="h-3.5 w-3.5 fill-amber-400" />
                    <span className="ml-1 text-xs font-bold text-[#111111]">
                      4.9
                    </span>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => setActiveProduct(hotSpotlight)}
                  className="relative my-6 aspect-square w-full overflow-hidden rounded-2xl bg-white"
                >
                  <Image
                    src={hotSpotlight.image}
                    alt={hotSpotlight.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover transition-transform duration-500 hover:scale-105"
                  />
                </button>

                <div className="mt-auto text-center">
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#666666]">
                    {hotSpotlight.category}
                  </p>
                  <h3
                    onClick={() => setActiveProduct(hotSpotlight)}
                    className="mt-1.5 cursor-pointer text-lg font-extrabold text-[#111111] hover:text-[#65B32E]"
                  >
                    {hotSpotlight.name}
                  </h3>
                  <p className="mt-2 text-xl font-extrabold tabular-nums text-[#111111]">
                    {formatPKR(hotSpotlight.price)}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(hotSpotlight)}
                      className="rounded-full border border-slate-300 bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#111111] transition-colors hover:border-[#111111]"
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(hotSpotlight, 1, false)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#000000] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#65B32E]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

              {/* Right 2x2 Product Grid */}
              <div className="grid grid-cols-2 gap-4 lg:col-span-7">
                {hotGridFour.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={(p) => setActiveProduct(p)}
                    onAddToCart={(p) => handleAddToCart(p, 1, false)}
                  />
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* 6. Secondary 2-Column Promo Banners */}
        <section id="deals" className="bg-white py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              {/* Promo Banner 1 */}
              <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#F4F5F7] p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#65B32E] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    PTA Approved
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#111111] sm:text-2xl">
                    Flagship Smartphones
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#666666]">
                    Factory-unlocked iPhone 15 Pro Max, S24 Ultra &amp; Pixel 8
                    Pro with insured delivery.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCategoryShowcaseClick("Smartphones")}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] underline-offset-4 hover:text-[#65B32E] hover:underline"
                  >
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm sm:h-36 sm:w-36">
                  <Image
                    src={PRODUCTS[1].image}
                    alt="PTA Approved Smartphones"
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
              </div>

              {/* Promo Banner 2 */}
              <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl bg-[#EEF6EA] p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#111111] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Fast Charging
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#111111] sm:text-2xl">
                    MagSafe &amp; GaN Power
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#666666]">
                    Genuine Anker 140W power banks, Apple 20W MagSafe bundles
                    &amp; Spigen cases.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCategoryShowcaseClick("Chargers & Accessories")
                    }
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#111111] underline-offset-4 hover:text-[#65B32E] hover:underline"
                  >
                    Explore Collection
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
                <div className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white shadow-sm sm:h-36 sm:w-36">
                  <Image
                    src={PRODUCTS[7].image}
                    alt="MagSafe and GaN Chargers"
                    fill
                    sizes="144px"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* 4-Column "TRENDING NOW" Full Product Grid */}
        <section id="products" className="bg-white py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-5 md:flex-row md:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#65B32E]">
                  Complete Catalog
                </span>
                <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#111111] sm:text-3xl">
                  Trending Now
                </h2>
              </div>

              <div
                role="tablist"
                aria-label="Product categories"
                className="flex flex-wrap gap-1.5"
              >
                {CATEGORIES.map((category) => {
                  const isActive = selectedCategory === category;
                  return (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={isActive}
                      onClick={() => setSelectedCategory(category)}
                      className={`rounded-full px-4 py-1.5 text-xs font-bold transition-colors ${
                        isActive
                          ? "bg-[#000000] text-white"
                          : "bg-[#F4F5F7] text-[#666666] hover:text-[#111111]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {searchQuery.trim() !== "" && (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F4F5F7] px-4 py-2.5 text-xs text-[#666666]">
                <span>
                  Showing <strong className="text-[#111111]">{filteredProducts.length}</strong>{" "}
                  result(s) for &ldquo;{searchQuery}&rdquo;
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="font-bold text-[#111111] hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p className="text-sm font-semibold text-[#111111]">
                  No products matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-3 rounded-full bg-[#000000] px-5 py-2 text-xs font-bold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-2 gap-4 sm:gap-5 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <ProductCard
                    key={product.id}
                    product={product}
                    onViewDetails={(p) => setActiveProduct(p)}
                    onAddToCart={(p) => handleAddToCart(p, 1, false)}
                  />
                ))}
              </div>
            )}

            {/* Flagship SEO Product Spotlight */}
            <div className="mt-14 overflow-hidden rounded-3xl bg-[#111111] text-white shadow-xl">
              <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#65B32E]/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#65B32E]">
                    <Headphones className="h-3.5 w-3.5" />
                    Flagship SEO Product Showcase
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {flagshipSeoProduct.name}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                    {flagshipSeoProduct.fullDescription}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(flagshipSeoProduct)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#65B32E] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                    >
                      <SearchCheck className="h-4 w-4" />
                      Inspect SEO &amp; Specs
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(flagshipSeoProduct, 1, true)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now — {formatPKR(flagshipSeoProduct.price)}
                    </button>
                    <Link
                      href={`/products/${flagshipSeoProduct.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-300 transition-colors hover:text-white"
                    >
                      Open Live SEO Page
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-slate-800 lg:col-span-5">
                  <Image
                    src={flagshipSeoProduct.image}
                    alt={flagshipSeoProduct.name}
                    fill
                    sizes="(max-width: 1024px) 100vw, 40vw"
                    className="object-cover"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us & MGT-513 Business Model Section */}
        <section
          id="about"
          className="border-t border-slate-200 bg-[#F4F5F7] py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                About Craft Vibe Pakistan
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
                Authentic Mobile Tech &amp; B2C E-Commerce Model
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                Developed for MGT-513 (University of Gujrat, Fall 2026) to solve
                the lack of verified PTA-approved smartphones and genuine mobile
                accessories at transparent PKR prices.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F5F7] text-[#111111]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111111]">
                  Our Purpose
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                  Eliminating counterfeit chargers, unverified phones, and
                  hidden markups for Pakistani students, creators, and mobile
                  professionals.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F5F7] text-[#111111]">
                  <Store className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111111]">
                  B2C Direct Model
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                  Direct-to-consumer retail selling verified electronics from
                  Craft Vibe PK to individual buyers with flat PKR 250 shipping
                  below PKR 5,000.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200/80 bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F4F5F7] text-[#111111]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#111111]">
                  Local Payments &amp; COD
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#666666]">
                  Supports Cash on Delivery (COD), JazzCash, Easypaisa, and Bank
                  Transfer with 2–4 working day nationwide courier delivery.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 rounded-2xl border border-slate-200/80 bg-white p-6 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#111111]">
                  <Users className="h-4 w-4 text-[#65B32E]" />
                  Component 1 • Target Customers
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                  Pakistani smartphone buyers, university students (ages
                  18–30), and remote professionals in Gujrat, Lahore,
                  Islamabad, and Karachi seeking PTA-approved devices and
                  genuine fast-charging accessories.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#111111]">
                  Component 2 • Revenue &amp; Fulfillment
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#666666]">
                  Revenue is generated from direct retail product margins.
                  Customers place orders via the online cart and pay via COD,
                  JazzCash/Easypaisa, or Bank Transfer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section id="contact" className="border-t border-slate-200 bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#65B32E]">
                  Contact Us
                </span>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#111111] sm:text-3xl">
                  Craft Vibe Pakistan Support
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#666666]">
                  Questions about PTA status, warranty coverage, or bulk student
                  accessories? Reach out to our team.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F4F5F7] p-3.5">
                    <Mail className="h-4 w-4 text-[#111111]" />
                    <span className="text-sm font-medium text-[#111111]">
                      support@craftvibe.pk
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F4F5F7] p-3.5">
                    <Phone className="h-4 w-4 text-[#111111]" />
                    <span className="text-sm font-medium text-[#111111]">
                      +92 300 1234567
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F4F5F7] p-3.5">
                    <MapPin className="h-4 w-4 text-[#111111]" />
                    <span className="text-sm font-medium text-[#111111]">
                      Gujrat / Lahore, Pakistan
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-[#F4F5F7] p-3.5">
                    <Clock className="h-4 w-4 text-[#111111]" />
                    <span className="text-sm font-medium text-[#111111]">
                      Mon–Sat, 9:00 AM – 6:00 PM
                    </span>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-7">
                <ContactForm />
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Jet-Black Footer */}
      <footer className="bg-[#111111] text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <div>
                <p className="text-sm font-bold text-white">
                  Craft Vibe Pakistan
                </p>
                <p className="text-xs text-slate-400">
                  MGT-513 E-Commerce Project • University of Gujrat (Ms. Hina
                  Durrani)
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-wider text-slate-300">
              <Link href="/#home" className="hover:text-[#65B32E]">
                Home
              </Link>
              <Link href="/#products" className="hover:text-[#65B32E]">
                Shop
              </Link>
              <Link href="/#about" className="hover:text-[#65B32E]">
                About
              </Link>
              <Link
                href={`/products/${flagshipSeoProduct.slug}`}
                className="hover:text-[#65B32E]"
              >
                SEO Page
              </Link>
              <Link href="/#contact" className="hover:text-[#65B32E]">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-slate-800 bg-[#111111]/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#65B32E]" />
          <span className="max-w-[220px] truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="rounded-full bg-[#65B32E] px-3 py-1 text-[11px] font-bold text-white"
          >
            View Cart
          </button>
        </div>
      )}

      {/* Modals & Drawers */}
      <ProductModal
        key={activeProduct?.id ?? "closed"}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={(p, q) => handleAddToCart(p, q, true)}
      />

      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cartItems}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
      />
    </div>
  );
}
