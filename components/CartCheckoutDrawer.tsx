'use client';
 
import { useState } from 'react';
import {
  X,
  Plus,
  Minus,
  Trash2,
  ShoppingBag,
  Truck,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  Tag,
} from 'lucide-react';
import {
  CartItem,
  BD_DIVISIONS,
  OrderRecord,
  formatBDT,
} from '@/lib/catalog';
import SafeProductImage from './SafeProductImage';
 
interface CartCheckoutDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  items: CartItem[];
  onUpdateQty: (id: string, variant: string, delta: number) => void;
  onRemoveItem: (id: string, variant: string) => void;
  appliedPromo: string;
  onApplyPromo: (code: string) => boolean;
  onPlaceOrder: (order: Omit<OrderRecord, 'orderId' | 'statusStep' | 'createdAt' | 'etaText'>) => OrderRecord;
  onTrackNewOrder: (orderId: string) => void;
}
 
export default function CartCheckoutDrawer({
  isOpen,
  onClose,
  items,
  onUpdateQty,
  onRemoveItem,
  appliedPromo,
  onApplyPromo,
  onPlaceOrder,
  onTrackNewOrder,
}: CartCheckoutDrawerProps) {
  const [step, setStep] = useState<'cart' | 'checkout' | 'confirmed'>('cart');
  const [promoInput, setPromoInput] = useState('');
  const [promoFeedback, setPromoFeedback] = useState<string | null>(null);
 
  const [customerName, setCustomerName] = useState('');
  const [phone, setPhone] = useState('');
  const [division, setDivision] = useState('Dhaka Metro');
  const [address, setAddress] = useState('');
  const [paymentMethod, setPaymentMethod] = useState<'cod' | 'bkash' | 'nagad'>('cod');
  const [formError, setFormError] = useState<string | null>(null);
  const [placedOrder, setPlacedOrder] = useState<OrderRecord | null>(null);
 
  if (!isOpen) return null;
 
  const subtotal = items.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const discount = appliedPromo === 'FORGE100' && subtotal > 0 ? 100 : 0;
  const total = Math.max(0, subtotal - discount);
 
  const handleApplyPromo = (e: React.FormEvent) => {
    e.preventDefault();
    const ok = onApplyPromo(promoInput.trim().toUpperCase());
    if (ok) {
      setPromoFeedback('FORGE100 applied — ৳100 discount unlocked.');
    } else {
      setPromoFeedback('Invalid code. Try FORGE100 for ৳100 off.');
    }
  };
 
  const handleSubmitOrder = (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);
 
    const cleanedPhone = phone.replace(/[^0-9]/g, '');
    if (!customerName.trim()) {
      setFormError('Please enter your full name.');
      return;
    }
    if (!/^01[3-9][0-9]{8}$/.test(cleanedPhone)) {
      setFormError('Enter a valid 11-digit Bangladeshi mobile number (e.g. 017XXXXXXXX).');
      return;
    }
    if (!address.trim() || address.trim().length < 8) {
      setFormError('Please enter your house/road/area delivery address.');
      return;
    }
 
    const order = onPlaceOrder({
      customerName: customerName.trim(),
      phone: cleanedPhone,
      division,
      address: address.trim(),
      paymentMethod,
      courier: division === 'Dhaka Metro' ? 'Pathao Express' : 'Steadfast Courier',
      items,
      subtotal,
      discount,
      deliveryFee: 0,
      total,
    });
 
    setPlacedOrder(order);
    setStep('confirmed');
  };
 
  const resetAndClose = () => {
    setStep('cart');
    setFormError(null);
    onClose();
  };
 
  return (
    <div
      className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Shopping Bag and Checkout"
    >
      <div className="w-full max-w-md h-full bg-[#131313] border-l border-[#2a2a2a] flex flex-col shadow-2xl">
        {/* Drawer Header */}
        <div className="px-5 py-4 bg-[#1c1b1b] border-b border-[#2a2a2a] flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <ShoppingBag className="w-5 h-5 text-[#ff5628]" />
            <h2 className="font-display text-lg font-bold uppercase tracking-wide text-[#e5e2e1]">
              {step === 'cart' && `Your Gear Bag (${items.reduce((a, b) => a + b.quantity, 0)})`}
              {step === 'checkout' && 'Open-Box COD Checkout'}
              {step === 'confirmed' && 'Order Confirmed'}
            </h2>
          </div>
          <button
            type="button"
            onClick={resetAndClose}
            aria-label="Close bag"
            className="w-10 h-10 flex items-center justify-center rounded-full text-[#c8c6c5] hover:text-[#e5e2e1] hover:bg-[#2a2a2a] transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>
 
        {/* Body */}
        <div className="flex-1 overflow-y-auto p-5 space-y-4">
          {step === 'confirmed' && placedOrder ? (
            <div className="space-y-5 py-4">
              <div className="p-5 rounded-lg bg-[#201f1f] border border-[#ff5628]/40 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-[#ff5628]/20 text-[#ff5628] flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-7 h-7" />
                </div>
                <div className="font-display text-xs uppercase tracking-widest text-[#ffb4a1]">
                  {placedOrder.courier} Assigned
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-[#e5e2e1]">
                  Order #{placedOrder.orderId} Confirmed
                </h3>
                <p className="text-sm text-[#c8c6c5]">
                  {placedOrder.etaText}. Our Banani dispatch hub will SMS you before rider pickup.
                </p>
              </div>
 
              <div className="p-4 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] space-y-2.5 text-sm">
                <div className="flex justify-between text-[#c8c6c5]">
                  <span>Recipient</span>
                  <span className="text-[#e5e2e1] font-medium">{placedOrder.customerName}</span>
                </div>
                <div className="flex justify-between text-[#c8c6c5]">
                  <span>Mobile</span>
                  <span className="text-[#e5e2e1] tabular-nums">{placedOrder.phone}</span>
                </div>
                <div className="flex justify-between text-[#c8c6c5]">
                  <span>Zone</span>
                  <span className="text-[#e5e2e1]">{placedOrder.division}</span>
                </div>
                <div className="flex justify-between text-[#c8c6c5]">
                  <span>Payment</span>
                  <span className="text-[#ffb4a1] uppercase font-display text-xs tracking-wider">
                    {placedOrder.paymentMethod === 'cod'
                      ? 'Cash on Delivery (Open Box)'
                      : placedOrder.paymentMethod}
                  </span>
                </div>
                <div className="pt-2 border-t border-[#2a2a2a] flex justify-between font-display text-lg font-bold text-[#ff5628] tabular-nums">
                  <span>Payable Total</span>
                  <span>{formatBDT(placedOrder.total)}</span>
                </div>
              </div>
 
              <div className="space-y-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const id = placedOrder.orderId;
                    resetAndClose();
                    onTrackNewOrder(id);
                  }}
                  className="w-full h-12 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 transition-colors cursor-pointer"
                >
                  <Truck className="w-4 h-4" />
                  <span>Track Live Shipment</span>
                </button>
                <button
                  type="button"
                  onClick={resetAndClose}
                  className="w-full h-11 bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs font-semibold uppercase tracking-wider rounded-full transition-colors cursor-pointer"
                >
                  Continue Shopping
                </button>
              </div>
            </div>
          ) : items.length === 0 ? (
            <div className="py-16 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-[#201f1f] text-[#c8c6c5] flex items-center justify-center mx-auto">
                <ShoppingBag className="w-6 h-6" />
              </div>
              <h3 className="font-display text-xl uppercase text-[#e5e2e1]">
                Your Gear Bag Is Empty
              </h3>
              <p className="text-sm text-[#c8c6c5] max-w-xs mx-auto">
                Add a doorway bar, hand grippers, or a starter kit combo. Delivery is free across Bangladesh, included in the price.
              </p>
              <button
                type="button"
                onClick={resetAndClose}
                className="px-6 h-11 bg-[#ff5628] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full cursor-pointer"
              >
                Browse Gear
              </button>
            </div>
          ) : step === 'cart' ? (
            <>
              {/* Free Delivery Note */}
              <div className="p-3 rounded-lg bg-[#1c1b1b] border border-[#2a2a2a] flex items-center gap-2.5 text-xs text-[#c8c6c5]">
                <Truck className="w-4 h-4 text-[#ff5628] shrink-0" />
                <span>
                  Free delivery all over Bangladesh. Included in the price.
                </span>
              </div>
 
              {/* Items List */}
              <div className="space-y-3">
                {items.map((item) => (
                  <div
                    key={`${item.id}-${item.variant}`}
                    className="p-3 rounded-lg bg-[#201f1f] border border-[#2a2a2a] flex gap-3"
                  >
                    <div className="relative w-20 h-20 rounded bg-[#0e0e0e] overflow-hidden shrink-0">
                      <SafeProductImage
                        src={item.image}
                        alt={item.name}
                        title={item.name}
                        sizes="80px"
                      />
                    </div>
                    <div className="flex-1 min-w-0 flex flex-col justify-between">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <h4 className="font-display text-sm uppercase text-[#e5e2e1] truncate">
                            {item.name}
                          </h4>
                          <p className="text-[11px] text-[#c8c6c5] truncate">
                            {item.variant}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.id, item.variant)}
                          aria-label={`Remove ${item.name}`}
                          className="text-[#c8c6c5] hover:text-[#ffb4ab] p-1 cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
 
                      <div className="flex items-center justify-between pt-2">
                        <div className="flex items-center bg-[#1c1b1b] border border-[#2a2a2a] rounded-full h-8 px-1">
                          <button
                            type="button"
                            aria-label="Decrease item quantity"
                            onClick={() => onUpdateQty(item.id, item.variant, -1)}
                            className="w-7 h-7 flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
                          >
                            <Minus className="w-3.5 h-3.5" />
                          </button>
                          <span className="w-6 text-center text-xs font-bold text-[#e5e2e1] tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label="Increase item quantity"
                            onClick={() => onUpdateQty(item.id, item.variant, 1)}
                            className="w-7 h-7 flex items-center justify-center text-[#c8c6c5] hover:text-[#e5e2e1] cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" />
                          </button>
                        </div>
 
                        <div className="text-right">
                          <div className="font-display text-base font-bold text-[#ff5628] tabular-nums">
                            {formatBDT(item.price * item.quantity)}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
 
              {/* Promo Code Box */}
              <form onSubmit={handleApplyPromo} className="space-y-1.5 pt-1">
                <div className="flex gap-2">
                  <div className="relative flex-1">
                    <Tag className="w-3.5 h-3.5 text-[#c8c6c5] absolute left-3 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      value={promoInput}
                      onChange={(e) => setPromoInput(e.target.value)}
                      placeholder="Voucher code (try FORGE100)"
                      className="w-full h-10 pl-8 pr-3 rounded bg-[#1c1b1b] border border-[#2a2a2a] text-xs text-[#e5e2e1] placeholder:text-[#c8c6c5]/70 outline-none focus:border-[#ff5628]"
                    />
                  </div>
                  <button
                    type="submit"
                    className="h-10 px-4 rounded bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs uppercase tracking-wider cursor-pointer"
                  >
                    Apply
                  </button>
                </div>
                {promoFeedback && (
                  <p className="text-xs text-[#ffb4a1]">{promoFeedback}</p>
                )}
              </form>
            </>
          ) : (
            /* Checkout Form */
            <form id="cod-checkout-form" onSubmit={handleSubmitOrder} className="space-y-4">
              <div className="p-3 rounded-lg bg-[#201f1f] border border-[#2a2a2a] flex items-center gap-2.5 text-xs text-[#c8c6c5]">
                <ShieldCheck className="w-4 h-4 text-[#ff5628] shrink-0" />
                <span>
                  Open-Box Delivery: inspect steel build quality with the rider before paying.
                </span>
              </div>
 
              {formError && (
                <div className="p-3 rounded bg-[#93000a]/60 border border-[#ffb4ab]/40 text-xs text-[#ffdad6]">
                  {formError}
                </div>
              )}
 
              <div className="space-y-1.5">
                <label className="block font-display text-xs uppercase tracking-wider text-[#c8c6c5]">
                  Full Name
                </label>
                <input
                  type="text"
                  required
                  value={customerName}
                  onChange={(e) => setCustomerName(e.target.value)}
                  placeholder="e.g. Tanvir Rahman"
                  className="w-full h-11 px-3.5 rounded bg-[#1c1b1b] border border-[#2a2a2a] text-sm text-[#e5e2e1] placeholder:text-[#c8c6c5]/60 outline-none focus:border-[#ff5628]"
                />
              </div>
 
              <div className="space-y-1.5">
                <label className="block font-display text-xs uppercase tracking-wider text-[#c8c6c5]">
                  Bangladeshi Mobile Number
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="017XXXXXXXX"
                  className="w-full h-11 px-3.5 rounded bg-[#1c1b1b] border border-[#2a2a2a] text-sm text-[#e5e2e1] placeholder:text-[#c8c6c5]/60 outline-none focus:border-[#ff5628] tabular-nums"
                />
              </div>
 
              <div className="space-y-1.5">
                <label className="block font-display text-xs uppercase tracking-wider text-[#c8c6c5]">
                  Division / Delivery Zone
                </label>
                <select
                  value={division}
                  onChange={(e) => setDivision(e.target.value)}
                  className="w-full h-11 px-3.5 rounded bg-[#1c1b1b] border border-[#2a2a2a] text-sm text-[#e5e2e1] outline-none focus:border-[#ff5628]"
                >
                  {BD_DIVISIONS.map((div) => (
                    <option key={div} value={div}>
                      {div}
                    </option>
                  ))}
                </select>
              </div>
 
              <div className="space-y-1.5">
                <label className="block font-display text-xs uppercase tracking-wider text-[#c8c6c5]">
                  Full Street Address
                </label>
                <textarea
                  rows={2}
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  placeholder="House, Road, Block/Sector, Thana"
                  className="w-full p-3 rounded bg-[#1c1b1b] border border-[#2a2a2a] text-sm text-[#e5e2e1] placeholder:text-[#c8c6c5]/60 outline-none focus:border-[#ff5628]"
                />
              </div>
 
              <div className="space-y-1.5">
                <label className="block font-display text-xs uppercase tracking-wider text-[#c8c6c5]">
                  Payment Method
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {[
                    { id: 'cod' as const, label: 'Cash on Delivery' },
                    { id: 'bkash' as const, label: 'bKash' },
                    { id: 'nagad' as const, label: 'Nagad' },
                  ].map((method) => (
                    <button
                      key={method.id}
                      type="button"
                      onClick={() => setPaymentMethod(method.id)}
                      className={`h-11 px-2 rounded text-xs font-display uppercase tracking-wider border transition-colors cursor-pointer ${
                        paymentMethod === method.id
                          ? 'bg-[#ff5628]/20 border-[#ff5628] text-[#e5e2e1]'
                          : 'bg-[#1c1b1b] border-[#2a2a2a] text-[#c8c6c5]'
                      }`}
                    >
                      {method.label}
                    </button>
                  ))}
                </div>
              </div>
            </form>
          )}
        </div>
 
        {/* Sticky Drawer Footer */}
        {items.length > 0 && step !== 'confirmed' && (
          <div className="p-5 bg-[#1c1b1b] border-t border-[#2a2a2a] space-y-3">
            <div className="space-y-1.5 text-sm">
              <div className="flex justify-between text-[#c8c6c5]">
                <span>Subtotal</span>
                <span className="tabular-nums">{formatBDT(subtotal)}</span>
              </div>
              {discount > 0 && (
                <div className="flex justify-between text-[#ffb4a1]">
                  <span>Voucher (FORGE100)</span>
                  <span className="tabular-nums">-{formatBDT(discount)}</span>
                </div>
              )}
              <div className="flex justify-between text-[#c8c6c5]">
                <span>Delivery</span>
                <span className="text-[#ffb4a1]">Free · Included in price</span>
              </div>
              <div className="pt-2 border-t border-[#2a2a2a] flex justify-between items-baseline">
                <span className="font-display text-base uppercase text-[#e5e2e1]">
                  Total Payable
                </span>
                <span className="font-display text-2xl font-bold text-[#ff5628] tabular-nums">
                  {formatBDT(total)}
                </span>
              </div>
            </div>
 
            {step === 'cart' ? (
              <button
                type="button"
                onClick={() => setStep('checkout')}
                className="w-full h-12 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 transition-colors shadow-[0_0_16px_rgba(255,86,40,0.35)] cursor-pointer"
              >
                <span>Proceed to COD Checkout</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            ) : (
              <div className="flex gap-2">
                <button
                  type="button"
                  onClick={() => setStep('cart')}
                  className="h-12 px-4 bg-[#2a2a2a] hover:bg-[#353534] text-[#e5e2e1] font-display text-xs uppercase tracking-wider rounded-full cursor-pointer"
                >
                  Back
                </button>
                <button
                  type="submit"
                  form="cod-checkout-form"
                  className="flex-1 h-12 bg-[#ff5628] hover:bg-[#ff6e45] text-[#2b0600] font-display text-sm font-bold uppercase tracking-wider rounded-full flex items-center justify-center gap-2 transition-colors shadow-[0_0_16px_rgba(255,86,40,0.35)] cursor-pointer"
                >
                  <span>Confirm Order · {formatBDT(total)}</span>
                </button>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
 