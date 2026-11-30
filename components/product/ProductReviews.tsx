import { Star, BadgeCheck } from 'lucide-react';
import type { ReviewItem } from '@/lib/catalog';

interface ProductReviewsProps {
  rating: number;
  reviewCount: number;
  reviews: ReviewItem[];
}

export default function ProductReviews({
  rating,
  reviewCount,
  reviews,
}: ProductReviewsProps) {
  if (!reviews.length) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
      <div className="flex flex-col sm:flex-row sm:items-end sm:justify-between gap-4">
        <div>
          <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
            Verified Buyers
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
            What Athletes Say
          </h2>
        </div>

        <div className="flex items-center gap-3">
          <span className="font-display text-5xl font-bold text-[#ff5628] tabular-nums leading-none">
            {rating.toFixed(1)}
          </span>
          <div className="space-y-1">
            <div
              className="flex items-center gap-0.5 text-[#ff5628]"
              role="img"
              aria-label={`${rating} out of 5 stars`}
            >
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-4 h-4 ${
                    i < Math.round(rating) ? 'fill-current' : 'opacity-30'
                  }`}
                />
              ))}
            </div>
            <div className="text-xs text-[#c8c6c5] tabular-nums">
              Based on {reviewCount} reviews
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3 sm:gap-4">
        {reviews.map((r) => (
          <figure
            key={r.id}
            className="p-5 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col gap-3"
          >
            <div className="flex items-center gap-0.5 text-[#ff5628]">
              {Array.from({ length: 5 }).map((_, i) => (
                <Star
                  key={i}
                  className={`w-3.5 h-3.5 ${
                    i < r.rating ? 'fill-current' : 'opacity-30'
                  }`}
                />
              ))}
            </div>
            <blockquote className="text-sm text-[#e5e2e1] leading-relaxed flex-1">
              {r.quote}
            </blockquote>
            <figcaption className="pt-3 border-t border-[#2a2a2a] space-y-1">
              <div className="flex items-center justify-between gap-2">
                <span className="font-display text-base uppercase text-[#e5e2e1] font-semibold">
                  {r.name}
                </span>
                <span className="flex items-center gap-1 text-[11px] text-[#ffb4a1]">
                  <BadgeCheck className="w-3.5 h-3.5" />
                  Verified
                </span>
              </div>
              <div className="text-xs text-[#c8c6c5]">{r.location}</div>
              <div className="text-xs text-[#c8c6c5]">
                Bought: {r.verifiedItem}
              </div>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}
