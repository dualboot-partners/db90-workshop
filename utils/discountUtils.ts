import type { CartItem } from "@/types/cart";
import type { AppliedCoupon } from "@/types/coupon";
import type {
  DiscountSource,
  LineDiscountBreakdown
} from "@/types/discount";
import type { OrderSummary } from "@/types/orderSummary";
import {
  getDiscountedPrice,
  hasProductDiscount
} from "@/utils/productDiscount";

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
 * Returns whether the product discount strictly beats the coupon for a line item.
 */
export function productDiscountBeatsCoupon(
  item: CartItem,
  couponDiscountPercentage: number | null | undefined
): boolean {
  const productDiscount = item.productDiscountPercentage ?? 0;
  const couponDiscount = couponDiscountPercentage ?? 0;
  return productDiscount > 0 && productDiscount > couponDiscount;
}

/**
 * Returns the winning discount source for a line item.
 * Ties go to the coupon.
 */
export function getLineDiscountSource(
  item: CartItem,
  couponDiscountPercentage: number | null | undefined
): DiscountSource {
  const productDiscount = item.productDiscountPercentage ?? 0;
  const couponDiscount = couponDiscountPercentage ?? 0;

  if (couponDiscount > 0 && couponDiscount >= productDiscount) {
    return "coupon";
  }
  if (productDiscount > 0) {
    return "product";
  }
  return "none";
}

/**
 * Returns per-item discount breakdown for disclosure UI and server-side parity.
 */
export function getLineDiscountBreakdown(
  item: CartItem,
  appliedCoupon: AppliedCoupon | null
): LineDiscountBreakdown {
  const couponDiscountPercentage = appliedCoupon?.percentage ?? 0;
  const productDiscountPercentage = item.productDiscountPercentage ?? 0;
  const source = getLineDiscountSource(item, couponDiscountPercentage);

  return {
    item,
    source,
    effectivePercentage: getEffectiveDiscountPercentage(
      item.productDiscountPercentage,
      couponDiscountPercentage
    ),
    productDiscountPercentage,
    couponDiscountPercentage
  };
}

/**
 * Returns cart lines where the product discount beats the active coupon.
 */
export function getItemsWhereProductBeatsCoupon(
  items: CartItem[],
  appliedCoupon: AppliedCoupon | null
): CartItem[] {
  if (!appliedCoupon) return [];
  return items.filter((item) =>
    productDiscountBeatsCoupon(item, appliedCoupon.percentage)
  );
}

/**
 * Returns whether any line item keeps a higher product discount than the coupon.
 */
export function hasAnyProductDiscountBeatsCoupon(
  items: CartItem[],
  appliedCoupon: AppliedCoupon | null
): boolean {
  return getItemsWhereProductBeatsCoupon(items, appliedCoupon).length > 0;
}

/**
 * Returns whether a line item should show a product-only discount note in the cart.
 */
export function shouldShowCartDiscNote(
  item: CartItem,
  appliedCoupon: AppliedCoupon | null
): boolean {
  return (
    appliedCoupon != null &&
    productDiscountBeatsCoupon(item, appliedCoupon.percentage)
  );
}

/**
 * Returns whether a line item should show a discount tag in checkout.
 */
export function shouldShowCheckoutDiscTag(
  item: CartItem,
  appliedCoupon: AppliedCoupon | null
): boolean {
  if (appliedCoupon) {
    return getLineDiscountSource(item, appliedCoupon.percentage) !== "none";
  }
  return hasProductDiscount(item.productDiscountPercentage);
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
