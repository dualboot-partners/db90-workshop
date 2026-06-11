"use client";

import type { CartItem } from "@/types/cart";
import { calculateCartTotals, type CartTotals } from "@/utils/discountUtils";
import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState
} from "react";

const CART_STORAGE_KEY = "cart";
const COUPON_STORAGE_KEY = "coupon";

interface CartContextValue {
  items: CartItem[];
  couponCode: string | null;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  applyCoupon: (code: string) => void;
  removeCoupon: () => void;
  clearCart: () => void;
  getSubtotal: () => number;
  getTotals: () => CartTotals;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function loadCartFromStorage(): CartItem[] {
  if (typeof globalThis.window === "undefined") return [];
  try {
    const raw = globalThis.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (item): item is Omit<CartItem, "discount"> & { discount?: unknown } =>
          typeof item === "object" &&
          item !== null &&
          "productId" in item &&
          "quantity" in item &&
          "price" in item &&
          typeof item.productId === "string" &&
          typeof item.quantity === "number" &&
          typeof item.price === "number"
      )
      .map((item) => ({
        ...item,
        discount: typeof item.discount === "number" ? item.discount : 0
      }));
  } catch {
    return [];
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

function loadCouponFromStorage(): string | null {
  if (typeof globalThis.window === "undefined") return null;
  try {
    return globalThis.localStorage.getItem(COUPON_STORAGE_KEY);
  } catch {
    return null;
  }
}

function saveCouponToStorage(couponCode: string | null): void {
  if (typeof globalThis.window === "undefined") return;
  try {
    if (couponCode) {
      globalThis.localStorage.setItem(COUPON_STORAGE_KEY, couponCode);
    } else {
      globalThis.localStorage.removeItem(COUPON_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

interface CartProviderProps {
  readonly children: React.ReactNode;
}

export function CartProvider({
  children
}: Readonly<CartProviderProps>): React.ReactElement {
  const [items, setItems] = useState<CartItem[]>([]);
  const [couponCode, setCouponCode] = useState<string | null>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setCouponCode(loadCouponFromStorage());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveCartToStorage(items);
  }, [items, mounted]);

  useEffect(() => {
    if (mounted) saveCouponToStorage(couponCode);
  }, [couponCode, mounted]);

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

  const applyCoupon = useCallback((code: string) => {
    setCouponCode(code);
  }, []);

  const removeCoupon = useCallback(() => {
    setCouponCode(null);
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
    setCouponCode(null);
  }, []);

  const getSubtotal = useCallback(() => {
    return items.reduce((sum, item) => sum + item.price * item.quantity, 0);
  }, [items]);

  const getTotals = useCallback(() => {
    return calculateCartTotals(items, couponCode);
  }, [items, couponCode]);

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      couponCode,
      addItem,
      removeItem,
      updateQuantity,
      applyCoupon,
      removeCoupon,
      clearCart,
      getSubtotal,
      getTotals,
      getItemCount
    }),
    [
      items,
      couponCode,
      addItem,
      removeItem,
      updateQuantity,
      applyCoupon,
      removeCoupon,
      clearCart,
      getSubtotal,
      getTotals,
      getItemCount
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
