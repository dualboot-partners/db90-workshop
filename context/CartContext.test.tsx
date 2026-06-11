import { act, renderHook } from "@testing-library/react";
import type { ReactNode } from "react";
import { CartProvider, useCart } from "./CartContext";

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

const ITEM_A = {
  productId: "product-1",
  name: "Wireless Headphones",
  price: 100,
  discount: 30,
  imageUrl: "/a.jpg"
};

const ITEM_B = {
  productId: "product-2",
  name: "Mechanical Keyboard",
  price: 50,
  discount: 0,
  imageUrl: "/b.jpg"
};

describe("CartContext", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  describe("coupons", () => {
    it("applies and removes a coupon", () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      expect(result.current.couponCode).toBeNull();

      act(() => result.current.applyCoupon("SAVE20"));
      expect(result.current.couponCode).toBe("SAVE20");

      act(() => result.current.removeCoupon());
      expect(result.current.couponCode).toBeNull();
    });

    it("persists the coupon to localStorage under the 'coupon' key", () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => result.current.applyCoupon("SAVE10"));
      expect(localStorage.getItem("coupon")).toBe("SAVE10");

      act(() => result.current.removeCoupon());
      expect(localStorage.getItem("coupon")).toBeNull();
    });

    it("restores a persisted coupon on mount", () => {
      localStorage.setItem("coupon", "SAVE20");

      const { result } = renderHook(() => useCart(), { wrapper });

      expect(result.current.couponCode).toBe("SAVE20");
    });
  });

  describe("clearCart", () => {
    it("clears both items and the coupon", () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem(ITEM_A);
        result.current.applyCoupon("SAVE20");
      });

      expect(result.current.items).toHaveLength(1);
      expect(result.current.couponCode).toBe("SAVE20");

      act(() => result.current.clearCart());

      expect(result.current.items).toHaveLength(0);
      expect(result.current.couponCode).toBeNull();
      expect(localStorage.getItem("coupon")).toBeNull();
    });
  });

  describe("getTotals", () => {
    it("applies the highest discount per line", () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => {
        result.current.addItem(ITEM_A); // product 30%
        result.current.addItem(ITEM_B); // product 0%
        result.current.applyCoupon("SAVE20");
      });

      const totals = result.current.getTotals();

      // ITEM_A: product 30% wins -> 70; ITEM_B: coupon 20% wins -> 40
      expect(totals.originalTotal).toBe(150);
      expect(totals.total).toBe(110);
      expect(totals.discountAmount).toBe(40);
      expect(totals.productDiscountTotal).toBe(30);
      expect(totals.couponDiscountTotal).toBe(10);
    });

    it("recalculates totals when quantities change", () => {
      const { result } = renderHook(() => useCart(), { wrapper });

      act(() => result.current.addItem(ITEM_B));
      expect(result.current.getTotals().total).toBe(50);

      act(() => result.current.updateQuantity(ITEM_B.productId, 3));
      expect(result.current.getTotals().total).toBe(150);
    });
  });
});
