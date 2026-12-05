"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  CheckCircle2,
  ExternalLink,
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
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/60 p-4 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="product-modal-title"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-4xl overflow-y-auto rounded-2xl border border-slate-200 bg-white shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Close Button */}
        <button
          type="button"
          onClick={onClose}
          aria-label="Close product details"
          className="absolute right-4 top-4 z-10 rounded-full border border-slate-200 bg-white/95 p-2 text-slate-600 shadow-xs transition-colors hover:bg-slate-100 hover:text-slate-900"
        >
          <X className="h-5 w-5" />
        </button>

        <div className="grid grid-cols-1 md:grid-cols-2">
          {/* Left: Product Image */}
          <div className="relative min-h-[280px] bg-slate-100 md:min-h-full">
            <Image
              src={product.image}
              alt={product.name}
              fill
              sizes="(max-width: 768px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Right: Product Info */}
          <div className="flex flex-col p-6 sm:p-8">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {product.category}
              </span>
              {product.isFlagshipSeo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700 ring-1 ring-inset ring-emerald-600/20">
                  <SearchCheck className="h-3.5 w-3.5" />
                  Flagship SEO Product
                </span>
              )}
            </div>

            <h2
              id="product-modal-title"
              className="mt-3 text-2xl font-bold tracking-tight text-slate-900"
            >
              {product.name}
            </h2>

            <p className="mt-2 text-2xl font-bold text-indigo-600">
              {formatPKR(product.price)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.fullDescription}
            </p>

            {/* Specifications */}
            <div className="mt-5">
              <h3 className="text-xs font-semibold uppercase tracking-wider text-slate-500">
                Key Specifications
              </h3>
              <ul className="mt-2.5 space-y-2">
                {product.specs.map((spec) => (
                  <li
                    key={spec}
                    className="flex items-start gap-2 text-sm text-slate-700"
                  >
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-indigo-600" />
                    <span>{spec}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Quantity & Add to Cart */}
            <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-slate-100 pt-5">
              <div className="inline-flex items-center rounded-xl border border-slate-200 bg-slate-50">
                <button
                  type="button"
                  onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                  aria-label="Decrease quantity"
                  className="p-2.5 text-slate-600 transition-colors hover:text-slate-900"
                >
                  <Minus className="h-4 w-4" />
                </button>
                <span className="w-10 text-center text-sm font-semibold text-slate-900">
                  {quantity}
                </span>
                <button
                  type="button"
                  onClick={() => setQuantity((q) => q + 1)}
                  aria-label="Increase quantity"
                  className="p-2.5 text-slate-600 transition-colors hover:text-slate-900"
                >
                  <Plus className="h-4 w-4" />
                </button>
              </div>

              <button
                type="button"
                onClick={() => {
                  onAddToCart(product, quantity);
                  onClose();
                }}
                className="inline-flex flex-1 items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-indigo-700"
              >
                <ShoppingBag className="h-4 w-4" />
                Add to Cart — {formatPKR(product.price * quantity)}
              </button>
            </div>

            {/* SEO Optimization Preview Panel */}
            <div className="mt-6 rounded-xl border border-indigo-200 bg-indigo-50/70 p-4">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-indigo-800">
                  <SearchCheck className="h-4 w-4 text-indigo-600" />
                  SEO Optimization Preview
                </div>
                <Link
                  href={`/products/${product.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-indigo-700 hover:underline"
                >
                  Open SEO Page
                  <ExternalLink className="h-3 w-3" />
                </Link>
              </div>

              <div className="mt-3 space-y-2 rounded-lg border border-indigo-100 bg-white p-3">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    SEO Meta Title
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-blue-700">
                    {product.seoTitle}
                  </p>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    SEO Meta Description
                  </span>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {product.seoDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
