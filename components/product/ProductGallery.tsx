'use client';

import { useRef, useState } from 'react';
import type { StaticImageData } from 'next/image';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import SafeProductImage from '@/components/SafeProductImage';

export interface GallerySlide {
  src: string | StaticImageData;
  alt: string;
}

interface ProductGalleryProps {
  slides: GallerySlide[];
  badges?: string[];
  title: string;
}

export default function ProductGallery({
  slides,
  badges = [],
  title,
}: ProductGalleryProps) {
  const [index, setIndex] = useState(0);
  const touchStartX = useRef<number | null>(null);
  const count = slides.length;
  const current = slides[index];

  const go = (next: number) => setIndex((next + count) % count);

  return (
    <div className="space-y-3">
      {/* Main image */}
      <div
        className="relative w-full aspect-[4/3] lg:aspect-square rounded-lg bg-[#0e0e0e] border border-[#2a2a2a] overflow-hidden"
        onTouchStart={(e) => {
          touchStartX.current = e.touches[0].clientX;
        }}
        onTouchEnd={(e) => {
          if (touchStartX.current === null || count < 2) return;
          const delta = e.changedTouches[0].clientX - touchStartX.current;
          if (Math.abs(delta) > 40) go(delta < 0 ? index + 1 : index - 1);
          touchStartX.current = null;
        }}
      >
        {/* key resets the image fallback when the slide changes */}
        <SafeProductImage
          key={`${index}`}
          src={current.src}
          alt={current.alt}
          title={title}
          priority={index === 0}
          sizes="(max-width: 1024px) 100vw, 50vw"
          className="object-cover"
        />

        {badges.length > 0 && (
          <div className="absolute top-3 left-3 flex flex-col items-start gap-1.5">
            {badges.map((badge, i) => (
              <span
                key={badge}
                className={`px-2.5 py-1 rounded font-display text-[11px] font-bold uppercase tracking-wider ${
                  i === 0
                    ? 'bg-[#ff5628] text-[#2b0600]'
                    : 'bg-[#131313]/90 text-[#e5e2e1]'
                }`}
              >
                {badge}
              </span>
            ))}
          </div>
        )}

        {count > 1 && (
          <>
            <button
              type="button"
              aria-label="Previous image"
              onClick={() => go(index - 1)}
              className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#131313]/80 hover:bg-[#131313] text-[#e5e2e1] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              type="button"
              aria-label="Next image"
              onClick={() => go(index + 1)}
              className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-[#131313]/80 hover:bg-[#131313] text-[#e5e2e1] flex items-center justify-center cursor-pointer transition-colors"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
            <span className="absolute bottom-3 right-3 px-2 py-0.5 rounded bg-[#131313]/80 font-display text-[11px] text-[#e5e2e1] tabular-nums">
              {index + 1} / {count}
            </span>
          </>
        )}
      </div>

      {/* Thumbnails */}
      {count > 1 && (
        <div className="flex gap-2 overflow-x-auto no-scrollbar pb-1">
          {slides.map((slide, i) => (
            <button
              key={`${i}-${slide.alt}`}
              type="button"
              aria-label={`Show image ${i + 1}`}
              aria-current={i === index}
              onClick={() => setIndex(i)}
              className={`relative w-16 h-16 sm:w-20 sm:h-20 shrink-0 rounded-md overflow-hidden bg-[#0e0e0e] border-2 cursor-pointer transition-colors ${
                i === index
                  ? 'border-[#ff5628]'
                  : 'border-[#2a2a2a] hover:border-[#5c4039]'
              }`}
            >
              <SafeProductImage
                src={slide.src}
                alt={slide.alt}
                title={`${i + 1}`}
                sizes="80px"
                className="object-cover"
              />
            </button>
          ))}
        </div>
      )}
    </div>
  );
}
