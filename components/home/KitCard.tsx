'use client';

import Link from 'next/link';
import { Star, CheckCircle2, ArrowRight } from 'lucide-react';
import { BundleKit, formatBDT } from '@/lib/catalog';
import SafeProductImage from '@/components/SafeProductImage';

interface KitCardProps {
  bundle: BundleKit;
  isAdded: boolean;
  onAdd: () => void;
}

export default function KitCard({ bundle, isAdded, onAdd }: KitCardProps) {
  return (
    <div
      className={`rounded-lg overflow-hidden flex flex-col border bg-[#201f1f] ${
        bundle.highlighted
          ? 'border-[#ff5628]/70 shadow-[0_0_28px_rgba(255,86,40,0.18)]'
          : 'border-[#2a2a2a]'
      }`}
    >
      <Link
        href={`/combos/${bundle.id}`}
        aria-label={`View ${bundle.name} details`}
        className="flex flex-col flex-1 group"
      >
        {/* Kit image with badges on top */}
        <div className="relative w-full h-48 sm:h-56 bg-[#0e0e0e] overflow-hidden">
          <SafeProductImage
            src={bundle.image}
            alt={`${bundle.name} contents`}
            title={bundle.name}
            sizes="(max-width: 1024px) 100vw, 33vw"
            className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#201f1f] via-transparent to-black/30" />

          <span
            className={`absolute top-3 left-3 px-2.5 py-1 rounded font-display text-[11px] uppercase tracking-wider font-bold flex items-center gap-1 ${
              bundle.highlighted
                ? 'bg-[#ff5628] text-[#2b0600]'
                : 'bg-[#131313]/90 text-[#e4e2e1]'
            }`}
          >
            {bundle.highlighted && <Star className="w-3 h-3 fill-current" />}
            <span>{bundle.tierLabel}</span>
          </span>
          <span className="absolute top-3 right-3 px-2.5 py-1 rounded bg-[#131313]/90 font-display text-[11px] uppercase font-bold tracking-wider text-[#ff5628] tabular-nums">
            SAVE {formatBDT(bundle.savings)}
          </span>
        </div>

        {/* Kit details */}
        <div className="p-5 sm:p-6 space-y-4 flex-1">
          <div>
            <h3 className="font-display text-xl sm:text-2xl font-bold uppercase text-[#e5e2e1] group-hover:text-[#ff5628] transition-colors">
              {bundle.name}
            </h3>
            <p className="text-sm text-[#c8c6c5] mt-1">{bundle.tagline}</p>
          </div>

          <div className="space-y-2 py-1">
            {bundle.items.map((itemText) => (
              <div
                key={itemText}
                className="flex items-center gap-2 text-sm text-[#e5e2e1]"
              >
                <CheckCircle2 className="w-4 h-4 text-[#ff5628] shrink-0" />
                <span>{itemText}</span>
              </div>
            ))}
          </div>

          <div className="flex items-center gap-1 text-xs font-display uppercase tracking-wider text-[#ffb4a1] group-hover:text-[#ff5628] transition-colors">
            <span>View kit details</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>
      </Link>

      {/* Price + quick add */}
      <div className="flex items-center justify-between gap-3 px-5 sm:px-6 py-4 border-t border-[#353534]">
        <div className="flex items-baseline gap-2">
          <span className="font-display text-2xl font-bold text-[#ff5628] tabular-nums">
            {formatBDT(bundle.price)}
          </span>
          <span className="text-xs text-[#c8c6c5] line-through tabular-nums">
            {formatBDT(bundle.originalPrice)}
          </span>
        </div>

        <button
          type="button"
          onClick={onAdd}
          className={`h-11 px-5 font-display text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap ${
            isAdded
              ? 'bg-[#ffb4a1] text-[#2b0600]'
              : bundle.highlighted
                ? 'bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] shadow-[0_0_16px_rgba(255,86,40,0.4)]'
                : 'bg-[#2a2a2a] hover:bg-[#ff5628] text-[#e5e2e1] hover:text-[#2b0600]'
          }`}
        >
          {isAdded ? 'Added!' : bundle.highlighted ? 'Order Combo' : 'Claim Kit'}
        </button>
      </div>
    </div>
  );
}
