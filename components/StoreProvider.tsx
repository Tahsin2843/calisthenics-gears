'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from 'react';
import { usePathname, useRouter } from 'next/navigation';
import {
  SAMPLE_ORDERS,
  INITIAL_CART_ITEMS,
  PRODUCTS,
  Product,
  BundleKit,
  CartItem,
  CommunityReel,
  OrderRecord,
} from '@/lib/catalog';
import CartCheckoutDrawer from '@/components/CartCheckoutDrawer';
import TrackOrderModal from '@/components/TrackOrderModal';
import {
  SearchModal,
  MobileMenuDrawer,
  ChallengeModal,
  ReelModal,
  SupportModal,
} from '@/components/SecondaryModals';

const CART_STORAGE_KEY = 'forge_nation_cart_v1';
const ORDERS_STORAGE_KEY = 'forge_nation_orders_v1';
const PROMO_CODE = 'FORGE100';

type OrderDraft = Omit<
  OrderRecord,
  'orderId' | 'statusStep' | 'createdAt' | 'etaText'
>;

interface StoreContextValue {
  // data
  cart: CartItem[];
  cartCount: number;
  orders: OrderRecord[];
  appliedPromo: string;
  addedFeedback: Record<string, boolean>;

  // cart actions
  addProductToCart: (
    product: Product,
    variant?: string,
    quantity?: number,
    openCart?: boolean
  ) => void;
  addBundleToCart: (bundle: BundleKit, quantity?: number) => void;
  updateQty: (id: string, variant: string, delta: number) => void;
  removeItem: (id: string, variant: string) => void;
  applyPromo: (code: string) => boolean;
  unlockVipPromo: () => void;
  placeOrder: (draft: OrderDraft) => OrderRecord;

  // ui actions
  openCart: () => void;
  openSearch: () => void;
  openMenu: () => void;
  openChallenge: () => void;
  openSupport: () => void;
  openTrackOrder: (orderId?: string) => void;
  openReel: (reel: CommunityReel) => void;
  scrollToSection: (id: string) => void;
}

const StoreContext = createContext<StoreContextValue | null>(null);

export function useStore(): StoreContextValue {
  const ctx = useContext(StoreContext);
  if (!ctx) {
    throw new Error('useStore must be used inside <StoreProvider>');
  }
  return ctx;
}

export default function StoreProvider({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();

  const [cart, setCart] = useState<CartItem[]>(INITIAL_CART_ITEMS);
  const [orders, setOrders] = useState<OrderRecord[]>(SAMPLE_ORDERS);
  const [appliedPromo, setAppliedPromo] = useState('');
  const [addedFeedback, setAddedFeedback] = useState<Record<string, boolean>>({});
  const [hydrated, setHydrated] = useState(false);

  // Modals & drawers
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isChallengeOpen, setIsChallengeOpen] = useState(false);
  const [isSupportOpen, setIsSupportOpen] = useState(false);
  const [selectedReel, setSelectedReel] = useState<CommunityReel | null>(null);
  const [trackOrderState, setTrackOrderState] = useState<{
    open: boolean;
    orderId?: string;
  }>({ open: false });

  // Load saved cart + orders once, THEN allow saving.
  // (Saving before loading would overwrite what the visitor had stored.)
  useEffect(() => {
    let active = true;
    Promise.resolve().then(() => {
      if (!active) return;
      try {
        const savedCart = localStorage.getItem(CART_STORAGE_KEY);
        if (savedCart) {
          const parsed = JSON.parse(savedCart);
          if (Array.isArray(parsed)) setCart(parsed);
        }
        const savedOrders = localStorage.getItem(ORDERS_STORAGE_KEY);
        if (savedOrders) {
          const parsed = JSON.parse(savedOrders);
          if (Array.isArray(parsed) && parsed.length > 0) setOrders(parsed);
        }
      } catch {
        // ignore corrupted storage
      }
      setHydrated(true);
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart));
    } catch {
      // ignore quota errors
    }
  }, [cart, hydrated]);

  useEffect(() => {
    if (!hydrated) return;
    try {
      localStorage.setItem(ORDERS_STORAGE_KEY, JSON.stringify(orders));
    } catch {
      // ignore quota errors
    }
  }, [orders, hydrated]);

  // Works from any page: on the homepage it scrolls, elsewhere it goes home first.
  const scrollToSection = useCallback(
    (id: string) => {
      if (pathname === '/') {
        document
          .getElementById(id)
          ?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      } else {
        router.push(`/#${id}`);
      }
    },
    [pathname, router]
  );

  const triggerFeedback = useCallback((key: string) => {
    setAddedFeedback((prev) => ({ ...prev, [key]: true }));
    setTimeout(() => {
      setAddedFeedback((prev) => ({ ...prev, [key]: false }));
    }, 1600);
  }, []);

  const addProductToCart = useCallback<StoreContextValue['addProductToCart']>(
    (product, variant, quantity = 1, openCart = false) => {
      const chosenVariant = variant || product.variants[0];
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === product.id && i.variant === chosenVariant
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            id: product.id,
            name: product.name,
            variant: chosenVariant,
            price: product.price,
            originalPrice: product.originalPrice,
            quantity,
            image: product.image,
          },
        ];
      });
      triggerFeedback(product.id);
      if (openCart) setIsCartOpen(true);
    },
    [triggerFeedback]
  );

  const addBundleToCart = useCallback<StoreContextValue['addBundleToCart']>(
    (bundle, quantity = 1) => {
      const variantLabel = `${bundle.items.length}-Piece Bundle`;
      setCart((prev) => {
        const idx = prev.findIndex(
          (i) => i.id === bundle.id && i.variant === variantLabel
        );
        if (idx >= 0) {
          const next = [...prev];
          next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity };
          return next;
        }
        return [
          ...prev,
          {
            id: bundle.id,
            name: bundle.name,
            variant: variantLabel,
            price: bundle.price,
            originalPrice: bundle.originalPrice,
            quantity,
            image: bundle.image,
            isBundle: true,
          },
        ];
      });
      triggerFeedback(bundle.id);
      setIsCartOpen(true);
    },
    [triggerFeedback]
  );

  const updateQty = useCallback((id: string, variant: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((i) =>
          i.id === id && i.variant === variant
            ? { ...i, quantity: i.quantity + delta }
            : i
        )
        .filter((i) => i.quantity > 0)
    );
  }, []);

  const removeItem = useCallback((id: string, variant: string) => {
    setCart((prev) => prev.filter((i) => !(i.id === id && i.variant === variant)));
  }, []);

  const applyPromo = useCallback((code: string) => {
    if (code === PROMO_CODE) {
      setAppliedPromo(PROMO_CODE);
      return true;
    }
    return false;
  }, []);

  const unlockVipPromo = useCallback(() => setAppliedPromo(PROMO_CODE), []);

  const placeOrder = useCallback((draft: OrderDraft): OrderRecord => {
    const randomNum = Math.floor(1000 + Math.random() * 9000);
    const newOrder: OrderRecord = {
      ...draft,
      orderId: `FN-${randomNum}`,
      statusStep: 1,
      createdAt: 'Just now',
      etaText:
        draft.division === 'Dhaka Metro'
          ? 'Estimated delivery in 24-48 hours via Pathao Express'
          : 'Estimated delivery in 3-4 business days via Steadfast Courier',
    };
    setOrders((prev) => [newOrder, ...prev]);
    setCart([]);
    setAppliedPromo('');
    return newOrder;
  }, []);

  const cartCount = useMemo(
    () => cart.reduce((acc, i) => acc + i.quantity, 0),
    [cart]
  );

  const value = useMemo<StoreContextValue>(
    () => ({
      cart,
      cartCount,
      orders,
      appliedPromo,
      addedFeedback,
      addProductToCart,
      addBundleToCart,
      updateQty,
      removeItem,
      applyPromo,
      unlockVipPromo,
      placeOrder,
      openCart: () => setIsCartOpen(true),
      openSearch: () => setIsSearchOpen(true),
      openMenu: () => setIsMenuOpen(true),
      openChallenge: () => setIsChallengeOpen(true),
      openSupport: () => setIsSupportOpen(true),
      openTrackOrder: (orderId?: string) =>
        setTrackOrderState({ open: true, orderId }),
      openReel: (reel: CommunityReel) => setSelectedReel(reel),
      scrollToSection,
    }),
    [
      cart,
      cartCount,
      orders,
      appliedPromo,
      addedFeedback,
      addProductToCart,
      addBundleToCart,
      updateQty,
      removeItem,
      applyPromo,
      unlockVipPromo,
      placeOrder,
      scrollToSection,
    ]
  );

  return (
    <StoreContext.Provider value={value}>
      {children}

      <CartCheckoutDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        items={cart}
        onUpdateQty={updateQty}
        onRemoveItem={removeItem}
        appliedPromo={appliedPromo}
        onApplyPromo={applyPromo}
        onPlaceOrder={placeOrder}
        onTrackNewOrder={(orderId) => setTrackOrderState({ open: true, orderId })}
      />

      {trackOrderState.open && (
        <TrackOrderModal
          key={trackOrderState.orderId || 'default-track'}
          isOpen={trackOrderState.open}
          initialOrderId={trackOrderState.orderId}
          orders={orders}
          onClose={() => setTrackOrderState({ open: false })}
        />
      )}

      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={(p) => router.push(`/products/${p.id}`)}
        onSelectBundle={(b) => router.push(`/combos/${b.id}`)}
      />

      <MobileMenuDrawer
        isOpen={isMenuOpen}
        onClose={() => setIsMenuOpen(false)}
        onNavigate={scrollToSection}
        onOpenTrackOrder={() => setTrackOrderState({ open: true })}
        onOpenChallenge={() => setIsChallengeOpen(true)}
        onOpenSupport={() => setIsSupportOpen(true)}
      />

      <ChallengeModal
        isOpen={isChallengeOpen}
        onClose={() => setIsChallengeOpen(false)}
        onClaimCombo={() => scrollToSection('combos-section')}
      />

      <ReelModal
        reel={selectedReel}
        onClose={() => setSelectedReel(null)}
        onShopGear={(gearId) => {
          if (PRODUCTS.some((p) => p.id === gearId)) {
            router.push(`/products/${gearId}`);
          }
        }}
      />

      <SupportModal
        isOpen={isSupportOpen}
        onClose={() => setIsSupportOpen(false)}
      />
    </StoreContext.Provider>
  );
}