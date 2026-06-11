import type { DiscountSource } from "@/types/pricing";

/**
 * Rounds a currency value to two decimal places.
 */
export function roundCurrency(value: number): number {
  return Math.round(value * 100) / 100;
}

/**
 * Computes the effective unit price after applying a discount percentage.
 */
export function getEffectiveUnitPrice(
  originalPrice: number,
  effectivePercent: number
): number {
  return roundCurrency(originalPrice * (1 - effectivePercent / 100));
}

/**
 * Resolves the effective discount for a line item using Math.max.
 * On tie, coupon discount wins (discountSource = "coupon").
 */
export function resolveEffectiveDiscount(
  productDiscountPercent: number | null | undefined,
  couponDiscountPercent: number | null | undefined
): { effectivePercent: number; discountSource: DiscountSource } {
  const product = productDiscountPercent ?? 0;
  const coupon = couponDiscountPercent ?? 0;
  const effectivePercent = Math.max(product, coupon);

  if (effectivePercent === 0) {
    return { effectivePercent: 0, discountSource: "none" };
  }

  if (coupon >= product) {
    return { effectivePercent, discountSource: "coupon" };
  }

  return { effectivePercent, discountSource: "product" };
}
