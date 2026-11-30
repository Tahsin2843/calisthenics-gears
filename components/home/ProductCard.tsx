'use client';

import Link from 'next/link';
import { Star, Check } from 'lucide-react';
import { Product, formatBDT } from '@/lib/catalog';
import SafeProductImage from '@/components/SafeProductImage';

interface ProductCardProps {
  product: Product;
  isAdded: boolean;
  onAdd: () => void;
}

export default function ProductCard({ product, isAdded, onAdd }: ProductCardProps) {
  return (
    <div className="flex flex-col rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] overflow-hidden group hover:-translate-y-0.5 transition-transform duration-200">
      <Link
        href={`/products/${product.id}`}
        aria-label={`View ${product.name}`}
        className="relative block w-full aspect-[4/3] bg-[#0e0e0e] overflow-hidden"
      >
        <SafeProductImage
          src={product.image}
          alt={product.imageAlt}
          title={product.name}
          sizes="(max-width: 1024px) 50vw, 25vw"
          className="object-cover group-hover:scale-105 transition-transform duration-300"
        />
        <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#131313]/90 text-[#ff5628] font-display text-[11px] font-bold uppercase rounded">
          {product.discountLabel}
        </div>
      </Link>

      <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between bg-[#201f1f]">
        <div>
          <div className="flex items-center justify-between gap-1 mb-1">
            <div className="flex items-center gap-1">
              <Star className="w-3.5 h-3.5 text-[#ff5628] fill-current" />
              <span className="font-display text-xs text-[#e5e2e1] tabular-nums">
                {product.rating}
              </span>
            </div>
            <span className="text-[11px] text-[#c8c6c5] truncate">
              {product.tagline}
            </span>
          </div>
          <Link href={`/products/${product.id}`} className="block">
            <h4 className="font-display text-base sm:text-lg leading-tight uppercase text-[#e5e2e1] group-hover:text-[#ff5628] transition-colors line-clamp-2">
              {product.name}
            </h4>
          </Link>
        </div>

        <div className="mt-3 pt-2 border-t border-[#2a2a2a]/60">
          <div className="flex items-baseline gap-1.5 mb-2.5">
            <span className="font-display text-xl font-bold text-[#ff5628] tabular-nums">
              {formatBDT(product.price)}
            </span>
            <span className="text-xs text-[#c8c6c5] line-through tabular-nums">
              {formatBDT(product.originalPrice)}
            </span>
          </div>
          <button
            type="button"
            onClick={onAdd}
            className={`w-full h-10 font-display text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
              isAdded
                ? 'bg-[#ffb4a1] text-[#2b0600]'
                : 'bg-[#2a2a2a] hover:bg-[#ff5628] text-[#e5e2e1] hover:text-[#2b0600]'
            }`}
          >
            {isAdded ? (
              <>
                <Check className="w-3.5 h-3.5" />
                <span>Added to Bag!</span>
              </>
            ) : (
              <span>Order Now</span>
            )}
          </button>
        </div>
      </div>
    </div>
  );
}
