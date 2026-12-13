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
    primaryProduct: PRODUCTS[2],
    secondaryProduct: PRODUCTS[1],
    accentProduct: PRODUCTS[3],
  },
  {
    eyebrow: "Audio & Wearables • 2026",
    title: "AirPods Pro & AMOLED Smartwatches",
    subtitle:
      "Original Apple AirPods Pro (2nd Gen), Sony WH-1000XM5 ANC headphones, and Apple Watch Series 9 with fast nationwide COD.",
    ctaLabel: "Explore Audio",
    targetCategory: "Audio & Earbuds" as ProductCategory,
    primaryProduct: PRODUCTS[4],
    secondaryProduct: PRODUCTS[0],
    accentProduct: PRODUCTS[6],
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

  const hotSpotlight =
    hotFilter === "New Arrivals" ? PRODUCTS[1] : PRODUCTS[4];
  const hotGridFour =
    hotFilter === "Best Sellers"
      ? [PRODUCTS[0], PRODUCTS[2], PRODUCTS[6], PRODUCTS[7]]
      : hotFilter === "New Arrivals"
        ? [PRODUCTS[3], PRODUCTS[5], PRODUCTS[8], PRODUCTS[9]]
        : [PRODUCTS[0], PRODUCTS[6], PRODUCTS[7], PRODUCTS[8]];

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
    <div className="flex min-h-screen flex-col bg-[#FAF8F5] text-[#2C2420]">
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
        {/* 3. Hero Section (Warm Alabaster Left + Soft Sandstone Diagonal Right) */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-[#E8E0D5] bg-[#F2ECE4]"
        >
          {/* Warm Alabaster left geometric backdrop */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-y-0 left-0 hidden w-[54%] bg-[#FAF8F5] lg:block"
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
            className="absolute left-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFD6CA] bg-white/95 text-[#2C2420] shadow-sm transition-colors hover:bg-[#2C2420] hover:text-white sm:flex"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={() =>
              setHeroSlide((s) => (s + 1) % HERO_SLIDES.length)
            }
            aria-label="Next hero slide"
            className="absolute right-3 top-1/2 z-20 hidden h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-[#DFD6CA] bg-white/95 text-[#2C2420] shadow-sm transition-colors hover:bg-[#2C2420] hover:text-white sm:flex"
          >
            <ChevronRight className="h-4 w-4" />
          </button>

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-10 md:py-16 lg:grid-cols-12 lg:px-12">
            {/* Left Side */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F5D50]/10 px-3 py-1 text-[11px] font-bold uppercase tracking-widest text-[#2F5D50]">
                {activeSlide.eyebrow}
              </span>

              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#2C2420] sm:text-5xl sm:leading-[1.08]">
                {activeSlide.title}
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#6B5E57]">
                {activeSlide.subtitle}
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() =>
                    handleCategoryShowcaseClick(activeSlide.targetCategory)
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#2C2420] px-7 py-3 text-xs font-bold uppercase tracking-widest text-white shadow-sm transition-colors hover:bg-[#C05621]"
                >
                  {activeSlide.ctaLabel}
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
                <a
                  href="#about"
                  className="inline-flex items-center rounded-full border border-[#D4C8B8] bg-white px-5 py-3 text-xs font-bold uppercase tracking-widest text-[#2C2420] transition-colors hover:border-[#C05621] hover:text-[#C05621]"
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
                        ? "w-6 bg-[#C05621]"
                        : "w-2 bg-[#D4C8B8] hover:bg-[#A69787]"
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
                  className="absolute right-8 top-2 h-44 w-28 rotate-[22deg] overflow-hidden rounded-[1.4rem] border-[5px] border-[#2C2420] bg-[#2C2420] shadow-2xl transition-transform hover:scale-105 sm:right-16 sm:h-52 sm:w-32"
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
                  className="relative z-10 h-60 w-40 -translate-x-4 translate-y-3 -rotate-[16deg] overflow-hidden rounded-[2rem] border-[7px] border-[#2C2420] bg-[#2C2420] shadow-[0_25px_50px_-12px_rgba(44,36,32,0.4)] transition-transform hover:scale-105 sm:h-72 sm:w-48"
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
                  className="absolute -right-1 bottom-4 h-48 w-32 rotate-[15deg] overflow-hidden rounded-[1.6rem] border-[6px] border-[#FAF8F5] bg-[#FAF8F5] shadow-xl transition-transform hover:scale-105 sm:right-0 sm:h-56 sm:w-36"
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

        {/* 4. Quick Category Strip */}
        <section id="categories" className="bg-[#FAF8F5] py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {CATEGORY_SHOWCASE.map((item) => (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleCategoryShowcaseClick(item.category)}
                  className="group flex flex-col items-center rounded-2xl border border-[#E8E0D5] bg-white p-5 text-center shadow-xs transition-all duration-200 hover:-translate-y-1 hover:border-[#C05621] hover:shadow-md"
                >
                  <div className="relative h-20 w-20 overflow-hidden rounded-2xl bg-[#F2ECE4]">
                    <Image
                      src={item.image}
                      alt={item.category}
                      fill
                      sizes="80px"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <h2 className="mt-3.5 text-sm font-bold text-[#2C2420] group-hover:text-[#C05621]">
                    {item.category}
                  </h2>
                  <p className="mt-0.5 text-[11px] text-[#6B5E57]">
                    {item.subtitle}
                  </p>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* 5. Featured Products Asymmetric Bento Grid ("HOT PRODUCTS") */}
        <section id="hot-products" className="bg-[#FAF8F5] py-12">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="text-center">
              <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C05621]">
                Featured Electronics
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold uppercase tracking-tight text-[#2C2420] sm:text-3xl">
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
                          ? "bg-[#2C2420] text-white"
                          : "bg-[#F2ECE4] text-[#6B5E57] hover:text-[#2C2420]"
                      }`}
                    >
                      {tab}
                    </button>
                  )
                )}
              </div>
            </div>

            {/* Asymmetric Grid: Left Tall Spotlight Card + Right 2x2 Grid */}
            <div className="mt-8 grid grid-cols-1 gap-5 lg:grid-cols-12">
              <div className="flex flex-col overflow-hidden rounded-2xl border border-[#E8E0D5] bg-[#F2ECE4] p-6 lg:col-span-5">
                <div className="flex items-center justify-between">
                  <span className="rounded-full bg-[#2F5D50] px-3 py-1 text-[10px] font-bold uppercase tracking-wider text-white">
                    Featured Pick
                  </span>
                  <div className="flex items-center gap-1 text-[#C05621]">
                    <Star className="h-3.5 w-3.5 fill-[#C05621]" />
                    <Star className="h-3.5 w-3.5 fill-[#C05621]" />
                    <Star className="h-3.5 w-3.5 fill-[#C05621]" />
                    <Star className="h-3.5 w-3.5 fill-[#C05621]" />
                    <Star className="h-3.5 w-3.5 fill-[#C05621]" />
                    <span className="ml-1 text-xs font-bold text-[#2C2420]">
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
                  <p className="text-[11px] font-bold uppercase tracking-widest text-[#C05621]">
                    {hotSpotlight.category}
                  </p>
                  <h3
                    onClick={() => setActiveProduct(hotSpotlight)}
                    className="mt-1.5 cursor-pointer text-lg font-extrabold text-[#2C2420] hover:text-[#C05621]"
                  >
                    {hotSpotlight.name}
                  </h3>
                  <p className="mt-2 text-xl font-extrabold tabular-nums text-[#2C2420]">
                    {formatPKR(hotSpotlight.price)}
                  </p>
                  <div className="mt-4 flex items-center justify-center gap-2.5">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(hotSpotlight)}
                      className="rounded-full border border-[#D4C8B8] bg-white px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-[#2C2420] transition-colors hover:border-[#2C2420]"
                    >
                      Quick View
                    </button>
                    <button
                      type="button"
                      onClick={() => handleAddToCart(hotSpotlight, 1, false)}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#2C2420] px-6 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-[#C05621]"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Quick Add
                    </button>
                  </div>
                </div>
              </div>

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
        <section id="deals" className="bg-[#FAF8F5] py-10">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#E8E0D5] bg-[#F2ECE4] p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#2F5D50] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    PTA Approved
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#2C2420] sm:text-2xl">
                    Flagship Smartphones
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#6B5E57]">
                    Factory-unlocked iPhone 15 Pro Max, S24 Ultra &amp; Pixel 8
                    Pro with insured delivery.
                  </p>
                  <button
                    type="button"
                    onClick={() => handleCategoryShowcaseClick("Smartphones")}
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#C05621] underline-offset-4 hover:underline"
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

              <div className="flex items-center justify-between gap-4 overflow-hidden rounded-2xl border border-[#D7E2DC] bg-[#E8EFEA] p-6 sm:p-8">
                <div>
                  <span className="inline-block rounded-full bg-[#2C2420] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white">
                    Fast Charging
                  </span>
                  <h3 className="mt-3 text-xl font-extrabold text-[#2C2420] sm:text-2xl">
                    MagSafe &amp; GaN Power
                  </h3>
                  <p className="mt-1.5 max-w-xs text-xs leading-relaxed text-[#52605A]">
                    Genuine Anker 140W power banks, Apple 20W MagSafe bundles
                    &amp; Spigen cases.
                  </p>
                  <button
                    type="button"
                    onClick={() =>
                      handleCategoryShowcaseClick("Chargers & Accessories")
                    }
                    className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#2F5D50] underline-offset-4 hover:underline"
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
        <section id="products" className="bg-[#FAF8F5] py-14">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-[#E8E0D5] pb-5 md:flex-row md:items-end">
              <div>
                <span className="text-[11px] font-bold uppercase tracking-[0.2em] text-[#C05621]">
                  Complete Catalog
                </span>
                <h2 className="mt-1 text-2xl font-extrabold uppercase tracking-tight text-[#2C2420] sm:text-3xl">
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
                          ? "bg-[#2C2420] text-white"
                          : "bg-[#F2ECE4] text-[#6B5E57] hover:text-[#2C2420]"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {searchQuery.trim() !== "" && (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-[#F2ECE4] px-4 py-2.5 text-xs text-[#6B5E57]">
                <span>
                  Showing{" "}
                  <strong className="text-[#2C2420]">
                    {filteredProducts.length}
                  </strong>{" "}
                  result(s) for &ldquo;{searchQuery}&rdquo;
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="font-bold text-[#C05621] hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-dashed border-[#D4C8B8] p-12 text-center">
                <p className="text-sm font-semibold text-[#2C2420]">
                  No products matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-3 rounded-full bg-[#2C2420] px-5 py-2 text-xs font-bold text-white hover:bg-[#C05621]"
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
            <div className="mt-14 overflow-hidden rounded-3xl bg-[#2C2420] text-[#FAF8F5] shadow-xl">
              <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-[#2F5D50] px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">
                    <Headphones className="h-3.5 w-3.5" />
                    Flagship SEO Product Showcase
                  </span>
                  <h3 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {flagshipSeoProduct.name}
                  </h3>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-[#DFD6CA]">
                    {flagshipSeoProduct.fullDescription}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(flagshipSeoProduct)}
                      className="inline-flex items-center gap-2 rounded-full bg-[#C05621] px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-opacity hover:opacity-90"
                    >
                      <SearchCheck className="h-4 w-4" />
                      Inspect SEO &amp; Specs
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(flagshipSeoProduct, 1, true)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-bold uppercase tracking-wider text-white transition-colors hover:bg-white/20"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now — {formatPKR(flagshipSeoProduct.price)}
                    </button>
                    <Link
                      href={`/products/${flagshipSeoProduct.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#E89C76] transition-colors hover:text-white"
                    >
                      Open Live SEO Page
                      <ExternalLink className="h-3.5 w-3.5" />
                    </Link>
                  </div>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-[#3A2F2A] lg:col-span-5">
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
          className="border-t border-[#E8E0D5] bg-[#F2ECE4] py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-widest text-[#C05621]">
                About Craft Vibe Pakistan
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#2C2420] sm:text-3xl">
                Authentic Mobile Tech &amp; B2C E-Commerce Model
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6B5E57]">
                Developed for MGT-513 (University of Gujrat, Fall 2026) to solve
                the lack of verified PTA-approved smartphones and genuine mobile
                accessories at transparent PKR prices.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2ECE4] text-[#C05621]">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#2C2420]">
                  Our Purpose
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5E57]">
                  Eliminating counterfeit chargers, unverified phones, and
                  hidden markups for Pakistani students, creators, and mobile
                  professionals.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2ECE4] text-[#C05621]">
                  <Store className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#2C2420]">
                  B2C Direct Model
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5E57]">
                  Direct-to-consumer retail selling verified electronics from
                  Craft Vibe PK to individual buyers with flat PKR 250 shipping
                  below PKR 5,000.
                </p>
              </div>

              <div className="rounded-2xl border border-[#E8E0D5] bg-white p-6">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F2ECE4] text-[#2F5D50]">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-[#2C2420]">
                  Local Payments &amp; COD
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#6B5E57]">
                  Supports Cash on Delivery (COD), JazzCash, Easypaisa, and Bank
                  Transfer with 2–4 working day nationwide courier delivery.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 rounded-2xl border border-[#E8E0D5] bg-white p-6 lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#2C2420]">
                  <Users className="h-4 w-4 text-[#2F5D50]" />
                  Component 1 • Target Customers
                </div>
                <p className="mt-2 text-sm leading-relaxed text-[#6B5E57]">
                  Pakistani smartphone buyers, university students (ages
                  18–30), and remote professionals in Gujrat, Lahore,
                  Islamabad, and Karachi seeking PTA-approved devices and
                  genuine fast-charging accessories.
                </p>
              </div>
              <div className="border-t border-[#E8E0D5] pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <span className="text-xs font-bold uppercase tracking-wider text-[#2C2420]">
                  Component 2 • Revenue &amp; Fulfillment
                </span>
                <p className="mt-2 text-sm leading-relaxed text-[#6B5E57]">
                  Revenue is generated from direct retail product margins.
                  Customers place orders via the online cart and pay via COD,
                  JazzCash/Easypaisa, or Bank Transfer.
                </p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section
          id="contact"
          className="border-t border-[#E8E0D5] bg-[#FAF8F5] py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
              <div className="lg:col-span-5">
                <span className="text-xs font-bold uppercase tracking-widest text-[#C05621]">
                  Contact Us
                </span>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-[#2C2420] sm:text-3xl">
                  Craft Vibe Pakistan Support
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-[#6B5E57]">
                  Questions about PTA status, warranty coverage, or bulk student
                  accessories? Reach out to our team.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-[#E8E0D5] bg-[#F2ECE4] p-3.5">
                    <Mail className="h-4 w-4 text-[#C05621]" />
                    <span className="text-sm font-medium text-[#2C2420]">
                      support@craftvibe.pk
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E8E0D5] bg-[#F2ECE4] p-3.5">
                    <Phone className="h-4 w-4 text-[#C05621]" />
                    <span className="text-sm font-medium text-[#2C2420]">
                      +92 300 1234567
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E8E0D5] bg-[#F2ECE4] p-3.5">
                    <MapPin className="h-4 w-4 text-[#C05621]" />
                    <span className="text-sm font-medium text-[#2C2420]">
                      Gujrat / Lahore, Pakistan
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-[#E8E0D5] bg-[#F2ECE4] p-3.5">
                    <Clock className="h-4 w-4 text-[#C05621]" />
                    <span className="text-sm font-medium text-[#2C2420]">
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

      {/* Deep Espresso Footer */}
      <footer className="bg-[#2C2420] text-[#E8E0D5]">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <div>
                <p className="text-sm font-bold text-white">
                  Craft Vibe Pakistan
                </p>
                <p className="text-xs text-[#C7BBB0]">
                  MGT-513 E-Commerce Project • University of Gujrat (Ms. Hina
                  Durrani)
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-xs font-semibold uppercase tracking-wider text-[#E8E0D5]">
              <Link href="/#home" className="hover:text-[#E89C76]">
                Home
              </Link>
              <Link href="/#products" className="hover:text-[#E89C76]">
                Shop
              </Link>
              <Link href="/#about" className="hover:text-[#E89C76]">
                About
              </Link>
              <Link
                href={`/products/${flagshipSeoProduct.slug}`}
                className="hover:text-[#E89C76]"
              >
                SEO Page
              </Link>
              <Link href="/#contact" className="hover:text-[#E89C76]">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Toast */}
      {toastMessage && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-[#3E332D] bg-[#2C2420]/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-[#2F5D50]" />
          <span className="max-w-[220px] truncate">{toastMessage}</span>
          <button
            type="button"
            onClick={() => {
              setToastMessage(null);
              setIsCartOpen(true);
            }}
            className="rounded-full bg-[#C05621] px-3 py-1 text-[11px] font-bold text-white"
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
