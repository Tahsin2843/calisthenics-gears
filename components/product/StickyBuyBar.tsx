'use client';

import { Zap } from 'lucide-react';
import { formatBDT } from '@/lib/catalog';

interface StickyBuyBarProps {
  total: number;
  totalOriginal: number;
  onOrder: () => void;
}

export default function StickyBuyBar({
  total,
  totalOriginal,
  onOrder,
}: StickyBuyBarProps) {
  return (
    <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 bg-[#0e0e0e]/95 backdrop-blur-xl border-t border-[#2a2a2a] shadow-[0_-2px_16px_rgba(0,0,0,0.65)]">
      <div className="max-w-md mx-auto h-[68px] px-4 flex items-center justify-between gap-4">
        <div className="leading-tight">
          <div className="font-display text-[10px] uppercase tracking-widest text-[#c8c6c5]">
            Total Sale Price
          </div>
          <div className="flex items-baseline gap-2">
            <span className="font-display text-2xl font-bold text-[#ff5628] tabular-nums">
              {formatBDT(total)}
            </span>
            {totalOriginal > total && (
              <span className="text-xs text-[#c8c6c5] line-through tabular-nums">
                {formatBDT(totalOriginal)}
              </span>
            )}
          </div>
        </div>
        <button
          type="button"
          onClick={onOrder}
          className="flex-1 h-12 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,86,40,0.4)] cursor-pointer whitespace-nowrap"
        >
          <Zap className="w-4 h-4 fill-current" />
          <span>Order Now</span>
        </button>
      </div>
    </div>
  );
}
