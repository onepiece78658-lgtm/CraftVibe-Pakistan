"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
  Globe,
  Minus,
  Plus,
  SearchCheck,
  ShoppingBag,
  X,
} from "lucide-react";
import { formatPKR, Product } from "@/data/products";

interface ProductModalProps {
  product: Product | null;
  onClose: () => void;
  onAddToCart: (product: Product, quantity: number) => void;
}

export default function ProductModal({
  product,
  onClose,
  onAddToCart,
}: ProductModalProps) {
  const [quantity, setQuantity] = useState(1);

  useEffect(() => {
    if (!product) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [product, onClose]);

  if (!product) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-3xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 rounded-full border border-slate-200/80 bg-white/90 p-2 text-slate-600 shadow-sm backdrop-blur-md transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-4 w-4" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-12">
          {/* Left: Product Stage */}
          <div className="relative min-h-[280px] bg-slate-100 md:col-span-5 md:min-h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 45vw"
              className="object-cover"
            />
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col p-6 sm:p-8 md:col-span-7">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-semibold text-slate-700">
                {product.category}
              </span>
              {product.isFlagshipSeo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-600/20">
                  <SearchCheck className="h-3.5 w-3.5" />
                  Flagship SEO Product
                </span>
              )}
            </div>

            <h2
              id="product-modal-title"
              className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-2xl font-extrabold tabular-nums text-indigo-600">
              {formatPKR(product.price)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.fullDescription}
            </p>

            {/* Specifications */}
            <div className="mt-5">
              <h3 className="text-[11px] font-bold uppercase tracking-wider text-slate-400">
                Key Specifications
              </h3>
              <ul className="mt-2.5 space-y-2">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2.5 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <div className="inline-flex items-center rounded-full border border-slate-200 bg-slate-50 p-1">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="rounded-full p-2 text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
                >
                  <Minus className="h-3.5 w-3.5" />
                </button>
                <span className="w-9 text-center text-sm font-bold tabular-nums text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="rounded-full p-2 text-slate-600 transition-colors hover:bg-white hover:text-slate-900"
                >
                  <Plus className="h-3.5 w-3.5" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-full bg-slate-900 px-6 py-3 text-sm font-semibold text-white shadow-sm transition-all hover:bg-indigo-600"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart — {formatPKR(product.price * quantity)}
              </button>
            </div>

            {/* Google SERP / SEO Optimization Preview Panel */}
            <div className="mt-6 rounded-2xl border border-indigo-200/80 bg-gradient-to-br from-indigo-50/70 to-slate-50 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-indigo-800">
                  <SearchCheck className="h-4 w-4 text-indigo-600" />
                  SEO Optimization Preview (SERP)
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1 rounded-full bg-white px-2.5 py-1 text-[11px] font-semibold text-indigo-700 shadow-xs ring-1 ring-indigo-200 transition-colors hover:bg-indigo-600 hover:text-white"
                >
                  Live SSR Page
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>

              <div className="mt-3 rounded-xl border border-slate-200/80 bg-white p-3.5 shadow-2xs">
                <div className="flex items-center gap-2 text-xs text-slate-500">
                  <span className="flex h-5 w-5 items-center justify-center rounded-full bg-slate-100 text-slate-600">
                    <Globe className="h-3 w-3" />
                  </span>
                  <span className="truncate font-mono text-[11px]">
                    craftvibe.pk &rsaquo; products &rsaquo; {product.slug}
                  </span>
                </div>

                <p className="mt-1.5 text-sm font-semibold leading-snug text-blue-700">
                  {product.seoTitle}
                </p>
                <p className="mt-1 text-xs leading-relaxed text-slate-600">
                  {product.seoDescription}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
