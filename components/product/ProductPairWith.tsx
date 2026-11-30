'use client';

import Link from 'next/link';
import { ShoppingCart, Plus, Check } from 'lucide-react';
import { Product, formatBDT } from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import SafeProductImage from '@/components/SafeProductImage';

interface ProductPairWithProps {
  products: Product[];
}

export default function ProductPairWith({ products }: ProductPairWithProps) {
  const { addProductToCart, addedFeedback, openCart } = useStore();

  if (!products.length) return null;

  const total = products.reduce((sum, p) => sum + p.price, 0);

  const addAll = () => {
    products.forEach((p) => addProductToCart(p, undefined, 1, false));
    openCart();
  };

  return (
    <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
        <div>
          <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
            Frequently Bought Together
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
            Pair With Compatible Gear
          </h2>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-3">
          {products.map((p) => {
            const isAdded = !!addedFeedback[p.id];
            return (
              <div
                key={p.id}
                className="p-3 rounded-lg bg-[#201f1f] border border-[#2a2a2a] flex items-center gap-3"
              >
                <Link
                  href={`/products/${p.id}`}
                  aria-label={`View ${p.name}`}
                  className="relative w-16 h-16 shrink-0 rounded bg-[#0e0e0e] overflow-hidden"
                >
                  <SafeProductImage
                    src={p.image}
                    alt={p.imageAlt}
                    title={p.name}
                    sizes="64px"
                    className="object-cover"
                  />
                </Link>

                <div className="flex-1 min-w-0">
                  <Link href={`/products/${p.id}`} className="block">
                    <h3 className="font-display text-base uppercase text-[#e5e2e1] font-semibold leading-tight hover:text-[#ff5628] transition-colors">
                      {p.name}
                    </h3>
                  </Link>
                  <div className="text-xs text-[#c8c6c5] truncate">{p.tagline}</div>
                  <div className="font-display text-base font-bold text-[#ff5628] tabular-nums">
                    {formatBDT(p.price)}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => addProductToCart(p, undefined, 1, false)}
                  className={`h-9 px-3.5 rounded-full font-display text-[11px] font-bold uppercase tracking-wider flex items-center gap-1 shrink-0 cursor-pointer transition-colors ${
                    isAdded
                      ? 'bg-[#ffb4a1] text-[#2b0600]'
                      : 'bg-[#2a2a2a] hover:bg-[#ff5628] text-[#e5e2e1] hover:text-[#2b0600]'
                  }`}
                >
                  {isAdded ? (
                    <>
                      <Check className="w-3.5 h-3.5" />
                      <span>Added</span>
                    </>
                  ) : (
                    <>
                      <span>Add</span>
                      <Plus className="w-3.5 h-3.5" />
                    </>
                  )}
                </button>
              </div>
            );
          })}
        </div>

        {products.length > 1 && (
          <button
            type="button"
            onClick={addAll}
            className="w-full lg:w-auto lg:self-start h-12 px-6 rounded-full bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs font-bold uppercase tracking-wider flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <ShoppingCart className="w-4 h-4 text-[#ff5628]" />
            <span>
              Add all {products.length} accessories · {formatBDT(total)}
            </span>
          </button>
        )}
      </div>
    </section>
  );
}
