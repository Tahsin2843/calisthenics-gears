'use client';

import Link from 'next/link';
import { Flame, Star, ShoppingCart, Check } from 'lucide-react';
import { Product, formatBDT } from '@/lib/catalog';
import SafeProductImage from '@/components/SafeProductImage';

interface FeaturedProductCardProps {
  product: Product;
  isAdded: boolean;
  onAdd: () => void;
}

export default function FeaturedProductCard({
  product,
  isAdded,
  onAdd,
}: FeaturedProductCardProps) {
  return (
    <div className="w-full rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
      <Link
        href={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block w-full h-64 sm:h-72 lg:h-auto lg:min-h-[340px] lg:col-span-6 bg-[#0e0e0e] group overflow-hidden"
      >
        <SafeProductImage
          src={product.image}
          alt={product.imageAlt}
          title={product.name}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
        />
        <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-[#ff5628] text-[#2b0600] rounded">
          <Flame className="w-3.5 h-3.5 fill-current" />
          <span className="font-display text-xs uppercase font-bold tracking-wider">
            Best Seller
          </span>
        </div>
        <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#131313]/90 text-[#ffb4a1] font-display text-xs font-semibold uppercase rounded">
          {product.discountLabel}
        </div>
      </Link>

      <div className="p-5 sm:p-7 lg:col-span-6 flex flex-col justify-between gap-4 bg-[#201f1f]">
        <div className="space-y-3">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5 text-[#ff5628]">
              <Star className="w-4 h-4 fill-current" />
              <span className="font-display text-sm font-semibold text-[#e5e2e1] tabular-nums">
                {product.rating}
              </span>
              <span className="text-xs text-[#c8c6c5] tabular-nums">
                ({product.reviewCount} reviews)
              </span>
            </div>
            <span className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
              {product.tagline}
            </span>
          </div>

          <Link href={`/products/${product.id}`} className="block">
            <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#e5e2e1] hover:text-[#ff5628] transition-colors">
              {product.name}
            </h3>
          </Link>

          <p className="text-sm text-[#c8c6c5] leading-relaxed">
            {product.description}
          </p>

          <div className="grid grid-cols-2 gap-2 pt-1">
            {product.specs.slice(0, 2).map((s) => (
              <div key={s.label} className="bg-[#1c1b1b] px-3 py-2 rounded">
                <div className="text-[11px] uppercase text-[#c8c6c5]">
                  {s.label}
                </div>
                <div className="text-xs font-semibold text-[#e5e2e1]">
                  {s.value}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="space-y-3 pt-2">
          <div className="flex items-baseline gap-2.5">
            <span className="font-display text-3xl font-bold text-[#ff5628] tabular-nums">
              {formatBDT(product.price)}
            </span>
            <span className="text-sm text-[#c8c6c5] line-through tabular-nums">
              {formatBDT(product.originalPrice)}
            </span>
          </div>

          <div className="flex flex-col sm:flex-row gap-2.5">
            <button
              type="button"
              onClick={onAdd}
              className={`flex-1 h-12 px-5 font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-[0_0_16px_rgba(255,86,40,0.3)] cursor-pointer whitespace-nowrap ${
                isAdded
                  ? 'bg-[#ffb4a1] text-[#2b0600]'
                  : 'bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600]'
              }`}
            >
              {isAdded ? (
                <>
                  <Check className="w-4 h-4" />
                  <span>Added to Bag!</span>
                </>
              ) : (
                <>
                  <ShoppingCart className="w-4 h-10" />
                  <span>Order Now · Cash On Delivery</span>
                </>
              )}
            </button>
            <Link
              href={`/products/${product.id}`}
              className="h-12 px-5 bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs font-semibold uppercase tracking-wider rounded-full flex items-center justify-center whitespace-nowrap"
            >
              Specs &amp; Sizing
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
