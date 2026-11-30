interface ProductTechSpecsProps {
  specs?: { label: string; value: string }[];
}

export default function ProductTechSpecs({ specs }: ProductTechSpecsProps) {
  if (!specs?.length) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
      <div>
        <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
          Tactical Hardware Data
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
          Technical Specifications
        </h2>
      </div>

      <div className="rounded-lg border border-[#2a2a2a] overflow-hidden max-w-3xl">
        {specs.map((spec, i) => {
          const isLoad = spec.label.toLowerCase().includes('load');
          return (
            <div
              key={spec.label}
              className={`grid grid-cols-[130px_1fr] sm:grid-cols-[200px_1fr] gap-3 px-4 py-3.5 items-center ${
                i % 2 === 0 ? 'bg-[#1c1b1b]' : 'bg-[#201f1f]'
              }`}
            >
              <span className="font-display text-[11px] uppercase tracking-wider text-[#c8c6c5] font-semibold">
                {spec.label}
              </span>
              <span
                className={`text-sm ${
                  isLoad ? 'text-[#ff5628] font-semibold' : 'text-[#e5e2e1]'
                }`}
              >
                {spec.value}
              </span>
            </div>
          );
        })}
      </div>
    </section>
  );
}
