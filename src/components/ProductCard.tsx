"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Eye, Plus, SearchCheck } from "lucide-react";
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
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all duration-200 hover:-translate-y-1 hover:border-slate-300 hover:shadow-lg">
      {/* Studio Image Container */}
      <button
        type="button"
        onClick={() => onViewDetails(product)}
        className="relative aspect-[4/3] w-full overflow-hidden bg-slate-100 text-left focus:outline-none"
      >
        <Image
          src={product.image}
          alt={product.name}
          fill
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 25vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105"
        />

        <div className="absolute left-3 top-3 flex flex-wrap gap-1.5">
          {product.badge && (
            <span
              className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide shadow-xs ${
                product.isFlagshipSeo
                  ? "bg-indigo-600 text-white"
                  : "bg-slate-900 text-white"
              }`}
            >
              {product.isFlagshipSeo && <SearchCheck className="h-3 w-3" />}
              {product.badge}
            </span>
          )}
        </div>
      </button>

      {/* Content */}
      <div className="flex flex-1 flex-col p-4">
        <span className="text-[11px] font-semibold uppercase tracking-wider text-indigo-600">
          {product.category}
        </span>

        <h3
          onClick={() => onViewDetails(product)}
          className="mt-1 cursor-pointer text-sm font-bold leading-snug text-slate-900 transition-colors group-hover:text-indigo-600 line-clamp-2"
        >
          {product.name}
        </h3>

        <p className="mt-1.5 line-clamp-2 flex-1 text-xs leading-relaxed text-slate-500">
          {product.shortDescription}
        </p>

        {/* Price Row */}
        <div className="mt-3 flex items-baseline gap-2">
          <span className="text-base font-extrabold tabular-nums text-slate-900">
            {formatPKR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs tabular-nums text-slate-400 line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Actions */}
        <div className="mt-4 grid grid-cols-2 gap-2 border-t border-slate-100 pt-3">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            aria-label={`View details for ${product.name}`}
            className="inline-flex items-center justify-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-2 text-xs font-semibold text-slate-700 transition-colors hover:border-slate-300 hover:bg-slate-50"
          >
            <Eye className="h-3.5 w-3.5" />
            Details
          </button>

          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center justify-center gap-1 rounded-full px-3 py-2 text-xs font-semibold text-white transition-all active:scale-95 ${
              justAdded
                ? "bg-emerald-600 hover:bg-emerald-600"
                : "bg-slate-900 hover:bg-indigo-600"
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
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
