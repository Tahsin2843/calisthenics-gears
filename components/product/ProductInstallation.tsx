import { Info } from 'lucide-react';
import type { InstallStep } from '@/lib/catalog';
import SafeProductImage from '@/components/SafeProductImage';

interface ProductInstallationProps {
  installation?: { steps: InstallStep[]; notice: string };
}

export default function ProductInstallation({
  installation,
}: ProductInstallationProps) {
  if (!installation?.steps.length) return null;

  return (
    <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
        <div>
          <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
            Rapid Deployment
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
            {installation.steps.length}-Step Rapid Installation
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 sm:gap-5">
          {installation.steps.map((step, i) => {
            const num = String(i + 1).padStart(2, '0');
            return (
              <div
                key={step.title}
                className="rounded-lg bg-[#201f1f] border border-[#2a2a2a] overflow-hidden flex flex-col"
              >
                <div className="relative w-full aspect-[16/10] bg-[#0e0e0e]">
                  <SafeProductImage
                    src={step.image}
                    alt={step.imageAlt}
                    title={step.title}
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded bg-[#ff5628] text-[#2b0600] font-display text-[11px] font-bold uppercase tracking-wider">
                    Step {num}
                  </span>
                </div>
                <div className="p-4 space-y-1">
                  <h3 className="font-display text-lg uppercase text-[#e5e2e1] font-semibold">
                    {num}. {step.title}
                  </h3>
                  <p className="text-sm text-[#c8c6c5] leading-snug">
                    {step.desc}
                  </p>
                </div>
              </div>
            );
          })}
        </div>

        {installation.notice && (
          <div className="p-4 rounded-lg bg-[#201f1f] border border-[#2a2a2a] flex items-start gap-3">
            <Info className="w-5 h-5 text-[#ff5628] shrink-0 mt-0.5" />
            <div className="space-y-1">
              <div className="font-display text-xs uppercase tracking-wider text-[#e5e2e1] font-bold">
                Compatibility Notice
              </div>
              <p className="text-sm text-[#c8c6c5] leading-relaxed">
                {installation.notice}
              </p>
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
