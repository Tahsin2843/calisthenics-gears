'use client';

import { BUNDLES } from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import KitCard from './KitCard';

export default function KitsSection() {
  const { addBundleToCart, addedFeedback } = useStore();

  return (
    <section
      id="combos-section"
      className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80 py-8 sm:py-12 scroll-mt-16"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 bg-[#ff5628] inline-block" />
            <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
              Maximum Value
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
            Home Workout Starter Kits
          </h2>
          <p className="text-sm text-[#c8c6c5] mt-1">
            Complete combos for maximum gains at massive savings.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
          {BUNDLES.map((bundle) => (
            <KitCard
              key={bundle.id}
              bundle={bundle}
              isAdded={!!addedFeedback[bundle.id]}
              onAdd={() => addBundleToCart(bundle)}
            />
          ))}
        </div>
      </div>
    </section>
  );
}
