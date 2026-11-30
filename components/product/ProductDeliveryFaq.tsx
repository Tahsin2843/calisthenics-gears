import { Truck, PackageOpen, RefreshCw, ChevronDown } from 'lucide-react';
import { DELIVERY_INFO, type FaqItem } from '@/lib/catalog';

interface ProductDeliveryFaqProps {
  faqs?: FaqItem[];
}

export default function ProductDeliveryFaq({ faqs }: ProductDeliveryFaqProps) {
  const delivery = [
    {
      icon: Truck,
      title: DELIVERY_INFO.dhaka.label,
      line: DELIVERY_INFO.dhaka.time,
      sub: `via ${DELIVERY_INFO.dhaka.courier}`,
    },
    {
      icon: Truck,
      title: DELIVERY_INFO.outside.label,
      line: DELIVERY_INFO.outside.time,
      sub: `via ${DELIVERY_INFO.outside.courier}`,
    },
    {
      icon: PackageOpen,
      title: 'Open-Box Delivery',
      line: 'Inspect before you pay',
      sub: 'Cash on delivery nationwide',
    },
    {
      icon: RefreshCw,
      title: '7-Day Exchange',
      line: 'Replacement for flaws or fit issues',
      sub: 'Message us on WhatsApp',
    },
  ];

  return (
    <section className="w-full bg-[#1c1b1b] border-y border-[#2a2a2a]/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 flex flex-col gap-8">
        <div className="flex flex-col gap-5">
          <div>
            <div className="font-display text-xs uppercase text-[#ff5628] tracking-widest font-semibold mb-1.5">
              Shipping &amp; Returns
            </div>
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
              Delivery Across Bangladesh
            </h2>
            <p className="text-sm text-[#c8c6c5] mt-1">
              {DELIVERY_INFO.priceNote}.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
            {delivery.map((d) => {
              const Icon = d.icon;
              return (
                <div
                  key={d.title}
                  className="p-4 rounded-lg bg-[#201f1f] border border-[#2a2a2a] flex items-start gap-3"
                >
                  <div className="w-10 h-10 rounded bg-[#ff5628]/15 flex items-center justify-center text-[#ff5628] shrink-0">
                    <Icon className="w-5 h-5" />
                  </div>
                  <div className="min-w-0">
                    <h3 className="font-display text-base uppercase text-[#e5e2e1] font-semibold leading-tight">
                      {d.title}
                    </h3>
                    <p className="text-sm text-[#e5e2e1] mt-1">{d.line}</p>
                    <p className="text-xs text-[#c8c6c5] mt-0.5">{d.sub}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>

        {!!faqs?.length && (
          <div className="flex flex-col gap-5">
            <h2 className="font-display text-3xl sm:text-4xl font-bold uppercase text-[#e5e2e1] leading-tight">
              Frequently Asked Questions
            </h2>
            <div className="max-w-3xl space-y-2.5">
              {faqs.map((f) => (
                <details
                  key={f.id}
                  className="group rounded-lg bg-[#201f1f] border border-[#2a2a2a] open:border-[#5c4039]"
                >
                  <summary className="flex items-center justify-between gap-3 p-4 cursor-pointer list-none [&::-webkit-details-marker]:hidden">
                    <span className="font-display text-base uppercase text-[#e5e2e1] font-semibold leading-tight">
                      {f.question}
                    </span>
                    <ChevronDown className="w-5 h-5 text-[#ff5628] shrink-0 transition-transform group-open:rotate-180" />
                  </summary>
                  <p className="px-4 pb-4 text-sm text-[#c8c6c5] leading-relaxed">
                    {f.answer}
                  </p>
                </details>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
