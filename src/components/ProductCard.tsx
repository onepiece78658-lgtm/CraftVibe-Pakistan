"use client";

import { useState } from "react";
import Image from "next/image";
import { ArrowUpRight, Check, Plus, SearchCheck, Truck } from "lucide-react";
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
  const [justAdded, setJustAdded] = useState(false);

  const handleAdd = () => {
    onAddToCart(product);
    setJustAdded(true);
    setTimeout(() => setJustAdded(false), 1200);
  };

  return (
    <article className="group flex flex-col overflow-hidden rounded-[1.75rem] border border-slate-200/90 bg-white p-2.5 shadow-xs transition-all duration-300 hover:-translate-y-1.5 hover:border-indigo-200 hover:shadow-2xl hover:shadow-indigo-950/10">
      {/* Image Container */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/3] w-full overflow-hidden rounded-[1.25rem] bg-slate-100 text-left focus:outline-none"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-slate-950/25 via-transparent to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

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

        {product.price >= 5000 && (
          <span className="absolute bottom-3 left-3 inline-flex items-center gap-1 rounded-full bg-slate-900/75 px-2.5 py-1 text-[10px] font-semibold text-white backdrop-blur-md">
            <Truck className="h-3 w-3 text-emerald-400" />
            Free Delivery
          </span>
        )}
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col px-3 pb-3 pt-4">
        <h3
          onClick={() => onViewDetails(product)}
          className="cursor-pointer text-base font-bold leading-snug tracking-tight text-slate-900 transition-colors group-hover:text-indigo-600"
        >
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500 sm:text-sm">
          {product.shortDescription}
        </p>

        {/* Price + Actions */}
        <div className="mt-4 flex items-center justify-between border-t border-slate-100 pt-3.5">
          <div>
            <span className="block text-[10px] font-semibold uppercase tracking-wider text-slate-400">
              PKR Price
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
              Details
              <ArrowUpRight className="h-3.5 w-3.5" />
            </button>

            <button
              type="button"
              onClick={handleAdd}
              className={`inline-flex items-center gap-1 rounded-full px-3.5 py-2 text-xs font-semibold text-white shadow-xs transition-all active:scale-95 ${
                justAdded
                  ? "bg-emerald-600 hover:bg-emerald-600"
                  : "bg-indigo-600 hover:bg-indigo-700"
              }`}
            >
              {justAdded ? (
                <>
                  <Check className="h-3.5 w-3.5" />
                  Added
                </>
              ) : (
                <>
                  <Plus className="h-3.5 w-3.5" />
                  Add
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
