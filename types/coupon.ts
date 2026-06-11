/**
 * Error codes returned when coupon validation fails.
 */
export type CouponErrorCode = "INVALID_CODE" | "EXPIRED_CODE" | "ALREADY_USED";

/**
 * A coupon that has been successfully applied to the checkout session.
 */
export interface AppliedCoupon {
  code: string;
  percentage: number;
}
