import type { OrderDetail } from "@/types/order";
import type { OrderSummary } from "@/types/orderSummary";

/**
 * Maps a persisted order detail to the shared cart-style summary shape.
 */
export function orderDetailToSummary(order: OrderDetail): OrderSummary {
  return {
    subtotal: order.subtotal,
    productDiscountSavings: order.productDiscountSavings,
    appliedCoupon: order.appliedCoupon,
    couponSavings: order.couponSavings,
    total: order.totalPrice
  };
}

/**
 * Returns total savings across product and coupon discounts for an order.
 */
export function getOrderTotalSavings(order: OrderDetail): number {
  return order.productDiscountSavings + order.couponSavings;
}
