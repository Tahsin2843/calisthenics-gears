'use client';

import { motion } from 'motion/react';
import { Zap, ArrowRight } from 'lucide-react';
import { HERO_IMAGE_URL } from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import SafeProductImage from '@/components/SafeProductImage';

export default function HeroSection() {
  const { scrollToSection } = useStore();

  return (
    <section className="relative w-full overflow-hidden bg-[#0e0e0e]">
      <div className="relative w-full h-[500px] sm:h-[540px] lg:h-[600px]">
        <SafeProductImage
          src={HERO_IMAGE_URL}
          alt="Bangladeshi calisthenics athlete performing strict pull-ups on industrial steel wall rig"
          title="Forge Nation Home Calisthenics"
          priority
          sizes="100vw"
          className="object-cover object-top opacity-60"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-[#131313]/65 to-transparent" />
        <div className="absolute inset-0 bg-gradient-to-r from-[#131313]/95 via-[#131313]/45 to-transparent" />

        <div className="relative z-10 h-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col justify-end pb-8 sm:pb-12">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
            className="max-w-xl"
          >
            <div className="inline-flex items-center gap-1.5 text-xs font-display uppercase tracking-widest text-[#ffb4a1] mb-3">
              <Zap className="w-4 h-4 text-[#ff5628] fill-current" />
              <span>5,000+ Athletes Trained in Bangladesh</span>
            </div>

            <h1 className="font-display text-[42px] sm:text-5xl lg:text-6xl uppercase tracking-tight text-[#e5e2e1] leading-[1.02] font-bold mb-3 [text-wrap:balance]">
              BUILD YOUR BODY.{' '}
              <span className="text-[#ff5628]">AT HOME.</span>
            </h1>

            <p className="text-[15px] sm:text-base text-[#c8c6c5] max-w-md mb-6 leading-relaxed">
              No gym. No excuses. Heavy-duty calisthenics &amp; bodyweight gear
              engineered for raw results, delivered direct to your door.
            </p>

            <div className="flex flex-row items-center gap-2.5 sm:gap-3 w-full max-w-md">
              <button
                type="button"
                onClick={() => scrollToSection('products-grid')}
                className="flex-1 h-12 px-4 sm:px-6 flex items-center justify-center gap-1.5 sm:gap-2 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full shadow-[0_0_20px_rgba(255,86,40,0.4)] active:scale-[0.98] transition-all cursor-pointer whitespace-nowrap"
              >
                <span>Shop Now</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('combos-section')}
                className="flex-1 h-12 px-4 sm:px-6 flex items-center justify-center bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] hover:text-[#ffb4a1] font-display text-sm font-bold uppercase tracking-wider rounded-full active:scale-[0.98] transition-colors cursor-pointer whitespace-nowrap"
              >
                <span>View Combos</span>
              </button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
