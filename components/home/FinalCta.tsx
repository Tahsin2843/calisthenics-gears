'use client';

import { ShieldCheck, Zap } from 'lucide-react';
import { useStore } from '@/components/StoreProvider';

export default function FinalCta() {
  const { scrollToSection } = useStore();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-8">
      <div className="w-full rounded-lg bg-[#2a2a2a] border border-[#353534] p-7 sm:p-10 text-center flex flex-col items-center gap-3 shadow-2xl">
        <div className="w-12 h-12 rounded bg-[#ff5628]/20 flex items-center justify-center text-[#ff5628] mb-1">
          <ShieldCheck className="w-7 h-7" />
        </div>
        <h3 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
          Start Your Home Gym Today
        </h3>
        <p className="text-sm sm:text-base text-[#c8c6c5] max-w-md">
          Don&apos;t wait for next month. Claim your heavy setup today with Cash
          on Delivery &amp; free delivery all over Bangladesh.
        </p>
        <button
          type="button"
          onClick={() => scrollToSection('products-grid')}
          className="h-12 px-8 mt-2 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-95 transition-all shadow-[0_0_20px_rgba(255,86,40,0.4)] cursor-pointer whitespace-nowrap"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Shop Home Workout Gear Now</span>
        </button>
      </div>
    </section>
  );
}
