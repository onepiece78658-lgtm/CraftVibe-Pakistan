"use client";

import Image from "next/image";
import { ArrowUpRight, Plus, SearchCheck } from "lucide-react";
import { formatPKR, Product } from "@/data/products";

interface ProductCardProps {
  product: Product;
  onViewDetails: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

export default function ProductCard({
  product,
  onViewDetails,
  onAddToCart,
}: ProductCardProps) {
  return (
    <article className="group flex flex-col overflow-hidden rounded-3xl border border-slate-200/90 bg-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-950/5">
      {/* Image Container */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-2xl bg-slate-100 text-left focus:outline-none"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-900/20 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          <span className="rounded-full bg-white/90 px-2.5 py-1 text-[11px] font-semibold text-slate-800 shadow-xs backdrop-blur-md">
            {product.category}
          </span>
          {product.isFlagshipSeo && (
            <span className="inline-flex items-center gap-1 rounded-full bg-indigo-600/95 px-2.5 py-1 text-[11px] font-semibold text-white shadow-xs backdrop-blur-md">
              <SearchCheck className="h-3 w-3" />
              SEO Demo
            </span>
          )}
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col px-2.5 pb-2.5 pt-4">
        <div className="flex items-start justify-between gap-3">
          <h3
            onClick={() => onViewDetails(product)}
            className="cursor-pointer text-base font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600"
          >
            {product.name}
          </h3>
        </div>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
          {product.shortDescription}
        </p>

        {/* Price + Actions */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              Price
            </span>
            <p className="text-base font-extrabold tabular-nums text-slate-900">
              {formatPKR(product.price)}
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onViewDetails(product)}
              aria-label={`View details for ${product.name}`}
              className="inline-flex items-center gap-1 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
            >
              View Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={() => onAddToCart(product)}
              className="inline-flex items-center gap-1 rounded-full bg-indigo-600 px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-all hover:bg-indigo-700 active:scale-95"
            >
              <Plus className="h-3.5 w-3.5" />
              Add
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
