import type { ProductExercise } from '@/lib/catalog';
import SafeProductImage from '@/components/SafeProductImage';

interface ProductExercisesProps {
  exercises?: ProductExercise[];
}

export default function ProductExercises({ exercises }: ProductExercisesProps) {
  if (!exercises?.length) return null;

  return (
    <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-5">
      <div>
        <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
          Versatile Biomechanics
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
          Train Every Angle
        </h2>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        {exercises.map((ex) => (
          <div
            key={ex.title}
            className="rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] overflow-hidden"
          >
            <div className="relative w-full aspect-[4/3] bg-[#0e0e0e]">
              <SafeProductImage
                src={ex.image}
                alt={ex.imageAlt}
                title={ex.title}
                sizes="(max-width: 1024px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="p-3 sm:p-4 space-y-1">
              <h3 className="font-display text-base sm:text-lg uppercase text-[#e5e2e1] font-semibold leading-tight">
                {ex.title}
              </h3>
              <p className="font-display text-[10px] sm:text-[11px] uppercase tracking-wider text-[#ffb4a1]">
                {ex.target}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
