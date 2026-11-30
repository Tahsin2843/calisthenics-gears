'use client';

import { Play, Eye } from 'lucide-react';
import { COMMUNITY_REELS } from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import SafeProductImage from '@/components/SafeProductImage';

export default function ReelsSection() {
  const { openReel } = useStore();

  return (
    <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80 py-8 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
        <div>
          <div className="flex items-center gap-2 mb-1.5">
            <span className="w-2 h-2 bg-[#ff5628] inline-block" />
            <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
              Community Action
            </span>
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
            Real Athletes. Real Results.
          </h2>
          <p className="text-sm text-[#c8c6c5] mt-1">
            Tag @ForgeNationBD on Reels &amp; TikTok to get featured. Tap any clip to inspect their setup.
          </p>
        </div>

        <div className="grid grid-cols-3 gap-2.5 sm:gap-5 max-w-4xl">
          {COMMUNITY_REELS.map((reel) => (
            <button
              key={reel.id}
              type="button"
              onClick={() => openReel(reel)}
              className="relative rounded-lg overflow-hidden aspect-[9/16] bg-[#353534] group cursor-pointer text-left"
            >
              <SafeProductImage
                src={reel.image}
                alt={reel.imageAlt}
                title={reel.handle}
                sizes="(max-width: 768px) 33vw, 280px"
                className="object-cover group-hover:scale-105 transition-transform duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/95 via-transparent to-[#131313]/25" />
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-10 h-10 rounded-full bg-[#ff5628]/85 group-hover:bg-[#ff5628] flex items-center justify-center text-[#2b0600] shadow-lg transition-transform group-hover:scale-110">
                  <Play className="w-5 h-5 fill-current ml-0.5" />
                </div>
              </div>
              <div className="absolute bottom-2.5 left-2.5 right-2.5">
                <div className="font-display text-[11px] text-[#e5e2e1] font-semibold flex items-center gap-1 tabular-nums">
                  <Eye className="w-3.5 h-3.5 text-[#ff5628]" />
                  <span>{reel.views}</span>
                </div>
                <div className="text-xs text-[#c8c6c5] truncate">{reel.handle}</div>
              </div>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
