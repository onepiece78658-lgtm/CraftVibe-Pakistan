"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  ExternalLink,
  Headphones,
  Mail,
  MapPin,
  Phone,
  SearchCheck,
  ShieldCheck,
  ShoppingBag,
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
  HERO_MOBILE_IMAGE,
  Product,
  ProductCategory,
  PRODUCTS,
} from "@/data/products";

export default function StorefrontClient() {
  const [selectedCategory, setSelectedCategory] = useState<
    "All" | ProductCategory
  >("All");
  const [searchQuery, setSearchQuery] = useState("");
  const [activeProduct, setActiveProduct] = useState<Product | null>(null);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [cartItems, setCartItems] = useState<CartItem[]>([]);
  const [toastProduct, setToastProduct] = useState<string | null>(null);

  const flagshipSeoProduct =
    PRODUCTS.find((p) => p.isFlagshipSeo) ?? PRODUCTS[0];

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

  const cartCount = cartItems.reduce((sum, item) => sum + item.quantity, 0);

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

  const handleCategoryShowcaseClick = (category: ProductCategory) => {
    setSelectedCategory(category);
    const el = document.getElementById("products");
    if (el) el.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <div className="flex min-h-screen flex-col bg-slate-50 text-slate-900">
      <Navbar
        cartCount={cartCount}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        onSelectCategory={setSelectedCategory}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenSeoDemo={() => setActiveProduct(flagshipSeoProduct)}
      />

      <main className="flex-1">
        {/* AMANTO-Inspired Light-Studio Split Hero */}
        <section
          id="home"
          className="relative overflow-hidden border-b border-slate-200 bg-gradient-to-br from-slate-100 via-white to-slate-200/70"
        >
          <div className="mx-auto grid max-w-7xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 md:py-16 lg:grid-cols-12 lg:px-8">
            {/* Left Column: Minimalist Editorial Copy */}
            <div className="lg:col-span-5">
              <span className="inline-flex items-center gap-2 rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-indigo-700 shadow-2xs ring-1 ring-slate-200">
                CraftVibe Pakistan • Mobile &amp; Tech
              </span>

              <h1 className="mt-5 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-5xl sm:leading-[1.08]">
                Flagship Phones &amp; Mobile Gear
              </h1>

              <p className="mt-4 max-w-md text-sm leading-relaxed text-slate-600 sm:text-base">
                PTA-approved smartphones, Apple AirPods Pro, AMOLED
                smartwatches, and fast MagSafe &amp; GaN chargers—delivered
                nationwide with Cash on Delivery.
              </p>

              <div className="mt-7 flex flex-wrap items-center gap-3">
                <a
                  href="#products"
                  className="inline-flex items-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-xs font-bold uppercase tracking-wider text-white shadow-sm transition-colors hover:bg-indigo-600"
                >
                  Shop Now
                  <ArrowRight className="h-3.5 w-3.5" />
                </a>
                <a
                  href="#about"
                  className="inline-flex items-center gap-2 rounded-full border border-slate-300 bg-white px-5 py-3 text-xs font-bold uppercase tracking-wider text-slate-700 transition-colors hover:bg-slate-50"
                >
                  Business Model
                </a>
              </div>
            </div>

            {/* Right Column: Clean Studio Product Visual */}
            <div className="lg:col-span-7">
              <div className="relative aspect-[16/10] w-full overflow-hidden rounded-3xl border border-slate-200/80 bg-white shadow-xl">
                <Image
                  src={HERO_MOBILE_IMAGE}
                  alt="Smartphones and mobile accessories collection at CraftVibe Pakistan"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 60vw"
                  className="object-cover"
                />
                <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent" />
              </div>
            </div>
          </div>

          {/* 4-Column Category Showcase Strip (AMANTO Style) */}
          <div className="mx-auto max-w-7xl px-4 pb-10 sm:px-6 lg:px-8">
            <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
              {CATEGORY_SHOWCASE.map((item) => (
                <button
                  key={item.category}
                  type="button"
                  onClick={() => handleCategoryShowcaseClick(item.category)}
                  className="group flex items-center gap-3.5 rounded-2xl border border-slate-200 bg-white p-3.5 text-left shadow-xs transition-all hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md"
                >
                  <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-xl bg-slate-100">
                    <Image
                      src={item.image}
                      alt={item.category}
                      fill
                      sizes="56px"
                      className="object-cover transition-transform duration-300 group-hover:scale-110"
                    />
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-xs font-bold text-slate-900 group-hover:text-indigo-600 sm:text-sm">
                      {item.category}
                    </p>
                    <p className="truncate text-[11px] text-slate-500">
                      {item.subtitle}
                    </p>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Product Catalog Grid (10 Real Mobile & Accessory Products) */}
        <section id="products" className="bg-white py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col justify-between gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-end">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Top Trending Products
                </span>
                <h2 className="mt-1 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  Mobile Phones &amp; Accessories
                </h2>
              </div>

              {/* Category Filter Tabs */}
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
                      className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-all ${
                        isActive
                          ? "bg-slate-900 text-white shadow-xs"
                          : "border border-slate-200 bg-slate-50 text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                      }`}
                    >
                      {category}
                    </button>
                  );
                })}
              </div>
            </div>

            {searchQuery.trim() !== "" && (
              <div className="mt-4 flex items-center justify-between rounded-xl bg-slate-50 px-4 py-2.5 text-xs text-slate-600">
                <span>
                  Showing <strong>{filteredProducts.length}</strong> result(s)
                  for &ldquo;{searchQuery}&rdquo;
                </span>
                <button
                  type="button"
                  onClick={() => setSearchQuery("")}
                  className="font-semibold text-indigo-600 hover:underline"
                >
                  Clear search
                </button>
              </div>
            )}

            {filteredProducts.length === 0 ? (
              <div className="mt-10 rounded-2xl border border-dashed border-slate-300 p-12 text-center">
                <p className="text-sm font-semibold text-slate-700">
                  No products matched your filter.
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSelectedCategory("All");
                    setSearchQuery("");
                  }}
                  className="mt-3 rounded-full bg-slate-900 px-4 py-2 text-xs font-semibold text-white"
                >
                  Reset Filters
                </button>
              </div>
            ) : (
              <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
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
            <div className="mt-14 overflow-hidden rounded-3xl bg-slate-900 text-white shadow-xl">
              <div className="grid grid-cols-1 items-center gap-8 p-6 sm:p-10 lg:grid-cols-12">
                <div className="lg:col-span-7">
                  <span className="inline-flex items-center gap-1.5 rounded-full bg-indigo-500/20 px-3 py-1 text-xs font-bold uppercase tracking-wider text-indigo-300 ring-1 ring-inset ring-indigo-400/30">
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
                      className="inline-flex items-center gap-2 rounded-full bg-indigo-600 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-indigo-500"
                    >
                      <SearchCheck className="h-4 w-4" />
                      Inspect SEO &amp; Specs
                    </button>
                    <button
                      type="button"
                      onClick={() =>
                        handleAddToCart(flagshipSeoProduct, 1, true)
                      }
                      className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-5 py-2.5 text-xs font-semibold text-white transition-colors hover:bg-white/20"
                    >
                      <ShoppingBag className="h-4 w-4" />
                      Buy Now — {formatPKR(flagshipSeoProduct.price)}
                    </button>
                    <Link
                      href={`/products/${flagshipSeoProduct.slug}`}
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-indigo-300 transition-colors hover:text-white"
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
          className="border-t border-slate-200 bg-slate-50 py-16"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="max-w-2xl">
              <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                About CraftVibe Pakistan
              </span>
              <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                Authentic Mobile Tech &amp; B2C E-Commerce Model
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Created as an academic B2C e-commerce storefront (MGT-513,
                University of Gujrat) solving the lack of verified PTA-approved
                smartphones and genuine mobile accessories at transparent PKR
                prices.
              </p>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Target className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  Our Purpose
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Eliminating counterfeit chargers, unverified phones, and
                  hidden markups for Pakistani students, creators, and mobile
                  professionals.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <Store className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  B2C Direct Model
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Direct-to-consumer retail selling verified electronics from
                  CraftVibe PK to individual buyers with flat PKR 250 shipping
                  below PKR 5,000.
                </p>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-indigo-50 text-indigo-600">
                  <ShieldCheck className="h-5 w-5" />
                </div>
                <h3 className="mt-4 text-base font-bold text-slate-900">
                  Local Payments &amp; COD
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Supports Cash on Delivery (COD), JazzCash, Easypaisa, and Bank
                  Transfer with 2–4 working day nationwide courier delivery.
                </p>
              </div>
            </div>

            <div className="mt-5 grid grid-cols-1 gap-5 rounded-2xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-2">
              <div>
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-600">
                  <Users className="h-4 w-4" />
                  Component 1 • Target Customers
                </div>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  Pakistani smartphone buyers, university students (ages
                  18–30), and remote professionals in Gujrat, Lahore,
                  Islamabad, and Karachi seeking PTA-approved devices and
                  genuine fast-charging accessories.
                </p>
              </div>
              <div className="border-t border-slate-100 pt-4 lg:border-l lg:border-t-0 lg:pl-6 lg:pt-0">
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Component 2 • Revenue &amp; Fulfillment
                </span>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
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
                <span className="text-xs font-bold uppercase tracking-wider text-indigo-600">
                  Contact Us
                </span>
                <h2 className="mt-1.5 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">
                  CraftVibe Pakistan Support
                </h2>
                <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                  Questions about PTA status, warranty coverage, or bulk student
                  accessories? Reach out to our team.
                </p>

                <div className="mt-6 space-y-3">
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <Mail className="h-4 w-4 text-indigo-600" />
                    <span className="text-sm font-medium text-slate-800">
                      support@craftvibe.pk
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <Phone className="h-4 w-4 text-indigo-600" />
                    <span className="text-sm font-medium text-slate-800">
                      +92 300 1234567
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <MapPin className="h-4 w-4 text-indigo-600" />
                    <span className="text-sm font-medium text-slate-800">
                      Gujrat / Lahore, Pakistan
                    </span>
                  </div>
                  <div className="flex items-center gap-3 rounded-xl border border-slate-200 bg-slate-50 p-3.5">
                    <Clock className="h-4 w-4 text-indigo-600" />
                    <span className="text-sm font-medium text-slate-800">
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

      {/* Dark Electronics Store Footer */}
      <footer className="bg-slate-900 text-slate-300">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 lg:px-8">
          <div className="flex flex-col items-start justify-between gap-6 sm:flex-row sm:items-center">
            <div className="flex items-center gap-3">
              <BrandLogo size="sm" />
              <div>
                <p className="text-sm font-bold text-white">
                  CraftVibe Pakistan
                </p>
                <p className="text-xs text-slate-400">
                  MGT-513 E-Commerce Project • University of Gujrat (Ms. Hina
                  Durrani)
                </p>
              </div>
            </div>

            <nav className="flex flex-wrap items-center gap-6 text-xs font-medium text-slate-300">
              <Link href="/#home" className="hover:text-white">
                Home
              </Link>
              <Link href="/#products" className="hover:text-white">
                Products
              </Link>
              <Link href="/#about" className="hover:text-white">
                About Us
              </Link>
              <Link
                href={`/products/${flagshipSeoProduct.slug}`}
                className="hover:text-white"
              >
                SEO Product Page
              </Link>
              <Link href="/#contact" className="hover:text-white">
                Contact Us
              </Link>
            </nav>
          </div>
        </div>
      </footer>

      {/* Floating Cart Toast */}
      {toastProduct && (
        <div className="fixed bottom-5 right-5 z-40 flex items-center gap-3 rounded-full border border-slate-800 bg-slate-900/95 px-4 py-2.5 text-xs font-medium text-white shadow-2xl backdrop-blur-md">
          <CheckCircle2 className="h-4 w-4 shrink-0 text-emerald-400" />
          <span className="max-w-[200px] truncate">
            Added <strong>{toastProduct}</strong>
          </span>
          <button
            type="button"
            onClick={() => {
              setToastProduct(null);
              setIsCartOpen(true);
            }}
            className="rounded-full bg-indigo-600 px-3 py-1 text-[11px] font-semibold text-white hover:bg-indigo-500"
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
