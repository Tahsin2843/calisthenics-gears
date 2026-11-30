'use client';

import { useState } from 'react';
import {
  Star,
  Minus,
  Plus,
  ShieldCheck,
  Truck,
  Banknote,
  RefreshCw,
  Wallet,
  Zap,
  Check,
} from 'lucide-react';
import {
  Product,
  BundleKit,
  DELIVERY_INFO,
  formatBDT,
} from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import ProductGallery, { GallerySlide } from './ProductGallery';
import StickyBuyBar from './StickyBuyBar';

type PurchaseOption = 'single' | 'kit';

interface ProductPurchaseProps {
  product: Product;
  kit?: BundleKit;
}

const TRUST_ITEMS = [
  { icon: Truck, label: '24-48h Dhaka' },
  { icon: Banknote, label: 'Cash on Del.' },
  { icon: RefreshCw, label: '7-Day Swap' },
  { icon: Wallet, label: 'bKash/Nagad' },
];

export default function ProductPurchase({ product, kit }: ProductPurchaseProps) {
  const { addProductToCart, addBundleToCart } = useStore();

  const [option, setOption] = useState<PurchaseOption>('single');
  const [variant, setVariant] = useState(product.variants[0]);
  const [quantity, setQuantity] = useState(1);

  const isKit = option === 'kit' && !!kit;
  const unitPrice = isKit ? kit!.price : product.price;
  const unitOriginal = isKit ? kit!.originalPrice : product.originalPrice;
  const total = unitPrice * quantity;
  const totalOriginal = unitOriginal * quantity;
  const discountLabel = isKit
    ? `${Math.round((kit!.savings / kit!.originalPrice) * 100)}% OFF`
    : product.discountLabel;

  const slides: GallerySlide[] = product.gallery?.length
    ? product.gallery
    : [{ src: product.image, alt: product.imageAlt }];

  const handleOrder = () => {
    if (isKit) {
      addBundleToCart(kit!, quantity);
    } else {
      addProductToCart(product, variant, quantity, true);
    }
  };

  return (
    <>
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 lg:gap-10 items-start">
        {/* Gallery */}
        <div className="lg:sticky lg:top-20">
          <ProductGallery
            slides={slides}
            badges={product.badges}
            title={product.name}
          />
        </div>

        {/* Buy box */}
        <div className="space-y-4">
          <div className="flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <div className="flex items-center gap-0.5 text-[#ff5628]">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-current" />
                ))}
              </div>
              <span className="font-display text-sm font-semibold text-[#e5e2e1] tabular-nums">
                {product.rating}
              </span>
              <span className="text-xs text-[#c8c6c5] tabular-nums">
                ({product.reviewCount} reviews)
              </span>
            </div>
            <span className="font-display text-[11px] uppercase tracking-widest text-[#ffb4a1]">
              {product.category}
            </span>
          </div>

          <h1 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
            {product.name}
          </h1>
          <p className="text-sm sm:text-[15px] text-[#c8c6c5] leading-relaxed">
            {product.description}
          </p>

          {/* Price box */}
          <div className="p-4 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] space-y-3">
            <div className="flex items-center gap-3 flex-wrap">
              <span className="font-display text-4xl font-bold text-[#ff5628] tabular-nums">
                {formatBDT(unitPrice)}
              </span>
              <span className="text-sm text-[#c8c6c5] line-through tabular-nums">
                {formatBDT(unitOriginal)}
              </span>
              <span className="px-2 py-0.5 rounded bg-[#ff5628] text-[#2b0600] font-display text-xs font-bold uppercase tabular-nums">
                {discountLabel}
              </span>
            </div>
            <div className="flex items-center gap-2 text-xs text-[#c8c6c5] pt-3 border-t border-[#2a2a2a]">
              <Truck className="w-4 h-4 text-[#ff5628] shrink-0" />
              <span>{DELIVERY_INFO.priceNote}</span>
            </div>
          </div>

          {/* Choose option (only when a kit exists for this product) */}
          {kit && (
            <div className="space-y-2">
              <div className="font-display text-xs uppercase tracking-widest text-[#c8c6c5]">
                Choose Your Protocol:
              </div>
              <div role="radiogroup" aria-label="Purchase option" className="space-y-2.5">
                {/* Single */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={option === 'single'}
                  onClick={() => setOption('single')}
                  className={`w-full p-3.5 rounded-lg border flex items-center gap-3 text-left cursor-pointer transition-colors ${
                    option === 'single'
                      ? 'border-[#ff5628] bg-[#ff5628]/10'
                      : 'border-[#2a2a2a] bg-[#1c1b1b] hover:border-[#5c4039]'
                  }`}
                >
                  <span
                    className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                      option === 'single' ? 'border-[#ff5628]' : 'border-[#c8c6c5]'
                    }`}
                  >
                    {option === 'single' && (
                      <span className="w-2 h-2 rounded-full bg-[#ff5628]" />
                    )}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-base uppercase text-[#e5e2e1]">
                      Single Item
                    </span>
                    <span className="block text-xs text-[#c8c6c5] truncate">
                      {product.name}
                    </span>
                  </span>
                  <span className="font-display text-lg font-bold text-[#e5e2e1] tabular-nums">
                    {formatBDT(product.price)}
                  </span>
                </button>

                {/* Kit */}
                <button
                  type="button"
                  role="radio"
                  aria-checked={option === 'kit'}
                  onClick={() => setOption('kit')}
                  className={`relative w-full p-3.5 pt-5 rounded-lg border flex items-center gap-3 text-left cursor-pointer transition-colors ${
                    option === 'kit'
                      ? 'border-[#ff5628] bg-[#ff5628]/10'
                      : 'border-[#2a2a2a] bg-[#1c1b1b] hover:border-[#5c4039]'
                  }`}
                >
                  <span className="absolute top-0 right-3 -translate-y-1/2 px-2 py-0.5 rounded bg-[#ff5628] text-[#2b0600] font-display text-[10px] font-bold uppercase tracking-wider">
                    Best Value Deal
                  </span>
                  <span
                    className={`w-4 h-4 rounded-full border-2 shrink-0 flex items-center justify-center ${
                      option === 'kit' ? 'border-[#ff5628]' : 'border-[#c8c6c5]'
                    }`}
                  >
                    {option === 'kit' && (
                      <span className="w-2 h-2 rounded-full bg-[#ff5628]" />
                    )}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-base uppercase text-[#ff5628]">
                      {kit.name}
                    </span>
                    <span className="block text-xs text-[#c8c6c5]">
                      Includes {kit.items.join(' + ')}
                    </span>
                  </span>
                  <span className="text-right shrink-0">
                    <span className="block font-display text-lg font-bold text-[#ff5628] tabular-nums">
                      {formatBDT(kit.price)}
                    </span>
                    <span className="block text-[11px] text-[#c8c6c5] line-through tabular-nums">
                      {formatBDT(kit.originalPrice)}
                    </span>
                  </span>
                </button>
              </div>
            </div>
          )}

          {/* Variant chips (single item only) */}
          {!isKit && product.variants.length > 1 && (
            <div className="space-y-2">
              <div className="font-display text-xs uppercase tracking-widest text-[#c8c6c5]">
                Select Specification
              </div>
              <div className="flex flex-wrap gap-2">
                {product.variants.map((v) => {
                  const selected = variant === v;
                  return (
                    <button
                      key={v}
                      type="button"
                      onClick={() => setVariant(v)}
                      className={`px-3 py-2 rounded text-xs font-medium border cursor-pointer transition-colors ${
                        selected
                          ? 'bg-[#ff5628]/15 border-[#ff5628] text-[#e5e2e1]'
                          : 'bg-[#1c1b1b] border-[#2a2a2a] text-[#c8c6c5] hover:border-[#5c4039]'
                      }`}
                    >
                      {selected && (
                        <Check className="w-3 h-3 inline mr-1 text-[#ff5628]" />
                      )}
                      {v}
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* Quantity + Order */}
          <div className="flex items-center gap-3">
            <div className="flex items-center bg-[#1c1b1b] border border-[#2a2a2a] rounded-full h-12 px-1">
              <button
                type="button"
                aria-label="Decrease quantity"
                onClick={() => setQuantity((q) => Math.max(1, q - 1))}
                className="w-10 h-10 flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
              >
                <Minus className="w-4 h-4" />
              </button>
              <span className="w-8 text-center font-display text-base font-bold text-[#e5e2e1] tabular-nums">
                {quantity}
              </span>
              <button
                type="button"
                aria-label="Increase quantity"
                onClick={() => setQuantity((q) => Math.min(10, q + 1))}
                className="w-10 h-10 flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
              >
                <Plus className="w-4 h-4" />
              </button>
            </div>

            <button
              type="button"
              onClick={handleOrder}
              className="flex-1 h-12 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(255,86,40,0.4)] cursor-pointer whitespace-nowrap"
            >
              <Zap className="w-4 h-4 fill-current" />
              <span>Order Now — {formatBDT(total)}</span>
            </button>
          </div>

          <div className="flex items-start gap-2 text-xs text-[#c8c6c5]">
            <ShieldCheck className="w-4 h-4 text-[#ff5628] shrink-0 mt-0.5" />
            <span>
              Zero Risk: check the parcel with the courier rider and pay cash
              only when satisfied.
            </span>
          </div>

          {/* Trust icons */}
          <div className="grid grid-cols-4 gap-2">
            {TRUST_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <div
                  key={item.label}
                  className="py-3 px-1 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col items-center gap-1.5 text-center"
                >
                  <Icon className="w-5 h-5 text-[#ff5628]" />
                  <span className="font-display text-[10px] uppercase tracking-wider text-[#e5e2e1] leading-tight">
                    {item.label}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      <StickyBuyBar
        total={total}
        totalOriginal={totalOriginal}
        onOrder={handleOrder}
      />
    </>
  );
}
