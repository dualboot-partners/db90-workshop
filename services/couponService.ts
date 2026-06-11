import { prisma } from "@/db/prisma";
import type { CartLineInput } from "@/types/cart";
import type { Coupon } from "@prisma/client";
import type { OrderPricingSummary, PricingLineItem } from "@/types/pricing";
import {
  getEffectiveUnitPrice,
  resolveEffectiveDiscount,
  roundCurrency
} from "@/utils/pricing";

/**
 * Validates a coupon code and returns the coupon if valid.
 * @throws Error with user-friendly message if coupon is invalid, inactive, or expired.
 */
export async function validateCoupon(code: string): Promise<Coupon> {
  const normalizedCode = code.trim().toUpperCase();

  if (!normalizedCode) {
    throw new Error("Coupon code is required");
  }

  const coupon = await prisma.coupon.findUnique({
    where: { code: normalizedCode }
  });

  if (!coupon) {
    throw new Error("Invalid coupon code");
  }

  if (!coupon.isActive) {
    throw new Error("This coupon is no longer active");
  }

  if (coupon.expiresAt && coupon.expiresAt < new Date()) {
    throw new Error("This coupon has expired");
  }

  return coupon;
}

/**
 * Calculates authoritative cart pricing with product and coupon discounts.
 * Applies Math.max per product; tie goes to coupon.
 */
export async function calculateCartPricing(
  lines: CartLineInput[],
  couponCode?: string | null
): Promise<OrderPricingSummary> {
  if (lines.length === 0) {
    return {
      items: [],
      originalSubtotal: 0,
      productDiscountTotal: 0,
      couponDiscountTotal: 0,
      total: 0,
      totalSavings: 0,
      couponCode: null,
      hasProductDiscountWins: false
    };
  }

  let couponDiscountPercent: number | null = null;
  let resolvedCouponCode: string | null = null;

  if (couponCode) {
    const coupon = await validateCoupon(couponCode);
    couponDiscountPercent = coupon.discountPercent;
    resolvedCouponCode = coupon.code;
  }

  const productIds = lines.map((line) => line.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } }
  });

  const productMap = new Map(products.map((p) => [p.id, p]));

  const items: PricingLineItem[] = [];
  let originalSubtotal = 0;
  let productDiscountTotal = 0;
  let couponDiscountTotal = 0;
  let hasProductDiscountWins = false;

  for (const line of lines) {
    const product = productMap.get(line.productId);
    if (!product) {
      throw new Error(`Product not found: ${line.productId}`);
    }

    const { effectivePercent, discountSource } = resolveEffectiveDiscount(
      product.discountPercent,
      couponDiscountPercent
    );

    const effectiveUnitPrice = getEffectiveUnitPrice(
      product.originalPrice,
      effectivePercent
    );
    const lineOriginalTotal = roundCurrency(
      product.originalPrice * line.quantity
    );
    const lineEffectiveTotal = roundCurrency(
      effectiveUnitPrice * line.quantity
    );
    const lineSavings = roundCurrency(lineOriginalTotal - lineEffectiveTotal);

    const productOnlyUnitPrice = getEffectiveUnitPrice(
      product.originalPrice,
      product.discountPercent ?? 0
    );
    const couponOnlyUnitPrice = getEffectiveUnitPrice(
      product.originalPrice,
      couponDiscountPercent ?? 0
    );

    const productSavings = roundCurrency(
      (product.originalPrice - productOnlyUnitPrice) * line.quantity
    );
    const couponSavings = roundCurrency(
      (product.originalPrice - couponOnlyUnitPrice) * line.quantity
    );

    let attributedProductSavings = 0;
    let attributedCouponSavings = 0;

    if (discountSource === "product") {
      attributedProductSavings = lineSavings;
      hasProductDiscountWins = true;
    } else if (discountSource === "coupon") {
      attributedCouponSavings = lineSavings;
    }

    originalSubtotal = roundCurrency(originalSubtotal + lineOriginalTotal);
    productDiscountTotal = roundCurrency(
      productDiscountTotal + attributedProductSavings
    );
    couponDiscountTotal = roundCurrency(
      couponDiscountTotal + attributedCouponSavings
    );

    items.push({
      productId: product.id,
      name: product.name,
      imageUrl: product.imageUrl,
      quantity: line.quantity,
      originalPrice: product.originalPrice,
      productDiscountPercent: product.discountPercent,
      couponDiscountPercent,
      effectivePercent,
      discountSource,
      effectiveUnitPrice,
      lineOriginalTotal,
      lineEffectiveTotal,
      lineSavings,
      productSavings,
      couponSavings
    });
  }

  const total = roundCurrency(originalSubtotal - productDiscountTotal - couponDiscountTotal);
  const totalSavings = roundCurrency(productDiscountTotal + couponDiscountTotal);

  return {
    items,
    originalSubtotal,
    productDiscountTotal,
    couponDiscountTotal,
    total,
    totalSavings,
    couponCode: resolvedCouponCode,
    hasProductDiscountWins
  };
}
