"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, SearchCheck, ShoppingBag, Sparkles, X } from "lucide-react";

interface NavbarProps {
  cartCount: number;
  onOpenCart: () => void;
  onOpenSeoDemo: () => void;
}

const NAV_LINKS = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Products", href: "/#products" },
  { label: "Contact Us", href: "/#contact" },
];

export default function Navbar({
  cartCount,
  onOpenCart,
  onOpenSeoDemo,
}: NavbarProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="sticky top-3 z-40 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="flex items-center justify-between rounded-full border border-slate-200/80 bg-white/80 px-3.5 py-2.5 shadow-lg shadow-slate-900/5 backdrop-blur-xl sm:px-5">
        {/* Left: Brand Logo Mark */}
        <Link
          href="/#home"
          className="group flex items-center gap-2.5 focus:outline-none"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-indigo-600 to-violet-600 text-white shadow-md shadow-indigo-600/25 transition-transform duration-200 group-hover:scale-105">
            <Sparkles className="h-4 w-4" />
          </span>
          <span className="flex items-center gap-1.5 text-base font-extrabold tracking-tight text-slate-900 sm:text-lg">
            CraftVibe
            <span className="rounded-full bg-indigo-50 px-2 py-0.5 text-[10px] font-bold uppercase tracking-wider text-indigo-700 ring-1 ring-inset ring-indigo-600/15">
              PK
            </span>
          </span>
        </Link>

        {/* Center: Pill Navigation */}
        <nav
          aria-label="Primary Navigation"
          className="hidden items-center gap-1 rounded-full bg-slate-100/80 p-1 md:flex"
        >
          {NAV_LINKS.map((link) => (
            <Link
              key={link.label}
              href={link.href}
              className="rounded-full px-4 py-1.5 text-xs font-semibold text-slate-600 transition-all hover:bg-white hover:text-slate-900 hover:shadow-xs"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Right: Actions */}
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onOpenSeoDemo}
            className="hidden items-center gap-1.5 rounded-full border border-indigo-200/80 bg-indigo-50/90 px-3.5 py-2 text-xs font-semibold text-indigo-700 transition-all hover:border-indigo-300 hover:bg-indigo-100 sm:inline-flex"
          >
            <SearchCheck className="h-3.5 w-3.5 text-indigo-600" />
            SEO Demo
          </button>

          <button
            type="button"
            onClick={onOpenCart}
            aria-label={`Open shopping cart with ${cartCount} items`}
            className="relative inline-flex items-center gap-2 rounded-full bg-slate-900 px-3.5 py-2 text-xs font-semibold text-white shadow-sm transition-all hover:bg-indigo-600"
          >
            <ShoppingBag className="h-3.5 w-3.5 text-indigo-300" />
            <span className="hidden sm:inline">Cart</span>
            <span className="inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-indigo-600 px-1.5 text-[11px] font-bold text-white">
              {cartCount}
            </span>
          </button>

          {/* Mobile Hamburger Toggle */}
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? "Close menu" : "Open menu"}
            aria-expanded={mobileMenuOpen}
            className="inline-flex items-center justify-center rounded-full border border-slate-200 bg-white p-2 text-slate-700 transition-colors hover:bg-slate-100 md:hidden"
          >
            {mobileMenuOpen ? (
              <X className="h-4 w-4" />
            ) : (
              <Menu className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Dropdown Navigation */}
      {mobileMenuOpen && (
        <div className="mt-2 rounded-3xl border border-slate-200/80 bg-white/95 p-4 shadow-xl backdrop-blur-xl md:hidden">
          <nav className="flex flex-col space-y-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.label}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="rounded-2xl px-3.5 py-2.5 text-sm font-semibold text-slate-700 transition-colors hover:bg-slate-100 hover:text-indigo-600"
              >
                {link.label}
              </Link>
            ))}
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onOpenSeoDemo();
              }}
              className="mt-2 inline-flex items-center justify-center gap-2 rounded-2xl border border-indigo-200 bg-indigo-50 px-3.5 py-2.5 text-sm font-semibold text-indigo-700 transition-colors hover:bg-indigo-100"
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
