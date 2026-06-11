import type { CartItem } from "@/types/cart";
import type { AppliedCoupon } from "@/types/coupon";
import {
  calculateOrderSummary,
  getEffectiveDiscountPercentage,
  getItemsWhereProductBeatsCoupon,
  getLineCouponDiscountSavings,
  getLineDiscountSource,
  getLineProductDiscountSavings,
  hasAnyProductDiscountBeatsCoupon,
  normalizeCouponCode,
  productDiscountBeatsCoupon,
  shouldShowCartDiscNote
} from "./discountUtils";

const headphones: CartItem = {
  productId: "h1",
  name: "Wireless Headphones",
  imageUrl: "/img.png",
  quantity: 2,
  originalUnitPrice: 149.99,
  productDiscountPercentage: 30
};

const keyboard: CartItem = {
  productId: "k1",
  name: "Mechanical Keyboard",
  imageUrl: "/img.png",
  quantity: 1,
  originalUnitPrice: 129,
  productDiscountPercentage: 20
};

describe("discountUtils", () => {
  describe("normalizeCouponCode", () => {
    it("trims and uppercases coupon codes", () => {
      expect(normalizeCouponCode(" save20 ")).toBe("SAVE20");
    });
  });

  describe("getEffectiveDiscountPercentage", () => {
    it("returns the higher percentage and lets the coupon win on ties", () => {
      expect(getEffectiveDiscountPercentage(30, 20)).toBe(30);
      expect(getEffectiveDiscountPercentage(20, 20)).toBe(20);
    });
  });

  describe("line savings", () => {
    it("allocates product savings only when the product discount wins", () => {
      expect(getLineProductDiscountSavings(headphones, 20)).toBeCloseTo(89.994);
      expect(getLineProductDiscountSavings(keyboard, 20)).toBe(0);
    });

    it("allocates coupon savings when the coupon wins, including ties", () => {
      expect(getLineCouponDiscountSavings(headphones, 20)).toBe(0);
      expect(getLineCouponDiscountSavings(keyboard, 20)).toBeCloseTo(25.8);
    });
  });

  describe("discount winner helpers", () => {
    const coupon: AppliedCoupon = { code: "SAVE20", percentage: 20 };

    it("lets the coupon win on equal percentages", () => {
      expect(getLineDiscountSource(keyboard, 20)).toBe("coupon");
      expect(productDiscountBeatsCoupon(keyboard, 20)).toBe(false);
      expect(shouldShowCartDiscNote(keyboard, coupon)).toBe(false);
    });

    it("keeps the product discount when it beats the coupon", () => {
      expect(getLineDiscountSource(headphones, 20)).toBe("product");
      expect(productDiscountBeatsCoupon(headphones, 20)).toBe(true);
      expect(shouldShowCartDiscNote(headphones, coupon)).toBe(true);
    });

    it("detects mixed carts where some items beat the coupon", () => {
      expect(
        hasAnyProductDiscountBeatsCoupon([headphones, keyboard], coupon)
      ).toBe(true);
      expect(
        getItemsWhereProductBeatsCoupon([headphones, keyboard], coupon)
      ).toEqual([headphones]);
    });
  });

  describe("calculateOrderSummary", () => {
    it("matches the Figma mixed-cart example with SAVE20", () => {
      const coupon: AppliedCoupon = { code: "SAVE20", percentage: 20 };
      const summary = calculateOrderSummary([headphones, keyboard], coupon);

      expect(summary.subtotal).toBeCloseTo(428.98);
      expect(summary.productDiscountSavings).toBeCloseTo(89.994);
      expect(summary.couponSavings).toBeCloseTo(25.8);
      expect(summary.total).toBeCloseTo(313.186, 2);
    });

    it("hides coupon savings when no coupon is applied", () => {
      const summary = calculateOrderSummary([headphones, keyboard], null);
      expect(summary.couponSavings).toBe(0);
      expect(summary.appliedCoupon).toBeNull();
    });
  });
});
