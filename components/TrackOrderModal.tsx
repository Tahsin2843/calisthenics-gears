'use client';

import { useState } from 'react';
import {
  X,
  Truck,
  CheckCircle2,
  Package,
  MapPin,
  Search,
} from 'lucide-react';
import { OrderRecord, formatBDT } from '@/lib/catalog';

interface TrackOrderModalProps {
  isOpen: boolean;
  initialOrderId?: string;
  orders: OrderRecord[];
  onClose: () => void;
}

const STEPS = [
  { label: 'Order Placed', detail: 'Verified via Forge Nation BD' },
  { label: 'Packed at Banani Hub', detail: 'Quality & weight gauge checked' },
  { label: 'Courier Dispatched', detail: 'Handed over to Pathao / Steadfast' },
  { label: 'Out for Open-Box Delivery', detail: 'Inspect box before paying rider' },
];

export default function TrackOrderModal({
  isOpen,
  initialOrderId,
  orders,
  onClose,
}: TrackOrderModalProps) {
  const defaultId = initialOrderId || orders[0]?.orderId || 'FN-8492';
  const [queryId, setQueryId] = useState(defaultId);
  const [activeId, setActiveId] = useState(defaultId);

  if (!isOpen) return null;

  const selectedOrder =
    orders.find((o) => o.orderId.toUpperCase() === activeId.toUpperCase()) ||
    null;

  const handleLookup = (e: React.FormEvent) => {
    e.preventDefault();
    setActiveId(queryId.trim().toUpperCase());
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/75 backdrop-blur-sm p-0 sm:p-4"
      role="dialog"
      aria-modal="true"
      aria-label="Track Order"
    >
      <div className="w-full max-w-lg max-h-[90vh] overflow-y-auto bg-[#1c1b1b] border border-[#2a2a2a] rounded-t-2xl sm:rounded-xl shadow-2xl">
        <div className="px-5 py-4 bg-[#201f1f] border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Truck className="w-5 h-5 text-[#ff5628]" />
            <h2 className="font-display text-lg font-bold uppercase text-[#e5e2e1]">
              Track Shipment (Pathao / Steadfast)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close tracker"
            className="w-9 h-9 rounded-full flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] hover:bg-[#2a2a2a] cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-5 space-y-5">
          <form onSubmit={handleLookup} className="flex gap-2">
            <div className="relative flex-1">
              <Search className="w-4 h-4 text-[#c8c6c5] absolute left-3 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={queryId}
                onChange={(e) => setQueryId(e.target.value)}
                placeholder="Order ID (e.g. FN-8492)"
                className="w-full h-11 pl-9 pr-3 rounded bg-[#131313] border border-[#2a2a2a] text-sm text-[#e5e2e1] uppercase outline-none focus:border-[#ff5628]"
              />
            </div>
            <button
              type="submit"
              className="h-11 px-5 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-xs font-bold uppercase tracking-wider rounded-full cursor-pointer"
            >
              Track
            </button>
          </form>

          {orders.length > 0 && (
            <div className="flex flex-wrap items-center gap-2 text-xs">
              <span className="text-[#c8c6c5]">Recent orders:</span>
              {orders.slice(0, 4).map((ord) => (
                <button
                  key={ord.orderId}
                  type="button"
                  onClick={() => {
                    setQueryId(ord.orderId);
                    setActiveId(ord.orderId);
                  }}
                  className={`px-2.5 py-1 rounded font-display tracking-wider uppercase cursor-pointer transition-colors ${
                    selectedOrder?.orderId === ord.orderId
                      ? 'bg-[#ff5628] text-[#2b0600] font-bold'
                      : 'bg-[#2a2a2a] text-[#e5e2e1] hover:bg-[#353534]'
                  }`}
                >
                  {ord.orderId}
                </button>
              ))}
            </div>
          )}

          {!selectedOrder ? (
            <div className="p-4 rounded bg-[#201f1f] border border-[#2a2a2a] text-sm text-[#c8c6c5]">
              No order found matching{' '}
              <span className="text-[#e5e2e1] font-semibold">{activeId}</span>. Check
              your SMS confirmation or try{' '}
              <span className="text-[#ffb4a1]">FN-8492</span>.
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 rounded-lg bg-[#201f1f] border border-[#2a2a2a] space-y-2">
                <div className="flex items-center justify-between">
                  <span className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
                    {selectedOrder.courier}
                  </span>
                  <span className="font-display text-sm font-bold text-[#ff5628] tabular-nums">
                    #{selectedOrder.orderId}
                  </span>
                </div>
                <div className="text-sm font-medium text-[#e5e2e1]">
                  {selectedOrder.etaText}
                </div>
                <div className="flex items-center gap-1.5 text-xs text-[#c8c6c5]">
                  <MapPin className="w-3.5 h-3.5 text-[#ff5628]" />
                  <span>
                    {selectedOrder.address}, {selectedOrder.division}
                  </span>
                </div>
              </div>

              <div className="space-y-3 pl-1">
                {STEPS.map((st, idx) => {
                  const done = idx <= selectedOrder.statusStep;
                  const current = idx === selectedOrder.statusStep;
                  return (
                    <div key={st.label} className="flex items-start gap-3">
                      <div
                        className={`w-6 h-6 rounded-full flex items-center justify-center shrink-0 mt-0.5 ${
                          done
                            ? 'bg-[#ff5628] text-[#2b0600]'
                            : 'bg-[#2a2a2a] text-[#c8c6c5]'
                        }`}
                      >
                        {done ? (
                          <CheckCircle2 className="w-3.5 h-3.5" />
                        ) : (
                          <Package className="w-3.5 h-3.5" />
                        )}
                      </div>
                      <div className="flex-1 pb-2 border-b border-[#2a2a2a]/60 last:border-b-0">
                        <div
                          className={`font-display text-sm uppercase tracking-wide ${
                            current
                              ? 'text-[#ff5628] font-bold'
                              : done
                                ? 'text-[#e5e2e1]'
                                : 'text-[#c8c6c5]/60'
                          }`}
                        >
                          {st.label}
                        </div>
                        <div className="text-xs text-[#c8c6c5]">{st.detail}</div>
                      </div>
                    </div>
                  );
                })}
              </div>

              <div className="p-3.5 rounded-lg bg-[#131313] border border-[#2a2a2a] space-y-2 text-xs">
                <div className="font-display uppercase tracking-wider text-[#c8c6c5]">
                  Items in Parcel
                </div>
                {selectedOrder.items.map((item) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="flex justify-between text-[#e5e2e1]"
                  >
                    <span>
                      {item.quantity}x {item.name}
                    </span>
                    <span className="tabular-nums">
                      {formatBDT(item.price * item.quantity)}
                    </span>
                  </div>
                ))}
                <div className="pt-2 border-t border-[#2a2a2a] flex justify-between font-display text-sm font-bold text-[#ff5628] tabular-nums">
                  <span>COD / Paid Total</span>
                  <span>{formatBDT(selectedOrder.total)}</span>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}