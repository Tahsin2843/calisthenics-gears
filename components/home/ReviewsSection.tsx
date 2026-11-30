import { Star, BadgeCheck } from 'lucide-react';
import { REVIEWS } from '@/lib/catalog';

export default function ReviewsSection() {
  return (
    <section
      id="reviews-section"
      className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-6 scroll-mt-16"
    >
      <div>
        <div className="flex items-center gap-2 mb-1.5">
          <span className="w-2 h-2 bg-[#ff5628] inline-block" />
          <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
            Real Feedback
          </span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
          Battle-Tested Reviews
        </h2>
        <p className="text-sm text-[#c8c6c5] mt-1">
          From athletes, lifters, and students all across Bangladesh.
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {REVIEWS.map((rev) => (
          <div
            key={rev.id}
            className="p-5 rounded-lg bg-[#201f1f] border border-[#2a2a2a] flex flex-col justify-between gap-4"
          >
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-0.5 text-[#ff5628]">
                  {Array.from({ length: rev.rating }).map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <div className="flex items-center gap-1 text-[#c8c6c5] font-display text-[11px] uppercase tracking-wider">
                  <BadgeCheck className="w-3.5 h-3.5 text-[#ff5628]" />
                  <span>Verified Buyer</span>
                </div>
              </div>
              <p className="text-sm sm:text-[15px] text-[#e5e2e1] italic leading-relaxed">
                &ldquo;{rev.quote}&rdquo;
              </p>
            </div>

            <div className="pt-3 border-t border-[#2a2a2a] flex items-center justify-between text-xs">
              <div>
                <div className="font-display text-sm uppercase text-[#e5e2e1] font-semibold">
                  {rev.name}
                </div>
                <div className="text-[#ffb4a1]">{rev.verifiedItem}</div>
              </div>
              <span className="text-[#c8c6c5]">{rev.location}</span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
