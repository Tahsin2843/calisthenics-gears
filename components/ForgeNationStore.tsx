'use client';

import { useState } from 'react';
import Link from 'next/link';
import { motion } from 'motion/react';
import {
  Zap,
  ArrowRight,
  Banknote,
  Wallet,
  RefreshCw,
  Truck,
  Flame,
  Star,
  ShoppingCart,
  Check,
  CheckCircle2,
  PiggyBank,
  Car,
  Clock,
  Dumbbell,
  Award,
  BadgeCheck,
  Play,
  Eye,
} from 'lucide-react';
import {
  HERO_IMAGE_URL,
  PRODUCTS,
  BUNDLES,
  ProductCategory,
  formatBDT,
  REVIEWS,
  COMMUNITY_REELS,
} from '@/lib/catalog';
import { useStore } from '@/components/StoreProvider';
import SafeProductImage from './SafeProductImage';

const CATEGORIES: ProductCategory[] = [
  'All',
  'Bars & Rings',
  'Strength & Grip',
  'Mats & Bands',
];

export default function ForgeNationStore() {
  const { scrollToSection, addProductToCart, addBundleToCart, addedFeedback, openChallenge, openReel} =
    useStore();
  const [activeCategory, setActiveCategory] = useState<ProductCategory>('All');

  const featuredProduct = PRODUCTS[0];
  const gridProducts = PRODUCTS.slice(1).filter(
    (p) => activeCategory === 'All' || p.category === activeCategory
  );
  const showFeatured =
    activeCategory === 'All' || activeCategory === featuredProduct.category;

  return (
    <div id="top" className="min-h-screen flex flex-col bg-[#131313] text-[#e5e2e1]">
      <main className="flex-1 flex flex-col w-full pt-14 pb-20 lg:pb-0">
        {/* Announcement Bar */}
        <div className="w-full bg-[#ff5628] text-[#2b0600] px-4 py-1.5 flex items-center justify-center">
          <span className="font-display text-[11px] font-bold uppercase tracking-widest text-center truncate">
            Free Delivery All Over Bangladesh · Cash on Delivery · Open-Box Inspection
          </span>
        </div>

        {/* 1. Hero */}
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

        {/* 2. Trust Strip */}
        <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
            <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
              {[
                {
                  icon: Banknote,
                  title: 'Cash on Delivery',
                  sub: 'Inspect before pay',
                },
                {
                  icon: Wallet,
                  title: 'bKash / Nagad',
                  sub: 'Instant safe checkout',
                },
                {
                  icon: RefreshCw,
                  title: '7-Day Exchange',
                  sub: 'Hassle-free guarantee',
                },
                {
                  icon: Truck,
                  title: 'Free Delivery',
                  sub: 'Included in price, all BD',
                },
              ].map((item) => {
                const Icon = item.icon;
                return (
                  <div
                    key={item.title}
                    className="flex items-start gap-3 p-3 rounded bg-[#201f1f] border border-[#2a2a2a]"
                  >
                    <div className="w-9 h-9 rounded bg-[#ff5628]/15 flex items-center justify-center text-[#ff5628] shrink-0">
                      <Icon className="w-4 h-4" />
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-xs uppercase text-[#e5e2e1] tracking-wider font-semibold">
                        {item.title}
                      </div>
                      <div className="text-xs text-[#c8c6c5] leading-snug mt-0.5">
                        {item.sub}
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Shop Home Workout Gear */}
        <section
          id="products-grid"
          className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-6 scroll-mt-16"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 bg-[#ff5628] inline-block" />
                <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
                  Heavy Arsenal
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
                Shop Home Workout Gear
              </h2>
              <p className="text-sm text-[#c8c6c5] mt-1">
                Engineered for brutal home sessions. No gym needed.
              </p>
            </div>

            {/* Category Filter Tabs */}
            <div
              role="tablist"
              aria-label="Gear Categories"
              className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
            >
              {CATEGORIES.map((category) => {
                const active = activeCategory === category;
                return (
                  <button
                    key={category}
                    type="button"
                    role="tab"
                    aria-selected={active}
                    onClick={() => setActiveCategory(category)}
                    className={`px-3.5 h-9 rounded-lg font-display text-xs uppercase tracking-wider transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                      active
                        ? 'bg-[#ff5628] text-[#2b0600] font-bold'
                        : 'bg-[#201f1f] text-[#c8c6c5] hover:text-[#e5e2e1] border border-[#2a2a2a]'
                    }`}
                  >
                    {category}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Featured Best Seller Spotlight */}
          {showFeatured && (
            <div className="w-full rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] overflow-hidden shadow-lg grid grid-cols-1 lg:grid-cols-12 items-stretch">
              <Link
                href={`/products/${featuredProduct.id}`}
                aria-label={`View ${featuredProduct.name}`}
                className="relative block w-full h-64 sm:h-72 lg:h-auto lg:min-h-[340px] lg:col-span-6 bg-[#0e0e0e] group overflow-hidden"
              >
                <SafeProductImage
                  src={featuredProduct.image}
                  alt={featuredProduct.imageAlt}
                  title={featuredProduct.name}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="object-cover group-hover:scale-[1.03] transition-transform duration-300"
                />
                <div className="absolute top-3 left-3 flex items-center gap-1.5 px-2.5 py-1 bg-[#ff5628] text-[#2b0600] rounded">
                  <Flame className="w-3.5 h-3.5 fill-current" />
                  <span className="font-display text-xs uppercase font-bold tracking-wider">
                    Best Seller
                  </span>
                </div>
                <div className="absolute top-3 right-3 px-2.5 py-1 bg-[#131313]/90 text-[#ffb4a1] font-display text-xs font-semibold uppercase rounded">
                  {featuredProduct.discountLabel}
                </div>
              </Link>

              <div className="p-5 sm:p-7 lg:col-span-6 flex flex-col justify-between gap-4 bg-[#201f1f]">
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5 text-[#ff5628]">
                      <Star className="w-4 h-4 fill-current" />
                      <span className="font-display text-sm font-semibold text-[#e5e2e1] tabular-nums">
                        {featuredProduct.rating}
                      </span>
                      <span className="text-xs text-[#c8c6c5] tabular-nums">
                        ({featuredProduct.reviewCount} reviews)
                      </span>
                    </div>
                    <span className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
                      {featuredProduct.tagline}
                    </span>
                  </div>

                  <Link href={`/products/${featuredProduct.id}`} className="block">
                    <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#e5e2e1] hover:text-[#ff5628] transition-colors">
                      {featuredProduct.name}
                    </h3>
                  </Link>

                  <p className="text-sm text-[#c8c6c5] leading-relaxed">
                    {featuredProduct.description}
                  </p>

                  <div className="grid grid-cols-2 gap-2 pt-1">
                    {featuredProduct.specs.slice(0, 2).map((s) => (
                      <div key={s.label} className="bg-[#1c1b1b] px-3 py-2 rounded">
                        <div className="text-[11px] uppercase text-[#c8c6c5]">
                          {s.label}
                        </div>
                        <div className="text-xs font-semibold text-[#e5e2e1]">
                          {s.value}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="space-y-3 pt-2">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-display text-3xl font-bold text-[#ff5628] tabular-nums">
                      {formatBDT(featuredProduct.price)}
                    </span>
                    <span className="text-sm text-[#c8c6c5] line-through tabular-nums">
                      {formatBDT(featuredProduct.originalPrice)}
                    </span>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-2.5">
                    <button
                      type="button"
                      onClick={() => addProductToCart(featuredProduct, undefined, 1, false)}
                      className={`flex-1 h-12 px-5 font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-[0.98] transition-all shadow-[0_0_16px_rgba(255,86,40,0.3)] cursor-pointer whitespace-nowrap ${
                        addedFeedback[featuredProduct.id]
                          ? 'bg-[#ffb4a1] text-[#2b0600]'
                          : 'bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600]'
                      }`}
                    >
                      {addedFeedback[featuredProduct.id] ? (
                        <>
                          <Check className="w-4 h-4" />
                          <span>Added to Bag!</span>
                        </>
                      ) : (
                        <>
                          <ShoppingCart className="w-4 h-10" />
                          <span>Order Now · Cash On Delivery</span>
                        </>
                      )}
                    </button>
                    <Link
                      href={`/products/${featuredProduct.id}`}
                      className="h-12 px-5 bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs font-semibold uppercase tracking-wider rounded-full flex items-center justify-center whitespace-nowrap"
                    >
                      Specs &amp; Sizing
                    </Link>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Product Grid (2 columns mobile, 4 columns desktop) */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4 lg:gap-5">
            {gridProducts.map((product) => {
              const isAdded = addedFeedback[product.id];
              return (
                <div
                  key={product.id}
                  className="flex flex-col rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] overflow-hidden group hover:-translate-y-0.5 transition-transform duration-200"
                >
                  <Link
                    href={`/products/${product.id}`}
                    aria-label={`View ${product.name}`}
                    className="relative block w-full aspect-[4/3] bg-[#0e0e0e] overflow-hidden"
                  >
                    <SafeProductImage
                      src={product.image}
                      alt={product.imageAlt}
                      title={product.name}
                      sizes="(max-width: 1024px) 50vw, 25vw"
                      className="object-cover group-hover:scale-105 transition-transform duration-300"
                    />
                    <div className="absolute top-2 left-2 px-2 py-0.5 bg-[#131313]/90 text-[#ff5628] font-display text-[11px] font-bold uppercase rounded">
                      {product.discountLabel}
                    </div>
                  </Link>

                  <div className="p-3 sm:p-4 flex flex-col flex-1 justify-between bg-[#201f1f]">
                    <div>
                      <div className="flex items-center justify-between gap-1 mb-1">
                        <div className="flex items-center gap-1">
                          <Star className="w-3.5 h-3.5 text-[#ff5628] fill-current" />
                          <span className="font-display text-xs text-[#e5e2e1] tabular-nums">
                            {product.rating}
                          </span>
                        </div>
                        <span className="text-[11px] text-[#c8c6c5] truncate">
                          {product.tagline}
                        </span>
                      </div>
                      <Link href={`/products/${product.id}`} className="block">
                        <h4 className="font-display text-base sm:text-lg leading-tight uppercase text-[#e5e2e1] group-hover:text-[#ff5628] transition-colors line-clamp-2">
                          {product.name}
                        </h4>
                      </Link>
                    </div>

                    <div className="mt-3 pt-2 border-t border-[#2a2a2a]/60">
                      <div className="flex items-baseline gap-1.5 mb-2.5">
                        <span className="font-display text-xl font-bold text-[#ff5628] tabular-nums">
                          {formatBDT(product.price)}
                        </span>
                        <span className="text-xs text-[#c8c6c5] line-through tabular-nums">
                          {formatBDT(product.originalPrice)}
                        </span>
                      </div>
                      <button
                        type="button"
                        onClick={() => addProductToCart(product, undefined, 1, false)}
                        className={`w-full h-10 font-display text-xs font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-1.5 transition-colors cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#ffb4a1] text-[#2b0600]'
                            : 'bg-[#2a2a2a] hover:bg-[#ff5628] text-[#e5e2e1] hover:text-[#2b0600]'
                        }`}
                      >
                        {isAdded ? (
                          <>
                            <Check className="w-3.5 h-3.5" />
                            <span>Added to Bag!</span>
                          </>
                        ) : (
                          <span>Order Now</span>
                        )}
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </section>

                {/* 4. Home Workout Starter Kits */}
        <section
          id="combos-section"
          className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80 py-8 sm:py-12 scroll-mt-16"
        >
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 bg-[#ff5628] inline-block" />
                <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
                  Maximum Value
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
                Home Workout Starter Kits
              </h2>
              <p className="text-sm text-[#c8c6c5] mt-1">
                Complete combos for maximum gains at massive savings.
              </p>
            </div>

                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-5 items-stretch">
              {BUNDLES.map((bundle) => {
                const isAdded = addedFeedback[bundle.id];
                return (
                  <div
                    key={bundle.id}
                    className={`rounded-lg overflow-hidden flex flex-col border ${
                      bundle.highlighted
                        ? 'bg-[#201f1f] border-[#ff5628]/70 shadow-[0_0_28px_rgba(255,86,40,0.18)]'
                        : 'bg-[#201f1f] border-[#2a2a2a]'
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
                          {bundle.highlighted && (
                            <Star className="w-3 h-3 fill-current" />
                          )}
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
                          <p className="text-sm text-[#c8c6c5] mt-1">
                            {bundle.tagline}
                          </p>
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
                        onClick={() => addBundleToCart(bundle)}
                        className={`h-11 px-5 font-display text-xs font-bold uppercase tracking-wider rounded-full transition-all cursor-pointer whitespace-nowrap ${
                          isAdded
                            ? 'bg-[#ffb4a1] text-[#2b0600]'
                            : bundle.highlighted
                              ? 'bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] shadow-[0_0_16px_rgba(255,86,40,0.4)]'
                              : 'bg-[#2a2a2a] hover:bg-[#ff5628] text-[#e5e2e1] hover:text-[#2b0600]'
                        }`}
                      >
                        {isAdded
                          ? 'Added!'
                          : bundle.highlighted
                            ? 'Order Combo'
                            : 'Claim Kit'}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

               {/* 5. Why Train At Home? */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-6">
          <div>
            <div className="flex items-center gap-2 mb-1.5">
              <span className="w-2 h-2 bg-[#ff5628] inline-block" />
              <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
                The Home Advantage
              </span>
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
              Why Train At Home?
            </h2>
            <p className="text-sm text-[#c8c6c5] mt-1">
              Break free from expensive, overcrowded commercial gyms.
            </p>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
            {[
              {
                icon: PiggyBank,
                title: 'Save Money',
                desc: 'One-time gear investment equals 1 month of Dhaka gym fees. Zero renewal fees ever.',
              },
              {
                icon: Car,
                title: 'Save Time',
                desc: 'Skip 2 hours of gruesome gridlock traffic. Step into your room and blast sets immediately.',
              },
              {
                icon: Clock,
                title: 'Train Anytime',
                desc: 'Your doorframe is open 24/7. Midnight pull-up supersets or 5 AM pre-work grind.',
              },
              {
                icon: Dumbbell,
                title: 'Build Real Power',
                desc: 'True relative bodyweight mastery. Hardened tendons, iron core, and functional muscle.',
              },
            ].map((adv) => {
              const Icon = adv.icon;
              return (
                <div
                  key={adv.title}
                  className="p-4 sm:p-5 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col gap-2.5"
                >
                  <div className="w-10 h-10 rounded bg-[#201f1f] flex items-center justify-center text-[#ff5628]">
                    <Icon className="w-5 h-5" />
                  </div>
                  <h4 className="font-display text-lg uppercase text-[#e5e2e1] font-semibold">
                    {adv.title}
                  </h4>
                  <p className="text-xs sm:text-sm leading-relaxed text-[#c8c6c5]">
                    {adv.desc}
                  </p>
                </div>
              );
            })}
          </div>
        </section>

        {/* 6. 30-Day Home Challenge Banner */}
        <section className="w-full max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-2">
          <div className="relative w-full rounded-lg bg-[#2a2a2a] border border-[#353534] p-6 sm:p-8 overflow-hidden shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="absolute -right-10 -bottom-10 w-52 h-52 rounded-full bg-[#ff5628]/10 blur-2xl pointer-events-none" />
            <div className="space-y-2 max-w-2xl relative z-10">
              <div className="flex items-center gap-2 text-[#ff5628]">
                <Award className="w-5 h-5" />
                <span className="font-display text-xs uppercase tracking-widest font-bold">
                  Free Protocol Included
                </span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-bold uppercase text-[#e5e2e1] leading-tight">
                Join The 30-Day Forge Challenge
              </h3>
              <p className="text-sm text-[#c8c6c5]">
                Order any home workout kit today and unlock our PDF calisthenics
                routine + Bengali muscle-building diet guide.
              </p>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0 relative z-10">
              <button
                type="button"
                onClick={openChallenge}
                className="h-12 px-5 bg-[#201f1f] hover:bg-[#1c1b1b] border border-[#5c4039] text-[#e5e2e1] font-display text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer whitespace-nowrap"
              >
                Preview 4-Week Plan
              </button>
              <button
                type="button"
                onClick={() => scrollToSection('combos-section')}
                className="h-12 px-6 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 active:scale-95 transition-transform shadow-[0_0_16px_rgba(255,86,40,0.35)] cursor-pointer whitespace-nowrap"
              >
                <Flame className="w-4 h-4 fill-current" />
                <span>Join The Challenge</span>
              </button>
            </div>
          </div>
        </section>

                {/* 7. Customer Reviews */}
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

        {/* 8. Community Action / Reels Strip */}
        <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80 py-8 sm:py-12">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col gap-6">
            <div>
              <div className="flex items-center gap-2 mb-1.5">
                <span className="w-2 h-2 bg-[#ff5628] inline-block" />
                <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold">
                  Community Action
                </span>
              </div>
              <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1]">
                Real Athletes. Real Results.
              </h2>
              <p className="text-sm text-[#c8c6c5] mt-1">
                Tag @ForgeNationBD on Reels &amp; TikTok to get featured. Tap any clip to inspect their setup.
              </p>
            </div>

            <div className="grid grid-cols-3 gap-2.5 sm:gap-5 max-w-4xl">
              {COMMUNITY_REELS.map((reel) => (
                <button
                  key={reel.id}
                  type="button"
                  onClick={() => openReel(reel)}
                  className="relative rounded-lg overflow-hidden aspect-[9/16] bg-[#353534] group cursor-pointer text-left"
                >
                  <SafeProductImage
                    src={reel.image}
                    alt={reel.imageAlt}
                    title={reel.handle}
                    sizes="(max-width: 768px) 33vw, 280px"
                    className="object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#131313]/95 via-transparent to-[#131313]/25" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="w-10 h-10 rounded-full bg-[#ff5628]/85 group-hover:bg-[#ff5628] flex items-center justify-center text-[#2b0600] shadow-lg transition-transform group-hover:scale-110">
                      <Play className="w-5 h-5 fill-current ml-0.5" />
                    </div>
                  </div>
                  <div className="absolute bottom-2.5 left-2.5 right-2.5">
                    <div className="font-display text-[11px] text-[#e5e2e1] font-semibold flex items-center gap-1 tabular-nums">
                      <Eye className="w-3.5 h-3.5 text-[#ff5628]" />
                      <span>{reel.views}</span>
                    </div>
                    <div className="text-xs text-[#c8c6c5] truncate">
                      {reel.handle}
                    </div>
                  </div>
                </button>
              ))}
            </div>
          </div>
        </section>

        {/* Sections 9–11 get added here, one by one */}
      </main>
    </div>
  );
}