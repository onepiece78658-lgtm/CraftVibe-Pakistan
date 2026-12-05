"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Clock,
  Layers,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  Sparkles,
  Store,
  Target,
  Truck,
} from "lucide-react";
import Navbar from "@/components/Navbar";
import ProductCard from "@/components/ProductCard";
import ProductModal from "@/components/ProductModal";
import CartDrawer, { CartItem } from "@/components/CartDrawer";
import ContactForm from "@/components/ContactForm";
import {
  CATEGORIES,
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

  const flagshipSeoProduct =
    PRODUCTS.find((p) => p.isFlagshipSeo) ?? PRODUCTS[0];

  const filteredProducts =
    selectedCategory === "All"
      ? PRODUCTS
      : PRODUCTS.filter((p) => p.category === selectedCategory);

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

  const handleAddToCart = (product: Product, quantity = 1) => {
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
    setIsCartOpen(true);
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
          className="relative overflow-hidden border-b border-slate-200/80 bg-white"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-12 px-4 py-14 sm:px-6 md:py-20 lg:grid-cols-2 lg:px-8">
            {/* Left Column */}
            <div>
              <span className="inline-flex items-center gap-1.5 rounded-full border border-indigo-200 bg-indigo-50 px-3.5 py-1 text-xs font-semibold text-indigo-700">
                <Sparkles className="h-3.5 w-3.5" />
                Academic E-Commerce Demo • Fall 2026
              </span>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.12]">
                Smart Lifestyle &amp; Workspace Essentials Delivered Across
                Pakistan
              </h1>

              <p className="mt-5 max-w-xl text-base leading-relaxed text-slate-600 sm:text-lg">
                Curated audio gear, ergonomic desk tools, and commuter carry
                built for Pakistani university students, creators, and remote
                professionals—backed by transparent PKR pricing and Cash on
                Delivery.
              </p>

              <div className="mt-8 flex flex-wrap items-center gap-3.5">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
                >
                  Explore Products
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-xl border border-slate-200 bg-white px-6 py-3.5 text-sm font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
                >
                  Our Business Model
                </a>
              </div>
            </div>

            {/* Right Column: Showcase Card */}
            <div className="relative">
              <div className="relative aspect-[4/3] w-full overflow-hidden rounded-3xl border border-slate-200 bg-slate-100 shadow-xl">
                <Image
                  src={HERO_WORKSPACE_IMAGE}
                  alt="Curated minimalist workspace setup by CraftVibe Pakistan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>

              {/* Floating Verified Badge */}
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-lg backdrop-blur-xs sm:absolute sm:-bottom-5 sm:left-6 sm:right-6 sm:mt-0">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                  <Truck className="h-5 w-5" />
                </div>
                <div>
                  <p className="text-xs font-bold text-slate-900 sm:text-sm">
                    Free Nationwide Delivery Above PKR 5,000
                  </p>
                  <p className="text-xs text-slate-500">
                    COD &amp; Digital Payments (JazzCash / Easypaisa / Bank)
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* About Us & Business Overview Section */}
        <section id="about" className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="max-w-2xl">
            <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
              About CraftVibe Pakistan
            </span>
            <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
              Reliable Tech &amp; Desk Gear Without Marketplace Guesswork
            </h2>
            <p className="mt-3 text-base leading-relaxed text-slate-600">
              CraftVibe Pakistan bridges the gap between overpriced flagship
              imports and unreliable local clones by offering vetted, fairly
              priced productivity essentials.
            </p>
          </div>

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Target className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Our Purpose
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Solving the lack of durable, fairly priced workspace and audio
                essentials for Pakistani university students, freelancers, and
                remote software teams.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <Store className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                B2C Operating Approach
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Direct-to-consumer digital storefront with centralized quality
                checks in Lahore &amp; Gujrat, lean inventory, and nationwide
                courier fulfillment.
              </p>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                <ShieldCheck className="h-5 w-5" />
              </div>
              <h3 className="mt-4 text-lg font-semibold text-slate-900">
                Trust &amp; Local Payments
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-600">
                Designed around Pakistani buyer preferences—supporting Cash on
                Delivery (COD), JazzCash, Easypaisa, and direct bank transfers
                with clear PKR pricing.
              </p>
            </div>
          </div>

          {/* MGT-513 Business Opportunity & B2C Model Breakdown */}
          <div className="mt-8 grid grid-cols-1 gap-6 rounded-2xl border border-indigo-100 bg-white p-6 shadow-xs sm:p-8 lg:grid-cols-2">
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Component 1 • Market &amp; Target Customers
              </span>
              <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                Who We Serve Across Pakistan
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <strong className="text-slate-900">Target Audience:</strong>{" "}
                  University students (ages 18–25), remote freelancers, and
                  early-career tech professionals.
                </li>
                <li>
                  <strong className="text-slate-900">Key Locations:</strong>{" "}
                  Gujrat, Lahore, Islamabad, Rawalpindi, Karachi, and major
                  tier-2 cities via nationwide courier.
                </li>
                <li>
                  <strong className="text-slate-900">Buying Preferences:</strong>{" "}
                  Transparent PKR pricing, verified product specs, and low-risk
                  Cash on Delivery.
                </li>
              </ul>
            </div>

            <div className="border-t border-slate-100 pt-6 lg:border-l lg:border-t-0 lg:pl-8 lg:pt-0">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Component 2 • Business &amp; Revenue Model
              </span>
              <h3 className="mt-1.5 text-lg font-bold text-slate-900">
                Business-to-Consumer (B2C) Model
              </h3>
              <ul className="mt-3 space-y-2 text-sm text-slate-600">
                <li>
                  <strong className="text-slate-900">Parties Involved:</strong>{" "}
                  CraftVibe Pakistan (Direct Retail Seller) &rarr; Individual
                  Online Consumers (Buyers).
                </li>
                <li>
                  <strong className="text-slate-900">Revenue Model:</strong>{" "}
                  Direct retail product margin on curated workspace &amp; audio
                  gear plus flat PKR 250 delivery on orders under PKR 5,000.
                </li>
                <li>
                  <strong className="text-slate-900">Fulfillment Flow:</strong>{" "}
                  Cart Checkout &rarr; COD / JazzCash / Easypaisa / Bank
                  Transfer &rarr; 2–4 Day Courier Delivery.
                </li>
              </ul>
            </div>
          </div>
        </section>

        {/* Categorized Product Catalog */}
        <section
          id="products"
          className="border-y border-slate-200/80 bg-white py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
              <div>
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-600">
                  <Layers className="h-3.5 w-3.5" />
                  Curated Catalog
                </span>
                <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                  Workspace &amp; Lifestyle Essentials
                </h2>
              </div>

              {/* Category Filter Pills */}
              <div
                role="tablist"
                aria-label="Product categories"
                className="flex flex-wrap gap-2"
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
                          ? "bg-indigo-600 text-white shadow-xs"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:border-slate-300 hover:bg-slate-100"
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
                  onAddToCart={(p) => handleAddToCart(p, 1)}
                />
              ))}
            </div>
          </div>
        </section>

        {/* Contact Us Section */}
        <section
          id="contact"
          className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Left Column: Contact Details */}
            <div className="lg:col-span-5">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                Contact Us
              </span>
              <h2 className="mt-2 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
                Get in Touch with CraftVibe PK
              </h2>
              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Have questions about product specifications, nationwide COD
                timelines, or student bundle inquiries? Reach out to our team
                directly.
              </p>

              <div className="mt-8 space-y-5">
                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-xs">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Email
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      support@craftvibe.pk
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-xs">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Phone / WhatsApp
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      +92 300 1234567
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-xs">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Location
                    </p>
                    <p className="text-sm font-medium text-slate-900">
                      Gujrat / Lahore, Pakistan
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3.5">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-slate-200 bg-white text-indigo-600 shadow-xs">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-slate-500">
                      Support Hours
                    </p>
                    <p className="text-sm font-medium text-slate-900">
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

      {/* Footer */}
      <footer className="border-t border-slate-200 bg-white">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-4 py-8 text-sm text-slate-500 sm:flex-row sm:px-6 lg:px-8">
          <div className="flex items-center gap-2 font-semibold text-slate-900">
            <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-indigo-600 text-white">
              <Sparkles className="h-4 w-4" />
            </span>
            <span>
              CraftVibe Pakistan — MGT-513 E-Commerce Project (University of
              Gujrat • Ms. Hina Durrani)
            </span>
          </div>

          <nav className="flex flex-wrap items-center gap-6">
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
      </footer>

      {/* Modals & Drawers */}
      <ProductModal
        key={activeProduct?.id ?? "closed"}
        product={activeProduct}
        onClose={() => setActiveProduct(null)}
        onAddToCart={handleAddToCart}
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
