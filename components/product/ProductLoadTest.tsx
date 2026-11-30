import { CheckCircle2 } from 'lucide-react';
import type { ProductLoadTest, ProductLockSystem } from '@/lib/catalog';
import SafeProductImage from '@/components/SafeProductImage';

interface ProductLoadTestProps {
  loadTest?: ProductLoadTest;
  lockSystem?: ProductLockSystem;
}

export default function ProductLoadTestSection({
  loadTest,
  lockSystem,
}: ProductLoadTestProps) {
  if (!loadTest && !lockSystem) return null;

  return (
    <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
        {loadTest && (
          <div>
            <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
              {loadTest.eyebrow}
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
              {loadTest.title}
            </h2>
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5 items-stretch">
          {/* Load test card */}
          {loadTest && (
            <div className="rounded-lg bg-[#201f1f] border border-[#2a2a2a] overflow-hidden flex flex-col">
              <div className="relative w-full aspect-[4/3] bg-[#0e0e0e]">
                <SafeProductImage
                  src={loadTest.image}
                  alt={loadTest.imageAlt}
                  title={loadTest.title}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#131313]/90 text-[#ffb4a1] font-display text-[10px] font-bold uppercase tracking-wider">
                  {loadTest.caption}
                </span>
              </div>
              <div className="p-5 space-y-3 flex-1">
                <h3 className="font-display text-xl uppercase text-[#e5e2e1] font-semibold">
                  {loadTest.bulletsTitle}
                </h3>
                <ul className="space-y-2.5">
                  {loadTest.bullets.map((bullet) => (
                    <li
                      key={bullet}
                      className="flex items-start gap-2.5 text-sm text-[#e5e2e1]"
                    >
                      <CheckCircle2 className="w-4 h-4 text-[#ff5628] shrink-0 mt-0.5" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          )}

          {/* Lock system card */}
          {lockSystem && (
            <div className="rounded-lg bg-[#201f1f] border border-[#2a2a2a] overflow-hidden flex flex-col">
              <div className="relative w-full aspect-[4/3] bg-[#0e0e0e]">
                <SafeProductImage
                  src={lockSystem.image}
                  alt={lockSystem.imageAlt}
                  title={lockSystem.title}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover"
                />
              </div>
              <div className="p-5 space-y-3 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <span className="px-2 py-1 rounded bg-[#ff5628] text-[#2b0600] font-display text-[10px] font-bold uppercase tracking-wider">
                    {lockSystem.tag}
                  </span>
                  <span className="font-display text-[10px] uppercase tracking-widest text-[#c8c6c5]">
                    {lockSystem.label}
                  </span>
                </div>
                <h3 className="font-display text-xl uppercase text-[#e5e2e1] font-semibold">
                  {lockSystem.title}
                </h3>
                <p className="text-sm text-[#c8c6c5] leading-relaxed">
                  {lockSystem.description}
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
