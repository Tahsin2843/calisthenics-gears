import { Banknote, Wallet, RefreshCw, Truck } from 'lucide-react';

const ITEMS = [
  { icon: Banknote, title: 'Cash on Delivery', sub: 'Inspect before pay' },
  { icon: Wallet, title: 'bKash / Nagad', sub: 'Instant safe checkout' },
  { icon: RefreshCw, title: '7-Day Exchange', sub: 'Hassle-free guarantee' },
  { icon: Truck, title: 'Free Delivery', sub: 'Included in price, all BD' },
];

export default function TrustStrip() {
  return (
    <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-2.5 sm:gap-4">
          {ITEMS.map((item) => {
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
  );
}
