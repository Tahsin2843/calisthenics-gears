'use client';

import { useState } from 'react';
import { Gift, Phone, MessageSquare, MapPin } from 'lucide-react';
import { useStore } from '@/components/StoreProvider';

const CATALOG_LINKS = [
  { label: 'Doorway Bars', id: 'products-grid' },
  { label: 'Bundle Combos', id: 'combos-section' },
  { label: 'Resistance Bands', id: 'products-grid' },
  { label: 'Metal Grippers', id: 'products-grid' },
];

const linkClass =
  'text-left text-sm text-[#c8c6c5] hover:text-[#ff5628] transition-colors cursor-pointer';

export default function Footer() {
  const {
    scrollToSection,
    unlockVipPromo,
    openCart,
    openSupport,
    openChallenge,
    openTrackOrder,
  } = useStore();

  const [vipPhone, setVipPhone] = useState('');
  const [vipError, setVipError] = useState<string | null>(null);
  const [vipClaimed, setVipClaimed] = useState(false);

  const handleVipSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setVipError(null);
    const cleaned = vipPhone.replace(/[^0-9]/g, '');
    if (!/^01[3-9][0-9]{8}$/.test(cleaned)) {
      setVipError('Enter a valid 11-digit BD number (e.g. 017XXXXXXXX).');
      return;
    }
    setVipClaimed(true);
    unlockVipPromo();
  };

  return (
    <footer className="w-full bg-[#0e0e0e] border-t border-[#2a2a2a] pt-10 pb-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-8">
        {/* VIP SMS Discount Card */}
        <div className="lg:col-span-5 p-5 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col justify-between gap-3">
          <div className="space-y-1.5">
            <div className="flex items-center gap-1.5 text-[#ff5628]">
              <Gift className="w-4 h-4" />
              <span className="font-display text-xs uppercase tracking-widest font-bold">
                VIP Discount
              </span>
            </div>
            <h4 className="font-display text-xl font-bold uppercase text-[#e5e2e1]">
              Get ৳100 Off Your First Order
            </h4>
            <p className="text-xs text-[#c8c6c5]">
              Drop your Bangladeshi mobile number for instant discount voucher via SMS.
            </p>
          </div>

          {vipClaimed ? (
            <div className="p-3 rounded bg-[#201f1f] border border-[#ff5628]/50 flex items-center justify-between gap-2">
              <div>
                <div className="text-xs text-[#ffb4a1] font-semibold">
                  Voucher Unlocked &amp; Auto-Applied to Bag:
                </div>
                <div className="font-display text-lg font-bold text-[#ff5628] tracking-widest">
                  FORGE100
                </div>
              </div>
              <button
                type="button"
                onClick={openCart}
                className="h-9 px-4 bg-[#ff5628] text-[#2b0600] font-display text-xs font-bold uppercase rounded-full cursor-pointer"
              >
                Use in Bag
              </button>
            </div>
          ) : (
            <form onSubmit={handleVipSubmit} className="space-y-1.5">
              <div className="flex items-center gap-2">
                <input
                  type="tel"
                  required
                  value={vipPhone}
                  onChange={(e) => setVipPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="flex-1 h-11 px-3 rounded bg-[#201f1f] border border-[#2a2a2a] text-[#e5e2e1] placeholder:text-[#c8c6c5]/70 text-sm outline-none focus:border-[#ff5628] tabular-nums"
                />
                <button
                  type="submit"
                  className="h-11 px-5 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-xs font-bold uppercase tracking-wider rounded-full shrink-0 active:scale-95 transition-transform cursor-pointer"
                >
                  Claim
                </button>
              </div>
              {vipError && <p className="text-xs text-[#ffb4ab]">{vipError}</p>}
            </form>
          )}
        </div>

        {/* Links & Payment */}
        <div className="lg:col-span-4 grid grid-cols-2 gap-6">
          <div className="flex flex-col gap-2.5">
            <span className="font-display text-xs uppercase text-[#e5e2e1] tracking-wider font-bold">
              Catalog
            </span>
            {CATALOG_LINKS.map((link) => (
              <button
                key={link.label}
                type="button"
                onClick={() => scrollToSection(link.id)}
                className={linkClass}
              >
                {link.label}
              </button>
            ))}
          </div>

          <div className="flex flex-col gap-2.5">
            <span className="font-display text-xs uppercase text-[#e5e2e1] tracking-wider font-bold">
              Support &amp; Trust
            </span>
            <button
              type="button"
              onClick={() => openTrackOrder()}
              className={linkClass}
            >
              Track Order (Pathao/Steadfast)
            </button>
            <button type="button" onClick={openSupport} className={linkClass}>
              7-Day Replacement
            </button>
            <button
              type="button"
              onClick={() => scrollToSection('faq-section')}
              className={linkClass}
            >
              Delivery &amp; COD FAQ
            </button>
            <button type="button" onClick={openChallenge} className={linkClass}>
              30-Day Challenge Plan
            </button>
          </div>

          <div className="col-span-2 pt-2 space-y-1.5">
            <div className="font-display text-[11px] uppercase tracking-widest text-[#c8c6c5]">
              Payment Options
            </div>
            <div className="text-xs text-[#e5e2e1] flex flex-wrap items-center gap-2">
              <span>bKash</span>
              <span aria-hidden="true">·</span>
              <span>Nagad</span>
              <span aria-hidden="true">·</span>
              <span className="text-[#ff5628] font-semibold">Cash on Delivery</span>
            </div>
          </div>
        </div>

        {/* Direct HQ Support */}
        <div className="lg:col-span-3 p-5 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex flex-col justify-between gap-3">
          <div className="space-y-2.5">
            <span className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-bold block">
              Direct HQ Support
            </span>
            <div className="flex items-center gap-2 text-sm text-[#e5e2e1]">
              <Phone className="w-4 h-4 text-[#ff5628] shrink-0" />
              <span className="tabular-nums">+880 1894-920111 (9 AM - 11 PM)</span>
            </div>
            <div className="flex items-center gap-2 text-sm text-[#e5e2e1]">
              <MessageSquare className="w-4 h-4 text-[#ff5628] shrink-0" />
              <span className="tabular-nums">WhatsApp: +880 1711-449900</span>
            </div>
            <div className="flex items-start gap-2 text-xs text-[#c8c6c5]">
              <MapPin className="w-4 h-4 text-[#ff5628] shrink-0 mt-0.5" />
              <span>House 42, Road 11, Banani, Dhaka-1213</span>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-8 pt-6 border-t border-[#2a2a2a]/60 flex flex-col sm:flex-row items-center justify-between gap-2 text-center">
        <div className="font-display text-sm uppercase tracking-wider text-[#e5e2e1]">
          Forge Nation <span className="text-[#ff5628]">·</span> Bangladesh
        </div>
        <div className="text-xs text-[#c8c6c5]">
          © {new Date().getFullYear()} Forge Nation Bangladesh. All Rights Reserved.
        </div>
      </div>
    </footer>
  );
}
