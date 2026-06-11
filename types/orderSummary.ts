import type { AppliedCoupon } from "@/types/coupon";

/**
 * Cart pricing breakdown with product and coupon savings.
 */
export interface OrderSummary {
  subtotal: number;
  productDiscountSavings: number;
  appliedCoupon: AppliedCoupon | null;
  couponSavings: number;
  total: number;
}
