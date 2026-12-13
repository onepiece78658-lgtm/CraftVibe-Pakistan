"use client";

import { useState } from "react";
import Image from "next/image";
import { Check, Eye, Plus, ShoppingBag } from "lucide-react";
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

  const badgeText = product.originalPrice
    ? "SALE"
    : product.isFlagshipSeo
      ? "SEO DEMO"
      : "NEW";

  return (
    <article className="group flex flex-col overflow-hidden rounded-2xl border border-[#E8E0D5] bg-white transition-all duration-200 hover:-translate-y-1 hover:border-[#C05621]/50 hover:shadow-lg">
      {/* Studio Image Container with Hover-Reveal Actions */}
      <div className="relative aspect-square w-full overflow-hidden bg-[#F2ECE4]">
        <button
          type="button"
          onClick={() => onViewDetails(product)}
          aria-label={`Quick view ${product.name}`}
          className="relative h-full w-full focus:outline-none"
        >
          <Image
            src={product.image}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 50vw, 25vw"
            className="object-cover transition-transform duration-500 group-hover:scale-105"
          />
        </button>

        {/* Muted Forest / Sage Green Badge */}
        <span className="absolute left-3 top-3 rounded-full bg-[#2F5D50] px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wider text-white shadow-xs">
          {badgeText}
        </span>

        {/* Hover-Reveal Quick View & Add to Cart Icons */}
        <div className="absolute inset-x-3 bottom-3 flex translate-y-2 items-center justify-center gap-2 opacity-0 transition-all duration-200 group-hover:translate-y-0 group-hover:opacity-100">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            aria-label={`Quick view ${product.name}`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#FAF8F5] text-[#2C2420] shadow-md transition-colors hover:bg-[#2C2420] hover:text-white"
          >
            <Eye className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={handleAdd}
            aria-label={`Add ${product.name} to cart`}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#2C2420] text-white shadow-md transition-colors hover:bg-[#C05621]"
          >
            {justAdded ? (
              <Check className="h-4 w-4" />
            ) : (
              <ShoppingBag className="h-4 w-4" />
            )}
          </button>
        </div>
      </div>

      {/* Centered/Clean Product Metadata */}
      <div className="flex flex-1 flex-col p-4 text-center">
        <span className="text-[10px] font-bold uppercase tracking-widest text-[#C05621]">
          {product.category}
        </span>

        <h3
          onClick={() => onViewDetails(product)}
          className="mt-1.5 cursor-pointer text-sm font-bold leading-snug text-[#2C2420] transition-colors group-hover:text-[#C05621] line-clamp-2"
        >
          {product.name}
        </h3>

        <div className="mt-2.5 flex items-baseline justify-center gap-2">
          <span className="text-sm font-extrabold tabular-nums text-[#2C2420]">
            {formatPKR(product.price)}
          </span>
          {product.originalPrice && (
            <span className="text-xs tabular-nums text-[#8A7C73] line-through">
              {formatPKR(product.originalPrice)}
            </span>
          )}
        </div>

        {/* Mobile / Direct Action Row */}
        <div className="mt-3.5 flex items-center justify-center gap-2 pt-2">
          <button
            type="button"
            onClick={() => onViewDetails(product)}
            className="rounded-full border border-[#DFD6CA] px-3 py-1.5 text-[11px] font-semibold text-[#6B5E57] transition-colors hover:border-[#2C2420] hover:text-[#2C2420]"
          >
            Details
          </button>
          <button
            type="button"
            onClick={handleAdd}
            className={`inline-flex items-center gap-1 rounded-full px-3.5 py-1.5 text-[11px] font-semibold text-white transition-colors ${
              justAdded
                ? "bg-[#2F5D50]"
                : "bg-[#2C2420] hover:bg-[#C05621]"
            }`}
          >
            {justAdded ? (
              <>
                <Check className="h-3 w-3" />
                Added
              </>
            ) : (
              <>
                <Plus className="h-3 w-3" />
                Add to Cart
              </>
            )}
          </button>
        </div>
      </div>
    </article>
  );
}
