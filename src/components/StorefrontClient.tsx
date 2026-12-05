"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Headphones,
  Layers,
  Mail,
  MapPin,
  Phone,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  Store,
  Target,
  Truck,
  Users,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import ContactForm from "@/components/ContactForm";
import {
  CATEGORIES,
  formatPKR,
  HERO_WORKSPACE_IMAGE,
  Product,
  ProductCategory,
  PRODUCTS,
} from "@/data/products";

export default function StorefrontClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  const flagshipSeoProduct =
    PRODUCTS.find((p) => p.isFlagshipSeo) ?? PRODUCTS[0];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, quantity = 1, openDrawer = false) => {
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
      setToastProduct(product.name);
      setTimeout(() => {
        setToastProduct((current) =>
          current === product.name ? null : current
        );
      }, 3000);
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

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        cartCount={cartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSeoDemo={() => setActiveProduct(flagshipSeoProduct)}
      />

      <main className="flex-1">
        {/* Hero Section */}
        <section
          id="home"
          className="relative -mt-16 overflow-hidden border-b border-slate-200/70 bg-white pt-24"
        >
          {/* Subtle Modern Ambient Background */}
          <div className="bg-dot-grid pointer-events-none absolute inset-0 opacity-45" />
          <div className="pointer-events-none absolute -top-24 right-0 h-[460px] w-[460px] rounded-full bg-indigo-100/70 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-24 left-0 h-[360px] w-[360px] rounded-full bg-sky-100/60 blur-3xl" />

          <div className="relative mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-12 sm:px-6 md:py-20 lg:grid-cols-12 lg:px-8">
            {/* Left Column */}
            <div className="lg:col-span-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-indigo-200/80 bg-white/90 px-3.5 py-1.5 text-xs font-semibold text-indigo-700 shadow-xs backdrop-blur-xs">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-600" />
                </span>
                Academic E-Commerce Demo • Fall 2026
              </span>

              <h1 className="mt-6 text-4xl font-extrabold tracking-[-0.035em] text-slate-900 sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]">
                Smart Lifestyle &amp; Workspace Essentials{" "}
                <span className="bg-gradient-to-r from-indigo-600 via-violet-600 to-sky-600 bg-clip-text text-transparent">
                  Delivered Across Pakistan
                </span>
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Curated audio gear, ergonomic desk tools, and everyday carry
                built for Pakistani university students, creators, and remote
                professionals—with transparent PKR pricing and Cash on Delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3.5 text-sm font-semibold text-white shadow-lg shadow-slate-900/15 transition-all hover:-translate-y-0.5 hover:bg-indigo-600"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white/90 px-6 py-3.5 text-sm font-semibold text-slate-700 shadow-2xs backdrop-blur-xs transition-all hover:border-slate-300 hover:bg-slate-50"
                >
                  Our Business Model
                </a>
              </div>

              {/* Clean Stats Strip */}
              <div className="mt-10 grid grid-cols-3 gap-4 border-t border-slate-200/80 pt-6">
                <div>
                  <p className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    6 Curated
                  </p>
                  <p className="text-xs text-slate-500">
                    Vetted Tech Essentials
                  </p>
                </div>
                <div>
                  <p className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    PKR 5,000+
                  </p>
                  <p className="text-xs text-slate-500">
                    Free Nationwide Shipping
                  </p>
                </div>
                <div>
                  <p className="text-lg font-extrabold tracking-tight text-slate-900 sm:text-xl">
                    2–4 Days
                  </p>
                  <p className="text-xs text-slate-500">
                    COD &amp; Digital Pay
                  </p>
                </div>
              </div>
            </div>

            {/* Right Column: Modern Showcase Card */}
            <div className="relative lg:col-span-6">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-[2rem] border border-slate-200/90 bg-slate-100 p-2 shadow-2xl shadow-indigo-950/10">
                <div className="relative h-full w-full overflow-hidden rounded-[1.5rem]">
                  <Image
                    src={HERO_WORKSPACE_IMAGE}
                    alt="Curated minimalist workspace setup by CraftVibe Pakistan"
                    fill
                    priority
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    className="object-cover"
                  />
                  <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/45 via-transparent to-transparent" />
                </div>

                {/* Top Floating Status Pill */}
                <div className="absolute right-6 top-6 hidden items-center gap-2 rounded-full border border-white/25 bg-slate-950/75 px-3.5 py-1.5 text-xs font-semibold text-white backdrop-blur-md sm:inline-flex">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" />
                  B2C Direct Storefront • PK
                </div>
              </div>

              {/* Floating Glassmorphic Verified Badge */}
              <div className="mt-4 flex items-center gap-3.5 rounded-2xl border border-white/80 bg-white/90 p-4 shadow-xl shadow-slate-900/5 backdrop-blur-xl sm:absolute sm:-bottom-6 sm:left-8 sm:right-8 sm:mt-0">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 text-white shadow-sm">
                  <Truck className="h-5 w-5" />
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-xs font-bold text-slate-900 sm:text-sm">
                    Free Nationwide Delivery Above PKR 5,000
                  </p>
                  <p className="truncate text-xs text-slate-500">
                    Cash on Delivery (COD) • JazzCash • Easypaisa • Bank Transfer
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Capability Strip */}
          <div className="relative border-t border-slate-100 bg-slate-50/70">
            <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-4 text-xs font-semibold text-slate-600 sm:px-6 lg:px-8">
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                Cash on Delivery Across Pakistan
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                JazzCash, Easypaisa &amp; Bank Transfer
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                Curated for Students &amp; Remote Teams
              </span>
              <span className="inline-flex items-center gap-2">
                <CheckCircle2 className="h-4 w-4 text-indigo-600" />
                SEO-Ready Next.js App Router
              </span>
            </div>
          </div>
        </section>

        {/* About Us & Business Overview (Bento Grid) */}
        <section
          id="about"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="flex flex-col justify-between gap-4 md:flex-row md:items-end">
            <div className="max-w-2xl">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                About CraftVibe Pakistan
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-slate-900 sm:text-4xl">
                Built for Modern Pakistani Workspaces
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-slate-600">
              Bridging the gap between overpriced flagship imports and
              unreliable clones with vetted, fairly priced essentials.
            </p>
          </div>

          {/* Bento Row 1: 3 Feature Cards */}
          <div className="mt-10 grid grid-cols-1 gap-5 md:grid-cols-3">
            <div className="group rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Target className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">
                  01
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Our Purpose
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Solving the lack of durable, fairly priced workspace and audio
                essentials for Pakistani university students, freelancers, and
                remote software teams.
              </p>
            </div>

            <div className="group rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <Store className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">
                  02
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                B2C Operating Approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Direct-to-consumer digital storefront with centralized quality
                checks in Lahore &amp; Gujrat, lean inventory, and nationwide
                courier fulfillment.
              </p>
            </div>

            <div className="group rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs transition-all hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-indigo-50 text-indigo-600 transition-colors group-hover:bg-indigo-600 group-hover:text-white">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <span className="font-mono text-xs font-bold text-slate-300">
                  03
                </span>
              </div>
              <h3 className="mt-5 text-lg font-bold text-slate-900">
                Trust &amp; Local Payments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Designed around Pakistani buyer preferences—supporting Cash on
                Delivery (COD), JazzCash, Easypaisa, and direct bank transfers
                with clear PKR pricing.
              </p>
            </div>
          </div>

          {/* Bento Row 2: High-Contrast Asymmetric MGT-513 Breakdown */}
          <div className="mt-5 grid grid-cols-1 gap-5 lg:grid-cols-12">
            <div className="rounded-3xl border border-slate-200/90 bg-white p-7 shadow-xs lg:col-span-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
                <Users className="h-4 w-4" />
                Component 1 • Market &amp; Customers
              </div>
              <h3 className="mt-2 text-xl font-bold text-slate-900">
                Who We Serve Across Pakistan
              </h3>
              <dl className="mt-5 space-y-3.5 text-sm">
                <div className="rounded-2xl bg-slate-50 p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Target Audience
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    University students (ages 18–25), remote freelancers, and
                    early-career tech professionals.
                  </dd>
                </div>
                <div className="rounded-2xl bg-slate-50 p-4">
                  <dt className="text-xs font-bold uppercase tracking-wide text-slate-500">
                    Reach &amp; Preferences
                  </dt>
                  <dd className="mt-1 text-slate-700">
                    Gujrat, Lahore, Islamabad, Karachi &amp; tier-2 cities
                    seeking verified specs and low-risk COD.
                  </dd>
                </div>
              </dl>
            </div>

            <div className="relative overflow-hidden rounded-3xl bg-slate-950 p-7 text-white shadow-2xl lg:col-span-7">
              <div className="pointer-events-none absolute -right-16 -top-16 h-64 w-64 rounded-full bg-indigo-500/25 blur-3xl" />
              <div className="relative">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-300 ring-1 ring-inset ring-indigo-400/30">
                  Component 2 • Selected E-Commerce Model
                </span>
                <h3 className="mt-3 text-xl font-bold tracking-tight sm:text-2xl">
                  Business-to-Consumer (B2C) Direct Retail
                </h3>
                <p className="mt-2 max-w-xl text-sm leading-relaxed text-slate-300">
                  CraftVibe Pakistan (Seller) sells curated workspace &amp;
                  audio products directly to end consumers (Buyers), removing
                  middleman markups while maintaining consistent quality.
                </p>

                <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-3">
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-indigo-300">
                      Revenue Model
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      Direct retail product margin + PKR 250 shipping below PKR
                      5,000.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-300">
                      Payments
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      COD, JazzCash, Easypaisa &amp; Bank Transfer.
                    </p>
                  </div>
                  <div className="rounded-2xl border border-white/10 bg-white/5 p-4 backdrop-blur-xs">
                    <p className="text-[11px] font-bold uppercase tracking-wider text-sky-300">
                      Delivery
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-slate-200">
                      2–4 working days nationwide via courier partners.
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Categorized Product Catalog */}
        <section
          id="products"
          className="border-y border-slate-200/80 bg-white py-20"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            {/* Dark Flagship SEO Spotlight Banner */}
            <div className="mb-14 overflow-hidden rounded-[2rem] bg-slate-950 text-white shadow-2xl">
              <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-300 ring-1 ring-inset ring-indigo-400/30">
                    <Headphones className="h-3.5 w-3.5" />
                    Flagship SEO Product Spotlight
                  </span>
                  <h2 className="mt-4 text-2xl font-extrabold tracking-tight sm:text-3xl">
                    {flagshipSeoProduct.name}
                  </h2>
                  <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-300">
                    {flagshipSeoProduct.fullDescription}
                  </p>
                  <div className="mt-6 flex flex-wrap items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setActiveProduct(flagshipSeoProduct)}
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-3 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-500"
                    >
                      <SearchCheck className="h-4 w-4" />
                      Inspect SEO &amp; Specs
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(flagshipSeoProduct, 1, true)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-3 text-xs font-semibold text-white backdrop-blur-xs transition-all hover:bg-white/20"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now — {formatPKR(flagshipSeoProduct.price)}
                    </button>
                  </div>
                </div>

                <div className="relative aspect-[16/10] overflow-hidden rounded-2xl border border-white/10 bg-slate-900 lg:col-span-5">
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

            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                  <Layers className="h-3.5 w-3.5" />
                  Curated Catalog
                </span>
                <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-slate-900 sm:text-4xl">
                  Workspace &amp; Lifestyle Essentials
                </h2>
              </div>

              {/* Modern Segmented Category Filter */}
              <div
                role="tablist"
                aria-label="Product categories"
                className="inline-flex flex-wrap gap-1 rounded-2xl border border-slate-200/80 bg-slate-100/80 p-1.5 sm:rounded-full"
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
                      className={`rounded-full px-4 py-2 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-white text-slate-900 shadow-sm"
                          : "text-slate-600 hover:text-slate-900"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Product Grid */}
            <div className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onViewDetails={(p) => setActiveProduct(p)}
                  onAddToCart={(p) => handleAddToCart(p, 1, false)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section
          id="contact"
          className="mx-auto max-w-7xl px-4 py-20 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center rounded-full bg-indigo-50 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-700">
                Contact Us
              </span>
              <h2 className="mt-3 text-3xl font-extrabold tracking-[-0.025em] text-slate-900">
                Get in Touch with CraftVibe PK
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have questions about product specifications, nationwide COD
                timelines, or student bundle inquiries? Reach out to our team
                directly.
              </p>

              <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-1">
                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Email
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      support@craftvibe.pk
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      +92 300 1234567
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Location
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      Gujrat / Lahore, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-center gap-3.5 rounded-2xl border border-slate-200/80 bg-white p-4 shadow-2xs">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                      Support Hours
                    </p>
                    <p className="text-sm font-semibold text-slate-900">
                      Mon–Sat, 9:00 AM – 6:00 PM
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Interactive Form */}
            <div className="lg:col-span-7">
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      {/* Modern Minimal Footer */}
      <footer className="border-t border-slate-200/80 bg-white">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-sm">
                <Sparkles className="h-4 w-4" />
              </span>
              <div>
                <p className="text-sm font-bold text-slate-900">
                  CraftVibe Pakistan
                </p>
                <p className="text-xs text-slate-500">
                  MGT-513 E-Commerce Project • University of Gujrat (Ms. Hina
                  Durrani)
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-xs font-semibold text-slate-600">
              <Link href="/#home" className="hover:text-indigo-600">
                Home
              </Link>
              <Link href="/#about" className="hover:text-indigo-600">
                About Us
              </Link>
              <Link href="/#products" className="hover:text-indigo-600">
                Products
              </Link>
              <Link
                href={`/products/${flagshipSeoProduct.slug}`}
                className="hover:text-indigo-600"
              >
                SEO Product Page
              </Link>
              <Link href="/#contact" className="hover:text-indigo-600">
                Contact
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Cart Toast */}
      {toastProduct && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
          <span className="max-w-[200px] truncate">
            Added <strong>{toastProduct}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastProduct(null);
              setIsCartOpen(true);
            }}
            className="rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white transition-colors hover:bg-indigo-500"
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
