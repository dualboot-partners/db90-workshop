/**
 * Single source of truth for discount and coupon calculations.
 *
 * The same functions run on the client (display) and the server
 * (recalculation + persistence) so totals never diverge. Per line the rule is
 * "the highest discount wins": `effectiveDiscount = max(productDiscount, couponDiscount)`.
 * Discounts are never stacked.
 */

/** Cart-wide coupon codes mapped to their discount percentage. */
export const VALID_COUPONS: Record<string, number> = {
  SAVE10: 10,
  SAVE20: 20
};

/** Minimal shape required to compute discounts for a cart line. */
export interface DiscountableItem {
  price: number;
  discount: number;
  quantity: number;
}

/** Aggregated totals for a cart, shared by client and server. */
export interface CartTotals {
  originalTotal: number;
  discountAmount: number;
  total: number;
  productDiscountTotal: number;
  couponDiscountTotal: number;
}

/**
 * Rounds a monetary value to two decimals. Centralized so client and server
 * produce byte-for-byte identical amounts.
 * @param value - The raw monetary value.
 * @returns The value rounded to cents.
 */
export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

/**
 * Normalizes a coupon code by trimming whitespace and upper-casing it.
 * @param code - The raw coupon code.
 * @returns The normalized code.
 */
export function normalizeCoupon(code: string): string {
  return code.trim().toUpperCase();
}

/**
 * Resolves the discount percentage for a coupon code.
 * @param code - The coupon code (any casing) or null.
 * @returns The discount percentage, or 0 when the code is missing or invalid.
 */
export function getCouponDiscount(code: string | null): number {
  if (!code) return 0;
  return VALID_COUPONS[normalizeCoupon(code)] ?? 0;
}

/**
 * Returns the winning discount for a line: the larger of the product and
 * coupon discounts. Discounts are never combined.
 * @param productDiscount - The product's own discount percentage.
 * @param couponDiscount - The active coupon's discount percentage.
 * @returns The effective discount percentage to apply.
 */
export function getEffectiveDiscount(
  productDiscount: number,
  couponDiscount: number
): number {
  return Math.max(productDiscount, couponDiscount);
}

/**
 * Applies a discount percentage to a price.
 * @param price - The original unit price.
 * @param effectivePct - The effective discount percentage (0-100).
 * @returns The discounted unit price, rounded to cents.
 */
export function getDiscountedPrice(
  price: number,
  effectivePct: number
): number {
  return roundMoney(price * (1 - effectivePct / 100));
}

/**
 * Computes the aggregated totals for a cart, applying the "highest discount
 * wins" rule per line. The discount of each line is attributed to the product
 * when the product discount wins (or ties) and to the coupon only when the
 * coupon strictly wins, so the summary can show distinct product / coupon lines.
 * @param items - The cart lines with price, discount and quantity.
 * @param couponCode - The active coupon code (any casing) or null.
 * @returns The original total, total discount, final total and the split
 * between product and coupon discounts.
 */
export function calculateCartTotals(
  items: ReadonlyArray<DiscountableItem>,
  couponCode: string | null
): CartTotals {
  const couponDiscount = getCouponDiscount(couponCode);

  let originalTotal = 0;
  let total = 0;
  let productDiscountTotal = 0;
  let couponDiscountTotal = 0;

  for (const item of items) {
    const effective = getEffectiveDiscount(item.discount, couponDiscount);
    const lineOriginal = roundMoney(item.price * item.quantity);
    const lineDiscounted = roundMoney(
      getDiscountedPrice(item.price, effective) * item.quantity
    );
    const lineDiscount = roundMoney(lineOriginal - lineDiscounted);

    originalTotal += lineOriginal;
    total += lineDiscounted;

    if (couponDiscount > item.discount) {
      couponDiscountTotal += lineDiscount;
    } else {
      productDiscountTotal += lineDiscount;
    }
  }

  originalTotal = roundMoney(originalTotal);
  total = roundMoney(total);

  return {
    originalTotal,
    discountAmount: roundMoney(originalTotal - total),
    total,
    productDiscountTotal: roundMoney(productDiscountTotal),
    couponDiscountTotal: roundMoney(couponDiscountTotal)
  };
}
