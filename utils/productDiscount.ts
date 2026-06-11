/** Minimum product discount % that uses the high-discount (red) visual treatment on Shop. */
export const HIGH_PRODUCT_DISCOUNT_THRESHOLD = 30;

/**
 * Returns whether a product has an active product-level discount.
 */
export function hasProductDiscount(
  discountPercentage: number | null | undefined
): boolean {
  return discountPercentage != null && discountPercentage > 0;
}

/**
 * Returns whether a product discount qualifies for the high-discount visual tier.
 */
export function isHighProductDiscount(discountPercentage: number): boolean {
  return discountPercentage >= HIGH_PRODUCT_DISCOUNT_THRESHOLD;
}

/**
 * Calculates the sale price from the original price and a percentage discount.
 */
export function getDiscountedPrice(
  originalPrice: number,
  discountPercentage: number
): number {
  return originalPrice * (1 - discountPercentage / 100);
}
