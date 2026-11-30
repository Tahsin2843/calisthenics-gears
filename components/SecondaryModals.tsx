'use client';

import { useState } from 'react';
import {
  X,
  Search,
  Award,
  Phone,
  MessageSquare,
  MapPin,
  Eye,
  ShoppingCart,
  ArrowRight,
  CheckCircle2,
  Truck,
  ShieldCheck,
} from 'lucide-react';
import {
  PRODUCTS,
  BUNDLES,
  CHALLENGE_SCHEDULE,
  Product,
  BundleKit,
  CommunityReel,
  formatBDT,
} from '@/lib/catalog';
import SafeProductImage from './SafeProductImage';

/* 1. Search Modal */
interface SearchModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectProduct: (product: Product) => void;
  onSelectBundle: (bundle: BundleKit) => void;
}

export function SearchModal({
  isOpen,
  onClose,
  onSelectProduct,
  onSelectBundle,
}: SearchModalProps) {
  const [query, setQuery] = useState('');
  if (!isOpen) return null;

  const q = query.trim().toLowerCase();
  const matchedProducts = PRODUCTS.filter(
    (p) =>
      !q ||
      p.name.toLowerCase().includes(q) ||
      p.category.toLowerCase().includes(q) ||
      p.description.toLowerCase().includes(q)
  );
  const matchedBundles = BUNDLES.filter(
    (b) =>
      !q ||
      b.name.toLowerCase().includes(q) ||
      b.tagline.toLowerCase().includes(q)
  );

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/80 backdrop-blur-sm p-4 pt-16"
      role="dialog"
      aria-modal="true"
      aria-label="Search Catalog"
    >
      <div className="w-full max-w-xl bg-[#1c1b1b] border border-[#2a2a2a] rounded-xl shadow-2xl overflow-hidden">
        <div className="p-3 bg-[#201f1f] border-b border-[#2a2a2a] flex items-center gap-2">
          <Search className="w-5 h-5 text-[#ff5628] ml-1 shrink-0" />
          <input
            type="text"
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search pull-up bars, hand grips, mats, combos..."
            className="flex-1 h-10 bg-transparent text-sm text-[#e5e2e1] placeholder:text-[#c8c6c5]/70 outline-none"
          />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close search"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="max-h-[65vh] overflow-y-auto p-4 space-y-4">
          {matchedProducts.length === 0 && matchedBundles.length === 0 ? (
            <p className="text-sm text-[#c8c6c5] text-center py-8">
              No equipment matched &ldquo;{query}&rdquo;.
            </p>
          ) : (
            <>
              {matchedProducts.length > 0 && (
                <div className="space-y-2">
                  <div className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
                    Home Workout Gear
                  </div>
                  {matchedProducts.map((product) => (
                    <button
                      key={product.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectProduct(product);
                      }}
                      className="w-full p-2.5 rounded-lg bg-[#201f1f] hover:bg-[#2a2a2a] flex items-center gap-3 text-left transition-colors cursor-pointer"
                    >
                      <div className="relative w-14 h-14 rounded bg-[#0e0e0e] overflow-hidden shrink-0">
                        <SafeProductImage
                          src={product.image}
                          alt={product.name}
                          title={product.name}
                          sizes="56px"
                        />
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="font-display text-sm uppercase text-[#e5e2e1] truncate">
                          {product.name}
                        </div>
                        <div className="text-xs text-[#c8c6c5] truncate">
                          {product.category} · {product.tagline}
                        </div>
                      </div>
                      <div className="font-display text-base font-bold text-[#ff5628] tabular-nums shrink-0">
                        {formatBDT(product.price)}
                      </div>
                    </button>
                  ))}
                </div>
              )}

              {matchedBundles.length > 0 && (
                <div className="space-y-2">
                  <div className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
                    Starter Kits &amp; Combos
                  </div>
                  {matchedBundles.map((bundle) => (
                    <button
                      key={bundle.id}
                      type="button"
                      onClick={() => {
                        onClose();
                        onSelectBundle(bundle);
                      }}
                      className="w-full p-3 rounded-lg bg-[#201f1f] hover:bg-[#2a2a2a] flex items-center justify-between text-left transition-colors cursor-pointer"
                    >
                      <div>
                        <div className="font-display text-sm uppercase text-[#e5e2e1]">
                          {bundle.name}
                        </div>
                        <div className="text-xs text-[#c8c6c5]">
                          Save {formatBDT(bundle.savings)} · {bundle.items.length} items
                        </div>
                      </div>
                      <div className="font-display text-base font-bold text-[#ff5628] tabular-nums">
                        {formatBDT(bundle.price)}
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </>
          )}
        </div>
      </div>
    </div>
  );
}

/* 2. Mobile Slide-Out Menu Drawer */
interface MobileMenuDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (sectionId: string) => void;
  onOpenTrackOrder: () => void;
  onOpenChallenge: () => void;
  onOpenSupport: () => void;
}

export function MobileMenuDrawer({
  isOpen,
  onClose,
  onNavigate,
  onOpenTrackOrder,
  onOpenChallenge,
  onOpenSupport,
}: MobileMenuDrawerProps) {
  if (!isOpen) return null;

  const links = [
    { label: 'Shop Home Workout Gear', action: () => onNavigate('products-grid') },
    { label: 'Starter Kits & Combos', action: () => onNavigate('combos-section') },
    { label: '30-Day Forge Challenge', action: onOpenChallenge },
    { label: 'Battle-Tested Reviews', action: () => onNavigate('reviews-section') },
    { label: 'Track Order (Pathao / Steadfast)', action: onOpenTrackOrder },
    { label: '7-Day Exchange & Support', action: onOpenSupport },
  ];

  return (
    <div
      className="fixed inset-0 z-50 flex bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Mobile Navigation Menu"
    >
      <div className="w-72 max-w-[85vw] h-full bg-[#131313] border-r border-[#2a2a2a] flex flex-col justify-between p-5">
        <div className="space-y-6">
          <div className="flex items-center justify-between">
            <div className="font-display text-xl font-bold uppercase tracking-wider">
              <span className="text-[#e5e2e1]">Forge </span>
              <span className="text-[#ff5628]">Nation</span>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close menu"
              className="w-10 h-10 rounded-full flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="space-y-1">
            {links.map((item) => (
              <button
                key={item.label}
                type="button"
                onClick={() => {
                  onClose();
                  item.action();
                }}
                className="w-full py-3 px-3 rounded-lg text-left font-display text-sm uppercase tracking-wider text-[#e5e2e1] hover:bg-[#201f1f] hover:text-[#ff5628] flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>{item.label}</span>
                <ArrowRight className="w-4 h-4 text-[#c8c6c5]" />
              </button>
            ))}
          </div>
        </div>

        <div className="p-3.5 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] space-y-1.5 text-xs text-[#c8c6c5]">
          <div className="font-display uppercase tracking-wider text-[#ff5628]">
            Dhaka HQ Dispatch
          </div>
          <div>House 42, Road 11, Banani, Dhaka-1213</div>
          <div className="text-[#e5e2e1] tabular-nums">+880 1894-920111</div>
        </div>
      </div>
      <div className="flex-1" onClick={onClose} />
    </div>
  );
}

/* 3. 30-Day Challenge Preview Modal */
interface ChallengeModalProps {
  isOpen: boolean;
  onClose: () => void;
  onClaimCombo: () => void;
}

export function ChallengeModal({
  isOpen,
  onClose,
  onClaimCombo,
}: ChallengeModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="30-Day Forge Challenge Protocol"
    >
      <div className="w-full max-w-xl max-h-[88vh] overflow-y-auto bg-[#1c1b1b] border border-[#2a2a2a] rounded-t-2xl sm:rounded-xl shadow-2xl">
        <div className="px-5 py-4 bg-[#201f1f] border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-2 text-[#ff5628]">
            <Award className="w-5 h-5" />
            <h2 className="font-display text-lg font-bold uppercase text-[#e5e2e1]">
              30-Day Forge Calisthenics Protocol
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close protocol"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <p className="text-sm text-[#c8c6c5]">
            Included free as a downloadable PDF &amp; Bengali nutrition plan with any Forge Nation Home Workout Kit.
          </p>

          <div className="space-y-3">
            {CHALLENGE_SCHEDULE.map((w) => (
              <div
                key={w.week}
                className="p-3.5 rounded-lg bg-[#201f1f] border border-[#2a2a2a] space-y-1.5"
              >
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs uppercase tracking-widest text-[#ff5628]">
                    {w.week}
                  </span>
                  <span className="font-display text-sm uppercase text-[#e5e2e1]">
                    {w.focus}
                  </span>
                </div>
                <p className="text-xs text-[#e5e2e1]">{w.split}</p>
                <p className="text-xs text-[#ffb4a1]">Diet Focus: {w.dietTip}</p>
              </div>
            ))}
          </div>

          <button
            type="button"
            onClick={() => {
              onClose();
              onClaimCombo();
            }}
            className="w-full h-12 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 cursor-pointer"
          >
            <span>Unlock Free With Starter Kit</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}

/* 4. Athlete Reel Lightbox */
interface ReelModalProps {
  reel: CommunityReel | null;
  onClose: () => void;
  onShopGear: (gearId: string) => void;
}

export function ReelModal({ reel, onClose, onShopGear }: ReelModalProps) {
  if (!reel) return null;
  const linkedProduct = PRODUCTS.find((p) => p.id === reel.gearId);

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 backdrop-blur-sm p-4"
      role="dialog"
      aria-modal="true"
      aria-label={`Community clip by ${reel.handle}`}
    >
      <div className="w-full max-w-sm bg-[#1c1b1b] border border-[#2a2a2a] rounded-xl overflow-hidden shadow-2xl">
        <div className="relative aspect-[9/12] bg-[#0e0e0e]">
          <SafeProductImage
            src={reel.image}
            alt={reel.imageAlt}
            title={reel.handle}
            sizes="400px"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-[#131313] via-transparent to-black/40" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close reel"
            className="absolute top-3 right-3 w-10 h-10 rounded-full bg-black/60 text-[#e5e2e1] hover:text-[#ff5628] flex items-center justify-center cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-4 right-4 space-y-1.5">
            <div className="flex items-center gap-2 text-xs text-[#ffb4a1]">
              <span className="font-display font-bold uppercase tracking-wider">
                {reel.handle}
              </span>
              <span>·</span>
              <span className="flex items-center gap-1 tabular-nums">
                <Eye className="w-3.5 h-3.5 text-[#ff5628]" />
                {reel.views} views
              </span>
            </div>
            <h3 className="font-display text-lg uppercase text-[#e5e2e1]">
              {reel.title}
            </h3>
            <p className="text-xs text-[#c8c6c5]">{reel.workoutNote}</p>
          </div>
        </div>

        {linkedProduct && (
          <div className="p-4 bg-[#201f1f] border-t border-[#2a2a2a] flex items-center justify-between gap-3">
            <div className="min-w-0">
              <div className="text-[11px] uppercase tracking-wider text-[#ffb4a1]">
                Gear Featured ({reel.location})
              </div>
              <div className="font-display text-sm uppercase text-[#e5e2e1] truncate">
                {linkedProduct.name} · {formatBDT(linkedProduct.price)}
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                onClose();
                onShopGear(linkedProduct.id);
              }}
              className="h-10 px-4 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-xs font-bold uppercase tracking-wider rounded-full flex items-center gap-1.5 shrink-0 cursor-pointer"
            >
              <ShoppingCart className="w-3.5 h-3.5" />
              <span>View Gear</span>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

/* 5. Support & Guarantee Modal */
interface SupportModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export function SupportModal({ isOpen, onClose }: SupportModalProps) {
  const [ticketPhone, setTicketPhone] = useState('');
  const [ticketNote, setTicketNote] = useState('');
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!ticketPhone.trim() || !ticketNote.trim()) return;
    setSubmitted(true);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Forge Nation Support"
    >
      <div className="w-full max-w-md bg-[#1c1b1b] border border-[#2a2a2a] rounded-t-2xl sm:rounded-xl overflow-hidden shadow-2xl">
        <div className="px-5 py-4 bg-[#201f1f] border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <ShieldCheck className="w-5 h-5 text-[#ff5628]" />
            <h2 className="font-display text-lg font-bold uppercase text-[#e5e2e1]">
              Direct HQ Support &amp; Exchange
            </h2>
          </div>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              onClose();
            }}
            aria-label="Close support"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-4">
          <div className="p-4 rounded-lg bg-[#201f1f] border border-[#2a2a2a] space-y-2 text-sm">
            <div className="flex items-center gap-2.5 text-[#e5e2e1]">
              <Phone className="w-4 h-4 text-[#ff5628]" />
              <span className="tabular-nums">+880 1894-920111 (9 AM - 11 PM)</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#e5e2e1]">
              <MessageSquare className="w-4 h-4 text-[#ff5628]" />
              <span className="tabular-nums">WhatsApp: +880 1711-449900</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#c8c6c5] text-xs">
              <MapPin className="w-4 h-4 text-[#ff5628]" />
              <span>House 42, Road 11, Banani, Dhaka-1213</span>
            </div>
            <div className="flex items-center gap-2.5 text-[#c8c6c5] text-xs pt-1">
              <Truck className="w-4 h-4 text-[#ff5628]" />
              <span>7-Day Ironclad Replacement · Open-Box Verified</span>
            </div>
          </div>

          {submitted ? (
            <div className="p-4 rounded-lg bg-[#201f1f] border border-[#ff5628]/40 text-center space-y-2">
              <CheckCircle2 className="w-8 h-8 text-[#ff5628] mx-auto" />
              <div className="font-display text-base uppercase text-[#e5e2e1]">
                Callback Request Received
              </div>
              <p className="text-xs text-[#c8c6c5]">
                Our Dhaka support desk will call {ticketPhone} within 30 minutes during active hours.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-3">
              <div className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
                Request Instant Callback / Replacement
              </div>
              <input
                type="tel"
                required
                value={ticketPhone}
                onChange={(e) => setTicketPhone(e.target.value)}
                placeholder="Your Mobile Number (01XXXXXXXXX)"
                className="w-full h-11 px-3 rounded bg-[#131313] border border-[#2a2a2a] text-sm text-[#e5e2e1] outline-none focus:border-[#ff5628]"
              />
              <textarea
                rows={2}
                required
                value={ticketNote}
                onChange={(e) => setTicketNote(e.target.value)}
                placeholder="Tell us your doorway measurement, order ID, or replacement question..."
                className="w-full p-3 rounded bg-[#131313] border border-[#2a2a2a] text-sm text-[#e5e2e1] outline-none focus:border-[#ff5628]"
              />
              <button
                type="submit"
                className="w-full h-11 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full cursor-pointer"
              >
                Send Support Request
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}