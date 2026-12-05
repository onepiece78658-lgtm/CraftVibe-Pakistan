import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  CheckCircle2,
  SearchCheck,
  ShieldCheck,
  Truck,
} from "lucide-react";
import { formatPKR, PRODUCTS } from "@/data/products";

interface ProductPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return PRODUCTS.map((product) => ({
    slug: product.slug,
  }));
}

export async function generateMetadata({
  params,
}: ProductPageProps): Promise<Metadata> {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    return {
      title: "Product Not Found | CraftVibe Pakistan",
    };
  }

  return {
    title: product.seoTitle,
    description: product.seoDescription,
    openGraph: {
      title: product.seoTitle,
      description: product.seoDescription,
      type: "website",
      locale: "en_PK",
      siteName: "CraftVibe Pakistan",
      images: [
        {
          url: product.image,
          width: 1000,
          height: 750,
          alt: product.name,
        },
      ],
    },
  };
}

export default async function ProductDetailPage({ params }: ProductPageProps) {
  const { slug } = await params;
  const product = PRODUCTS.find((p) => p.slug === slug);

  if (!product) {
    notFound();
  }

  return (
    <div className="min-h-screen bg-slate-50 text-slate-900">
      <header className="border-b border-slate-200 bg-white">
        <div className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4 sm:px-6 lg:px-8">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm font-semibold text-slate-700 transition-colors hover:text-indigo-600"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to CraftVibe Pakistan Storefront
          </Link>
          <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
            SSR SEO Product Route
          </span>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 rounded-3xl border border-slate-200 bg-white p-6 shadow-xs lg:grid-cols-2 lg:p-10">
          {/* Product Image */}
          <div className="relative aspect-[4/3] overflow-hidden rounded-2xl border border-slate-200 bg-slate-100">
            <Image
              src={product.image}
              alt={product.name}
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="object-cover"
            />
          </div>

          {/* Product Details */}
          <div className="flex flex-col justify-center">
            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-indigo-50 px-3 py-1 text-xs font-semibold text-indigo-700">
                {product.category}
              </span>
              {product.isFlagshipSeo && (
                <span className="inline-flex items-center gap-1 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
                  <SearchCheck className="h-3.5 w-3.5" />
                  Flagship SEO Product
                </span>
              )}
            </div>

            <h1 className="mt-3 text-3xl font-extrabold tracking-tight text-slate-900">
              {product.name}
            </h1>

            <p className="mt-3 text-2xl font-bold text-indigo-600">
              {formatPKR(product.price)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-slate-600">
              {product.fullDescription}
            </p>

            <ul className="mt-6 space-y-2.5">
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

            <div className="mt-7 flex flex-wrap gap-4 border-t border-slate-100 pt-5 text-xs font-medium text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <Truck className="h-4 w-4 text-indigo-600" />
                Free Delivery Above PKR 5,000
              </span>
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-indigo-600" />
                Cash on Delivery Available
              </span>
            </div>

            {/* Verifiable SEO Metadata Panel */}
            <div className="mt-7 rounded-2xl border border-indigo-200 bg-indigo-50/70 p-5">
              <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-indigo-800">
                <SearchCheck className="h-4 w-4 text-indigo-600" />
                Live Page-Source SEO Metadata
              </div>
              <div className="mt-3 space-y-2.5 rounded-xl border border-indigo-100 bg-white p-4">
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    &lt;title&gt; Tag
                  </span>
                  <p className="mt-0.5 text-sm font-semibold text-blue-700">
                    {product.seoTitle}
                  </p>
                </div>
                <div>
                  <span className="block text-[11px] font-semibold uppercase tracking-wide text-slate-400">
                    &lt;meta name=&quot;description&quot;&gt;
                  </span>
                  <p className="mt-0.5 text-xs leading-relaxed text-slate-600">
                    {product.seoDescription}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
