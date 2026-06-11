/**
 * Source of the effective discount applied to a cart line item.
 */
export type DiscountSource = "product" | "coupon" | "none";

/**
 * Pricing breakdown for a single cart line item.
 */
export interface PricingLineItem {
  productId: string;
  name: string;
  imageUrl: string;
  quantity: number;
  originalPrice: number;
  productDiscountPercent: number | null;
  couponDiscountPercent: number | null;
  effectivePercent: number;
  discountSource: DiscountSource;
  effectiveUnitPrice: number;
  lineOriginalTotal: number;
  lineEffectiveTotal: number;
  lineSavings: number;
  productSavings: number;
  couponSavings: number;
}

/**
 * Aggregated pricing summary for a cart or order.
 */
export interface OrderPricingSummary {
  items: PricingLineItem[];
  originalSubtotal: number;
  productDiscountTotal: number;
  couponDiscountTotal: number;
  total: number;
  totalSavings: number;
  couponCode: string | null;
  hasProductDiscountWins: boolean;
}
