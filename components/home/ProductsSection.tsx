'use client';

import { useState } from 'react';
import { PRODUCTS, ProductCategory } from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import FeaturedProductCard from './FeaturedProductCard';
import ProductCard from './ProductCard';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Bars & Rings',
  'Strength & Grip',
  'Mats & Bands',
];

export default function ProductsSection() {
  const { addProductToCart, addedFeedback } = useStore();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');

  const featuredProduct = PRODUCTS[0];
  const gridProducts = PRODUCTS.slice(1).filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );
  const showFeatured =
    activeCategory === 'All' || activeCategory === featuredProduct.category;

  return (
    <section
      id="products-grid"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-6 scroll-mt-16"
    >
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 bg-[#ff5628] inline-block" />
            <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
              Heavy Arsenal
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
            Shop Home Workout Gear
          </h2>
          <p className="text-sm text-[#c8c6c5] mt-1">
            Engineered for brutal home sessions. No gym needed.
          </p>
        </div>

        <div
          role="tablist"
          aria-label="Gear Categories"
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
        >
          {CATEGORIES.map((category) => {
            const active = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveCategory(category)}
                className={`px-3.5 h-9 rounded-lg font-display text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  active
                    ? 'bg-[#ff5628] text-[#2b0600] font-bold'
                    : 'bg-[#201f1f] text-[#c8c6c5] hover:text-[#e5e2e1] border border-[#2a2a2a]'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      </div>

      {showFeatured && (
        <FeaturedProductCard
          product={featuredProduct}
          isAdded={!!addedFeedback[featuredProduct.id]}
          onAdd={() => addProductToCart(featuredProduct, undefined, 1, false)}
        />
      )}

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
        {gridProducts.map((product) => (
          <ProductCard
            key={product.id}
            product={product}
            isAdded={!!addedFeedback[product.id]}
            onAdd={() => addProductToCart(product, undefined, 1, false)}
          />
        ))}
      </div>
    </section>
  );
}
