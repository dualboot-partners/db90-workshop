import { prisma } from "@/db/prisma";
import type { CouponErrorCode } from "@/types/coupon";
import {
  calculateOrderSummary,
  normalizeCouponCode,
} from "@/utils/discountUtils";

export interface ValidCouponResult {
  code: string;
  percentage: number;
}

export interface InvalidCouponResult {
  errorCode: CouponErrorCode;
}

export type CouponValidationResult = ValidCouponResult | InvalidCouponResult;

/**
 * Validates a coupon code against the database and returns the discount percentage or an error code.
 */
export async function validateCoupon(
  rawCode: string
): Promise<CouponValidationResult> {
  const code = normalizeCouponCode(rawCode);
  if (!code) {
    return { errorCode: "INVALID_CODE" };
  }

  const coupon = await prisma.coupon.findUnique({
    where: { code },
    include: { redemptions: true },
  });

  if (!coupon) {
    return { errorCode: "INVALID_CODE" };
  }

  if (coupon.status === "expired") {
    return { errorCode: "EXPIRED_CODE" };
  }

  if (coupon.redemptions.length > 0) {
    return { errorCode: "ALREADY_USED" };
  }

  return { code: coupon.code, percentage: coupon.percentage };
}

/**
 * Calculates cart totals server-side using the highest-applies rule per item.
 */
export async function calculateCartTotals(
  items: Array<{
    originalUnitPrice: number;
    productDiscountPercentage: number | null;
    quantity: number;
  }>,
  couponCode: string | null
): Promise<{
  subtotal: number;
  productDiscountSavings: number;
  couponSavings: number;
  total: number;
  appliedCoupon: { code: string; percentage: number } | null;
}> {
  let appliedCoupon: { code: string; percentage: number } | null = null;
  if (couponCode) {
    const validation = await validateCoupon(couponCode);
    if ("errorCode" in validation) {
      throw new Error("Invalid coupon code for cart calculation");
    }
    appliedCoupon = {
      code: validation.code,
      percentage: validation.percentage,
    };
  }

  const cartItems = items.map((item, index) => ({
    productId: `line-${index}`,
    name: "",
    imageUrl: "",
    quantity: item.quantity,
    originalUnitPrice: item.originalUnitPrice,
    productDiscountPercentage: item.productDiscountPercentage,
  }));

  const summary = calculateOrderSummary(cartItems, appliedCoupon);

  return {
    subtotal: summary.subtotal,
    productDiscountSavings: summary.productDiscountSavings,
    couponSavings: summary.couponSavings,
    total: summary.total,
    appliedCoupon: summary.appliedCoupon,
  };
}
