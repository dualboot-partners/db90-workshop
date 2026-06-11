"use client";

import {
  applyCoupon as applyCouponAction,
  calculateCartPricingAction
} from "@/server-actions/couponActions";
import type { ActionResponse } from "@/types/actions";
import type { CartItem, CartLineInput } from "@/types/cart";
import type { OrderPricingSummary } from "@/types/pricing";
import { getEffectiveUnitPrice } from "@/utils/pricing";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const CART_STORAGE_KEY = "cart";
const COUPON_STORAGE_KEY = "cart-coupon";

interface CartContextValue {
  items: CartItem[];
  appliedCouponCode: string | null;
  pricing: OrderPricingSummary | null;
  isPricingLoading: boolean;
  couponError: string | null;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: () => Promise<void>;
  refreshPricing: () => Promise<void>;
  getSubtotal: () => number;
  getItemCount: () => number;
  getPricingLine: (
    productId: string
  ) => OrderPricingSummary["items"][number] | undefined;
}

const CartContext = createContext<CartContextValue | null>(null);

function isValidCartItem(item: unknown): item is CartItem {
  return (
    typeof item === "object" &&
    item !== null &&
    "productId" in item &&
    "quantity" in item &&
    "originalPrice" in item &&
    typeof (item as CartItem).productId === "string" &&
    typeof (item as CartItem).quantity === "number" &&
    typeof (item as CartItem).originalPrice === "number"
  );
}

function loadCartFromStorage(): CartItem[] {
  if (typeof globalThis.window === "undefined") return [];
  try {
    const raw = globalThis.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(isValidCartItem);
  } catch {
    return [];
  }
}

function loadCouponFromStorage(): string | null {
  if (typeof globalThis.window === "undefined") return null;
  try {
    const raw = globalThis.localStorage.getItem(COUPON_STORAGE_KEY);
    return raw?.trim() || null;
  } catch {
    return null;
  }
}

function saveCartToStorage(items: CartItem[]): void {
  if (typeof globalThis.window === "undefined") return;
  try {
    globalThis.localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(items));
  } catch {
    // ignore storage errors
  }
}

function saveCouponToStorage(code: string | null): void {
  if (typeof globalThis.window === "undefined") return;
  try {
    if (code) {
      globalThis.localStorage.setItem(COUPON_STORAGE_KEY, code);
    } else {
      globalThis.localStorage.removeItem(COUPON_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function toCartLineInput(items: CartItem[]): CartLineInput[] {
  return items.map((item) => ({
    productId: item.productId,
    quantity: item.quantity
  }));
}

interface CartProviderProps {
  readonly children: React.ReactNode;
}

export function CartProvider({
  children
}: Readonly<CartProviderProps>): React.ReactElement {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCouponCode, setAppliedCouponCode] = useState<string | null>(
    null
  );
  const [pricing, setPricing] = useState<OrderPricingSummary | null>(null);
  const [isPricingLoading, setIsPricingLoading] = useState(false);
  const [couponError, setCouponError] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setAppliedCouponCode(loadCouponFromStorage());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveCartToStorage(items);
  }, [items, mounted]);

  useEffect(() => {
    if (mounted) saveCouponToStorage(appliedCouponCode);
  }, [appliedCouponCode, mounted]);

  const refreshPricing = useCallback(async () => {
    if (items.length === 0) {
      setPricing(null);
      return;
    }

    setIsPricingLoading(true);
    try {
      const result = await calculateCartPricingAction({
        items: toCartLineInput(items),
        couponCode: appliedCouponCode ?? undefined
      });
      const payload = result?.data as
        | ActionResponse<OrderPricingSummary>
        | undefined;

      if (payload?.success && payload.data) {
        setPricing(payload.data);
        if (payload.data.couponCode) {
          setAppliedCouponCode(payload.data.couponCode);
        }
      }
    } finally {
      setIsPricingLoading(false);
    }
  }, [items, appliedCouponCode]);

  useEffect(() => {
    if (!mounted) return;
    void refreshPricing();
  }, [mounted, items, appliedCouponCode, refreshPricing]);

  const applyCoupon = useCallback(
    async (code: string) => {
      if (items.length === 0) return;

      setIsPricingLoading(true);
      setCouponError(null);

      try {
        const result = await applyCouponAction({
          items: toCartLineInput(items),
          couponCode: code
        });
        const payload = result?.data as
          | ActionResponse<OrderPricingSummary>
          | undefined;

        if (payload?.success && payload.data) {
          setPricing(payload.data);
          setAppliedCouponCode(payload.data.couponCode);
          setCouponError(null);
          return;
        }

        const errorMessage =
          (payload && !payload.success ? payload.error : null) ||
          result?.serverError ||
          "Invalid coupon code";
        setCouponError(errorMessage);
      } finally {
        setIsPricingLoading(false);
      }
    },
    [items]
  );

  const removeCoupon = useCallback(async () => {
    setAppliedCouponCode(null);
    setCouponError(null);
  }, []);

  const addItem = useCallback(
    (item: Omit<CartItem, "quantity">, quantity = 1) => {
      setItems((prev) => {
        const existing = prev.find((i) => i.productId === item.productId);
        if (existing) {
          return prev.map((i) =>
            i.productId === item.productId
              ? { ...i, quantity: i.quantity + quantity }
              : i
          );
        }
        return [...prev, { ...item, quantity }];
      });
    },
    []
  );

  const removeItem = useCallback((productId: string) => {
    setItems((prev) => prev.filter((i) => i.productId !== productId));
  }, []);

  const updateQuantity = useCallback((productId: string, quantity: number) => {
    if (quantity < 1) {
      setItems((prev) => prev.filter((i) => i.productId !== productId));
      return;
    }
    setItems((prev) =>
      prev.map((i) => (i.productId === productId ? { ...i, quantity } : i))
    );
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setAppliedCouponCode(null);
    setPricing(null);
    setCouponError(null);
  }, []);

  const getSubtotal = useCallback(() => {
    if (pricing) return pricing.total;
    return items.reduce((sum, item) => {
      const unitPrice = getEffectiveUnitPrice(
        item.originalPrice,
        item.productDiscountPercent ?? 0
      );
      return sum + unitPrice * item.quantity;
    }, 0);
  }, [items, pricing]);

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const getPricingLine = useCallback(
    (productId: string) => {
      return pricing?.items.find((line) => line.productId === productId);
    },
    [pricing]
  );

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      appliedCouponCode,
      pricing,
      isPricingLoading,
      couponError,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      refreshPricing,
      getSubtotal,
      getItemCount,
      getPricingLine
    }),
    [
      items,
      appliedCouponCode,
      pricing,
      isPricingLoading,
      couponError,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      refreshPricing,
      getSubtotal,
      getItemCount,
      getPricingLine
    ]
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const ctx = useContext(CartContext);
  if (!ctx) {
    throw new Error("useCart must be used within a CartProvider");
  }
  return ctx;
}
