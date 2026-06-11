import type { AppliedCoupon } from "@/types/coupon";

/**
 * A persisted line item on a completed order.
 */
export interface OrderItemDetail {
  id: string;
  productId: string;
  productName: string;
  quantity: number;
  unitPrice: number;
  originalUnitPrice: number;
  productDiscountPercentage: number | null;
}

/**
 * Full order detail with discount breakdown for confirmation and history views.
 */
export interface OrderDetail {
  id: string;
  status: string;
  createdAt: Date;
  subtotal: number;
  productDiscountSavings: number;
  couponSavings: number;
  totalPrice: number;
  appliedCoupon: AppliedCoupon | null;
  items: OrderItemDetail[];
}
