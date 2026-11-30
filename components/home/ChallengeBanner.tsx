'use client';

import { Award, Flame } from 'lucide-react';
import { useStore } from '@/components/StoreProvider';

export default function ChallengeBanner() {
  const { openChallenge, scrollToSection } = useStore();

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
      <div className="relative w-full rounded-lg bg-[#2a2a2a] border border-[#353534] p-6 sm:p-8 overflow-hidden shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
        <div className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full bg-[#ff5628]/10 blur-2xl pointer-events-none" />
        <div className="space-y-2 max-w-2xl relative z-10">
          <div className="flex items-center gap-2 text-[#ff5628]">
            <Award className="w-5 h-5" />
            <span className="font-display text-xs uppercase tracking-widest font-bold">
              Free Protocol Included
            </span>
          </div>
          <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#e5e2e1] leading-tight">
            Join The 30-Day Forge Challenge
          </h3>
          <p className="text-sm text-[#c8c6c5]">
            Order any home workout kit today and unlock our PDF calisthenics
            routine + Bengali muscle-building diet guide.
          </p>
        </div>

        <div className="flex flex-col sm:flex-row gap-3 shrink-0 relative z-10">
          <button
            type="button"
            onClick={openChallenge}
            className="h-12 px-5 bg-[#201f1f] hover:bg-[#1c1b1b] border border-[#5c4039] text-[#e5e2e1] font-display text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer whitespace-nowrap"
          >
            Preview 4-Week Plan
          </button>
          <button
            type="button"
            onClick={() => scrollToSection('combos-section')}
            className="h-12 px-6 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-[0_0_16px_rgba(255,86,40,0.35)] cursor-pointer whitespace-nowrap"
          >
            <Flame className="w-4 h-4 fill-current" />
            <span>Join The Challenge</span>
          </button>
        </div>
      </div>
    </section>
  );
}
