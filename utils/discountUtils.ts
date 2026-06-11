import type { CartItem } from "@/types/cart";
import type { AppliedCoupon } from "@/types/coupon";
import type { OrderSummary } from "@/types/orderSummary";
import { getDiscountedPrice } from "@/utils/productDiscount";

/**
 * Normalizes a coupon code for case-insensitive comparison.
 */
export function normalizeCouponCode(code: string): string {
  return code.trim().toUpperCase();
}

/**
 * Returns the winning discount percentage for a line item (product vs coupon, no stacking).
 * When percentages tie, the coupon wins.
 */
export function getEffectiveDiscountPercentage(
  productDiscountPercentage: number | null | undefined,
  couponDiscountPercentage: number | null | undefined
): number {
  const productDiscount = productDiscountPercentage ?? 0;
  const couponDiscount = couponDiscountPercentage ?? 0;
  return Math.max(productDiscount, couponDiscount);
}

/**
 * Returns the effective unit price for a cart line after applying the highest discount.
 */
export function getEffectiveUnitPrice(
  item: CartItem,
  couponDiscountPercentage: number | null | undefined
): number {
  const effectiveDiscount = getEffectiveDiscountPercentage(
    item.productDiscountPercentage,
    couponDiscountPercentage
  );
  if (effectiveDiscount <= 0) {
    return item.originalUnitPrice;
  }
  return getDiscountedPrice(item.originalUnitPrice, effectiveDiscount);
}

/**
 * Returns product-level savings for a single line when the product discount wins.
 */
export function getLineProductDiscountSavings(
  item: CartItem,
  couponDiscountPercentage: number | null | undefined
): number {
  const productDiscount = item.productDiscountPercentage ?? 0;
  const couponDiscount = couponDiscountPercentage ?? 0;
  if (productDiscount <= 0 || productDiscount <= couponDiscount) {
    return 0;
  }
  return item.originalUnitPrice * (productDiscount / 100) * item.quantity;
}

/**
 * Returns coupon savings for a single line when the coupon discount wins (including ties).
 */
export function getLineCouponDiscountSavings(
  item: CartItem,
  couponDiscountPercentage: number | null | undefined
): number {
  const productDiscount = item.productDiscountPercentage ?? 0;
  const couponDiscount = couponDiscountPercentage ?? 0;
  if (couponDiscount <= 0 || couponDiscount < productDiscount) {
    return 0;
  }
  return item.originalUnitPrice * (couponDiscount / 100) * item.quantity;
}

/**
 * Builds the full cart pricing breakdown for the given items and optional coupon.
 */
export function calculateOrderSummary(
  items: CartItem[],
  appliedCoupon: AppliedCoupon | null
): OrderSummary {
  const couponPercentage = appliedCoupon?.percentage ?? null;

  const subtotal = items.reduce(
    (sum, item) => sum + item.originalUnitPrice * item.quantity,
    0
  );

  const productDiscountSavings = items.reduce(
    (sum, item) => sum + getLineProductDiscountSavings(item, couponPercentage),
    0
  );

  const couponSavings = items.reduce(
    (sum, item) => sum + getLineCouponDiscountSavings(item, couponPercentage),
    0
  );

  const total = items.reduce(
    (sum, item) =>
      sum + getEffectiveUnitPrice(item, couponPercentage) * item.quantity,
    0
  );

  return {
    subtotal,
    productDiscountSavings,
    appliedCoupon,
    couponSavings,
    total
  };
}
