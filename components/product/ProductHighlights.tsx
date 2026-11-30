import { Weight, Ban, Ruler, Hand, Timer, type LucideIcon } from 'lucide-react';
import type { HighlightIcon, ProductHighlight } from '@/lib/catalog';

const ICONS: Record<HighlightIcon, LucideIcon> = {
  load: Weight,
  'no-drill': Ban,
  fit: Ruler,
  grip: Hand,
  mount: Timer,
};

interface ProductHighlightsProps {
  highlights?: ProductHighlight[];
}

export default function ProductHighlights({ highlights }: ProductHighlightsProps) {
  if (!highlights?.length) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
      <div>
        <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
          Engineered Advantages
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
          Why Athletes Choose Forge Nation
        </h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
        {highlights.map((item) => {
          const Icon = ICONS[item.icon];
          return (
            <div
              key={item.title}
              className="p-4 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex items-start gap-3.5"
            >
              <div className="w-10 h-10 rounded bg-[#ff5628]/15 flex items-center justify-center text-[#ff5628] shrink-0">
                <Icon className="w-5 h-5" />
              </div>
              <div className="min-w-0">
                <h3 className="font-display text-base uppercase text-[#e5e2e1] font-semibold leading-tight">
                  {item.title}
                </h3>
                <p className="text-sm text-[#c8c6c5] leading-snug mt-1">
                  {item.desc}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
