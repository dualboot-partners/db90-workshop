"use client";

import { validateCouponAction } from "@/server-actions/couponActions";
import type { ActionResponse } from "@/types/actions";
import type { CartItem } from "@/types/cart";
import type { AppliedCoupon, CouponErrorCode } from "@/types/coupon";
import type { OrderSummary } from "@/types/orderSummary";
import { calculateOrderSummary } from "@/utils/discountUtils";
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

export type CouponFeedbackType = "success" | "error" | null;

interface CartContextValue {
  items: CartItem[];
  appliedCoupon: AppliedCoupon | null;
  couponFeedbackType: CouponFeedbackType;
  couponFeedbackKey: string | null;
  isValidatingCoupon: boolean;
  addItem: (item: Omit<CartItem, "quantity">, quantity?: number) => void;
  removeItem: (productId: string) => void;
  updateQuantity: (productId: string, quantity: number) => void;
  clearCart: () => void;
  applyCoupon: (code: string) => Promise<void>;
  removeCoupon: () => void;
  clearCouponFeedback: () => void;
  getOrderSummary: () => OrderSummary;
  getItemCount: () => number;
}

const CartContext = createContext<CartContextValue | null>(null);

function isLegacyCartItem(item: unknown): item is {
  productId: string;
  name: string;
  price: number;
  imageUrl: string;
  quantity: number;
} {
  return (
    typeof item === "object" &&
    item !== null &&
    "price" in item &&
    typeof (item as { price: unknown }).price === "number" &&
    !("originalUnitPrice" in item)
  );
}

function normalizeCartItem(item: unknown): CartItem | null {
  if (typeof item !== "object" || item === null) return null;

  if (isLegacyCartItem(item)) {
    return {
      productId: item.productId,
      name: item.name,
      imageUrl: item.imageUrl,
      quantity: item.quantity,
      originalUnitPrice: item.price,
      productDiscountPercentage: null
    };
  }

  if (
    "productId" in item &&
    "quantity" in item &&
    "originalUnitPrice" in item &&
    typeof item.productId === "string" &&
    typeof item.quantity === "number" &&
    typeof item.originalUnitPrice === "number"
  ) {
    const record = item as CartItem;
    return {
      productId: record.productId,
      name: record.name,
      imageUrl: record.imageUrl,
      quantity: record.quantity,
      originalUnitPrice: record.originalUnitPrice,
      productDiscountPercentage: record.productDiscountPercentage ?? null
    };
  }

  return null;
}

function loadCartFromStorage(): CartItem[] {
  if (typeof globalThis.window === "undefined") return [];
  try {
    const raw = globalThis.localStorage.getItem(CART_STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as unknown;
    if (!Array.isArray(parsed)) return [];
    return parsed
      .map(normalizeCartItem)
      .filter((item): item is CartItem => item !== null);
  } catch {
    return [];
  }
}

function loadCouponFromStorage(): AppliedCoupon | null {
  if (typeof globalThis.window === "undefined") return null;
  try {
    const raw = globalThis.localStorage.getItem(COUPON_STORAGE_KEY);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as unknown;
    if (
      typeof parsed === "object" &&
      parsed !== null &&
      "code" in parsed &&
      "percentage" in parsed &&
      typeof parsed.code === "string" &&
      typeof parsed.percentage === "number"
    ) {
      return { code: parsed.code, percentage: parsed.percentage };
    }
    return null;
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

function saveCouponToStorage(coupon: AppliedCoupon | null): void {
  if (typeof globalThis.window === "undefined") return;
  try {
    if (coupon) {
      globalThis.localStorage.setItem(
        COUPON_STORAGE_KEY,
        JSON.stringify(coupon)
      );
    } else {
      globalThis.localStorage.removeItem(COUPON_STORAGE_KEY);
    }
  } catch {
    // ignore storage errors
  }
}

function getCouponFeedbackKey(errorCode: CouponErrorCode): string {
  switch (errorCode) {
    case "INVALID_CODE":
      return "couponErrorInvalid";
    case "EXPIRED_CODE":
      return "couponErrorExpired";
    case "ALREADY_USED":
      return "couponErrorAlreadyUsed";
    default:
      return "couponErrorInvalid";
  }
}

interface CartProviderProps {
  readonly children: React.ReactNode;
}

export function CartProvider({
  children
}: Readonly<CartProviderProps>): React.ReactElement {
  const [items, setItems] = useState<CartItem[]>([]);
  const [appliedCoupon, setAppliedCoupon] = useState<AppliedCoupon | null>(
    null
  );
  const [couponFeedbackType, setCouponFeedbackType] =
    useState<CouponFeedbackType>(null);
  const [couponFeedbackKey, setCouponFeedbackKey] = useState<string | null>(
    null
  );
  const [isValidatingCoupon, setIsValidatingCoupon] = useState(false);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setItems(loadCartFromStorage());
    setAppliedCoupon(loadCouponFromStorage());
    setMounted(true);
  }, []);

  useEffect(() => {
    if (mounted) saveCartToStorage(items);
  }, [items, mounted]);

  useEffect(() => {
    if (mounted) saveCouponToStorage(appliedCoupon);
  }, [appliedCoupon, mounted]);

  useEffect(() => {
    if (!mounted || items.length > 0 || appliedCoupon == null) return;
    setCouponFeedbackType(null);
    setCouponFeedbackKey(null);
    setAppliedCoupon(null);
  }, [items.length, appliedCoupon, mounted]);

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
    setAppliedCoupon(null);
    setCouponFeedbackType(null);
    setCouponFeedbackKey(null);
  }, []);

  const clearCouponFeedback = useCallback(() => {
    setCouponFeedbackType(null);
    setCouponFeedbackKey(null);
  }, []);

  const removeCoupon = useCallback(() => {
    setAppliedCoupon(null);
    setCouponFeedbackType(null);
    setCouponFeedbackKey(null);
  }, []);

  const applyCoupon = useCallback(async (code: string) => {
    setIsValidatingCoupon(true);
    setCouponFeedbackType(null);
    setCouponFeedbackKey(null);

    try {
      const result = await validateCouponAction({ code });
      const payload = result?.data as
        | ActionResponse<
            | { code: string; percentage: number }
            | { errorCode: CouponErrorCode }
          >
        | undefined;

      if (!payload?.success) {
        setCouponFeedbackType("error");
        setCouponFeedbackKey("couponErrorNetwork");
        return;
      }

      if ("errorCode" in payload.data) {
        setCouponFeedbackType("error");
        setCouponFeedbackKey(getCouponFeedbackKey(payload.data.errorCode));
        return;
      }

      setAppliedCoupon({
        code: payload.data.code,
        percentage: payload.data.percentage
      });
      setCouponFeedbackType("success");
      setCouponFeedbackKey("couponApplied");
    } catch {
      setCouponFeedbackType("error");
      setCouponFeedbackKey("couponErrorNetwork");
    } finally {
      setIsValidatingCoupon(false);
    }
  }, []);

  const getOrderSummary = useCallback((): OrderSummary => {
    return calculateOrderSummary(items, appliedCoupon);
  }, [items, appliedCoupon]);

  const getItemCount = useCallback(() => {
    return items.reduce((sum, item) => sum + item.quantity, 0);
  }, [items]);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      appliedCoupon,
      couponFeedbackType,
      couponFeedbackKey,
      isValidatingCoupon,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      clearCouponFeedback,
      getOrderSummary,
      getItemCount
    }),
    [
      items,
      appliedCoupon,
      couponFeedbackType,
      couponFeedbackKey,
      isValidatingCoupon,
      addItem,
      removeItem,
      updateQuantity,
      clearCart,
      applyCoupon,
      removeCoupon,
      clearCouponFeedback,
      getOrderSummary,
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
