"use client"

import { useLayoutEffect, useRef } from "react"
import gsap from "gsap"

import Link from "next/link"
import { usePathname } from "next/navigation"
import {
  Menu,
  Search,
  ShoppingBag,
  User,
  Zap,
  Package,
  Truck,
  Headphones,
} from "lucide-react"
import { useStore } from "@/components/StoreProvider"

export default function Navbar() {
  const logoRef = useRef<HTMLAnchorElement>(null)

  useLayoutEffect(() => {
    const logo = logoRef.current
    if (!logo) return

    const ctx = gsap.context(() => {
      const letters = gsap.utils.toArray<HTMLElement>(
        "[data-mechanical-letter]",
      )

      const tl = gsap.timeline({
        repeat: -1,
        repeatDelay: 2,
        delay: 0.5,
      })

      letters.forEach((letter) => {
        const card = letter.querySelector<HTMLElement>("[data-flip-card]")

        if (!card) return

        tl.to(
          card,
          {
            rotationX: 180,
            duration: 0.65,
            ease: "power2.inOut",
          },
          "+=0.12",
        )

        // Reset invisibly: both faces display the same letter.
        tl.set(card, { rotationX: 0 })
      })
    }, logo)

    return () => ctx.revert()
  }, [])

  const pathname = usePathname()
  const {
    cartCount,
    openMenu: onOpenMenu,
    openSearch: onOpenSearch,
    openCart: onOpenCart,
    openTrackOrder,
    openSupport: onOpenSupport,
    scrollToSection: onScrollToSection,
  } = useStore()
  const onOpenTrackOrder = () => openTrackOrder()

  // Product and combo pages have their own sticky buy bar at the bottom
  const hideMobileBar =
    pathname.startsWith("/products/") || pathname.startsWith("/combos/")

  return (
    <>
      <header className="fixed top-0 left-0 right-0 z-50 bg-[#131313]/92 backdrop-blur-xl border-b border-[#2a2a2a]/80 shadow-[0_1px_12px_rgba(0,0,0,0.45)]">
        <div className="max-w-7xl mx-auto h-14 px-4 sm:px-6 lg:px-8 flex items-center justify-between gap-6">
          {/* Zone 1: Brand Wordmark + Mobile Menu Trigger */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenMenu}
              aria-label="Open Menu"
              className="lg:hidden w-11 h-11 -ml-2 flex items-center justify-center text-[#e5e2e1] hover:text-[#ff5628] transition-colors cursor-pointer"
            >
              <Menu className="w-5 h-5" />
            </button>
           <Link
  ref={logoRef}
  href="/"
  onClick={(e) => {
    if (pathname === '/') {
      e.preventDefault();
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  }}
  aria-label="Forge Nation home"
  className="flex items-baseline gap-1 whitespace-nowrap shrink-0"
>
  {['FORGE', 'NATION'].map((word, wordIndex) => (
    <span
      key={word}
      className={`font-display text-xl sm:text-2xl font-bold tracking-wider uppercase inline-flex ${
        wordIndex === 0
          ? 'text-[#e5e2e1]'
          : 'text-[#ff5628]'
      }`}
    >
      {word.split('').map((char, index) => (
        <span
          key={index}
          data-mechanical-letter
          className="relative inline-block h-[1em]"
          style={{ perspective: '400px' }}
        >
          <span
            data-flip-card
            className="relative inline-block h-full"
            style={{
              transformStyle: 'preserve-3d',
              transformOrigin: 'center center',
            }}
          >
            {/* Front face */}
            <span
              className="block h-[1em] leading-[1em]"
              style={{ backfaceVisibility: 'hidden' }}
            >
              {char}
            </span>

            {/* Back face */}
            <span
              className="absolute inset-0 h-[1em] leading-[1em]"
              style={{
                backfaceVisibility: 'hidden',
                transform: 'rotateX(180deg)',
              }}
            >
              {char}
            </span>
          </span>
        </span>
      ))}
    </span>
  ))}
</Link>
          </div>

          {/* Zone 2: Desktop Single-Line Navigation Links */}
          <nav
            aria-label="Primary Navigation"
            className="hidden lg:flex items-center gap-7 text-sm font-medium text-[#c8c6c5]"
          >
            <button
              type="button"
              onClick={() => onScrollToSection("products-grid")}
              className="hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Shop Gear
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection("combos-section")}
              className="hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Starter Kits
            </button>
            <button
              type="button"
              onClick={() => onScrollToSection("reviews-section")}
              className="hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Reviews
            </button>
            <button
              type="button"
              onClick={onOpenTrackOrder}
              className="hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Track Order
            </button>
            <button
              type="button"
              onClick={onOpenSupport}
              className="hover:text-[#e5e2e1] transition-colors whitespace-nowrap shrink-0 cursor-pointer"
            >
              Support
            </button>
          </nav>

          {/* Zone 3: Utility Icons & Primary Bag Action */}
          <div className="flex items-center gap-1 sm:gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenSearch}
              aria-label="Search Catalog"
              className="w-11 h-11 flex items-center justify-center text-[#e5e2e1] hover:text-[#ff5628] transition-colors cursor-pointer"
            >
              <Search className="w-5 h-5" />
            </button>

            <button
              type="button"
              onClick={onOpenCart}
              aria-label={`Shopping Bag (${cartCount} items)`}
              className="relative h-11 px-2.5 lg:px-4 flex items-center justify-center gap-2 rounded-full lg:bg-[#ff5628] text-[#e5e2e1] lg:text-[#2b0600] lg:hover:bg-[#ff6e45] transition-colors cursor-pointer whitespace-nowrap shrink-0"
            >
              <ShoppingBag className="w-5 h-5 lg:w-4 lg:h-4" />
              <span className="hidden lg:inline font-display text-sm font-bold uppercase tracking-wider">
                Bag
              </span>
              <span className="lg:static absolute top-1.5 right-1 min-w-[18px] h-[18px] px-1 rounded-sm lg:rounded-full bg-[#ff5628] lg:bg-[#2b0600] text-[#2b0600] lg:text-[#ff5628] font-display text-[11px] font-bold flex items-center justify-center tabular-nums leading-none">
                {cartCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onOpenTrackOrder}
              aria-label="Orders and Tracking"
              className="w-9 h-9 rounded-full bg-[#ffb4a1] hover:bg-[#ff5628] text-[#611300] hover:text-[#2b0600] flex items-center justify-center ml-1 transition-colors cursor-pointer shrink-0"
            >
              <User className="w-4 h-4" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Bottom Thumb-Zone Navigation Bar */}
      {!hideMobileBar && (
        <nav
          aria-label="Mobile Quick Navigation"
          className="lg:hidden fixed bottom-0 left-0 right-0 z-50 bg-[#0e0e0e]/95 backdrop-blur-xl border-t border-[#2a2a2a] shadow-[0_-2px_12px_rgba(0,0,0,0.65)]"
        >
          <div className="h-[58px] px-3 flex items-center justify-between gap-2 max-w-md mx-auto">
            <div className="flex items-center gap-1.5 flex-1">
              <button
                type="button"
                onClick={() => onScrollToSection("products-grid")}
                className="flex-1 h-11 flex items-center justify-center gap-1.5 bg-[#ff5628] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full active:scale-95 transition-transform shadow-[0_0_16px_rgba(255,86,40,0.35)] whitespace-nowrap cursor-pointer"
              >
                <Zap className="w-4 h-4 fill-current" />
                <span>Shop Now</span>
              </button>
              <button
                type="button"
                onClick={() => onScrollToSection("combos-section")}
                className="h-11 px-3 flex items-center justify-center gap-1 text-[#c8c6c5] hover:text-[#e5e2e1] font-display text-xs font-semibold uppercase tracking-wider rounded-lg transition-colors whitespace-nowrap cursor-pointer"
              >
                <Package className="w-4 h-4" />
                <span>Combos</span>
              </button>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={onOpenTrackOrder}
                aria-label="Track Order"
                className="w-11 h-11 flex flex-col items-center justify-center text-[#c8c6c5] hover:text-[#ff5628] rounded-lg transition-colors cursor-pointer"
              >
                <Truck className="w-4 h-4" />
                <span className="font-display text-[10px] uppercase tracking-tight mt-0.5">
                  Track
                </span>
              </button>
              <button
                type="button"
                onClick={onOpenSupport}
                aria-label="Contact Support"
                className="w-11 h-11 flex flex-col items-center justify-center text-[#c8c6c5] hover:text-[#ff5628] rounded-lg transition-colors cursor-pointer"
              >
                <Headphones className="w-4 h-4" />
                <span className="font-display text-[10px] uppercase tracking-tight mt-0.5">
                  Help
                </span>
              </button>
            </div>
          </div>
        </nav>
      )}
      
    </>
  )
}
