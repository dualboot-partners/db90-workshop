import type { CartItem } from "@/types/cart";

/**
 * Which discount source won for a cart line item.
 */
export type DiscountSource = "product" | "coupon" | "none";

/**
 * Per-item discount breakdown for cart and checkout disclosure UI.
 */
export interface LineDiscountBreakdown {
  item: CartItem;
  source: DiscountSource;
  effectivePercentage: number;
  productDiscountPercentage: number;
  couponDiscountPercentage: number;
}
