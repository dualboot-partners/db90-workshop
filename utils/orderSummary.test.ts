import type { OrderDetail } from "@/types/order";
import { getOrderTotalSavings, orderDetailToSummary } from "./orderSummary";

const orderWithDiscounts: OrderDetail = {
  id: "ord-1",
  status: "completed",
  createdAt: new Date("2025-06-11T12:00:00"),
  subtotal: 200,
  productDiscountSavings: 30,
  couponSavings: 20,
  totalPrice: 150,
  appliedCoupon: { code: "SAVE20", percentage: 20 },
  items: []
};

const orderWithoutDiscounts: OrderDetail = {
  ...orderWithDiscounts,
  productDiscountSavings: 0,
  couponSavings: 0,
  totalPrice: 200,
  appliedCoupon: null
};

describe("orderSummary utils", () => {
  it("maps order detail to the shared summary shape", () => {
    expect(orderDetailToSummary(orderWithDiscounts)).toEqual({
      subtotal: 200,
      productDiscountSavings: 30,
      appliedCoupon: { code: "SAVE20", percentage: 20 },
      couponSavings: 20,
      total: 150
    });
  });

  it("returns total savings across product and coupon discounts", () => {
    expect(getOrderTotalSavings(orderWithDiscounts)).toBe(50);
    expect(getOrderTotalSavings(orderWithoutDiscounts)).toBe(0);
  });
});
