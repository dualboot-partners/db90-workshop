import {
  calculateCartTotals,
  getCouponDiscount,
  getDiscountedPrice,
  getEffectiveDiscount,
  normalizeCoupon,
  VALID_COUPONS,
  type DiscountableItem
} from "./discountUtils";

describe("discountUtils", () => {
  describe("normalizeCoupon", () => {
    it("trims and upper-cases the code", () => {
      expect(normalizeCoupon("  save10 ")).toBe("SAVE10");
      expect(normalizeCoupon("Save20")).toBe("SAVE20");
    });
  });

  describe("getCouponDiscount", () => {
    it("returns the percentage for a valid coupon (case-insensitive)", () => {
      expect(getCouponDiscount("SAVE10")).toBe(10);
      expect(getCouponDiscount("save20")).toBe(20);
      expect(getCouponDiscount("  Save10 ")).toBe(10);
    });

    it("returns 0 for an invalid coupon", () => {
      expect(getCouponDiscount("NOPE")).toBe(0);
    });

    it("returns 0 for null", () => {
      expect(getCouponDiscount(null)).toBe(0);
    });

    it("matches the VALID_COUPONS table", () => {
      expect(VALID_COUPONS).toEqual({ SAVE10: 10, SAVE20: 20 });
    });
  });

  describe("getEffectiveDiscount", () => {
    it("returns the larger discount (highest wins, no stacking)", () => {
      expect(getEffectiveDiscount(30, 20)).toBe(30);
      expect(getEffectiveDiscount(0, 20)).toBe(20);
      expect(getEffectiveDiscount(15, 15)).toBe(15);
    });
  });

  describe("getDiscountedPrice", () => {
    it("applies the percentage and rounds to cents", () => {
      expect(getDiscountedPrice(100, 30)).toBe(70);
      expect(getDiscountedPrice(149.99, 30)).toBe(104.99);
      expect(getDiscountedPrice(50, 0)).toBe(50);
    });
  });

  describe("calculateCartTotals", () => {
    it("uses the product discount when it beats the coupon (30% vs SAVE20)", () => {
      const items: DiscountableItem[] = [
        { price: 100, discount: 30, quantity: 1 }
      ];

      const totals = calculateCartTotals(items, "SAVE20");

      expect(totals.originalTotal).toBe(100);
      expect(totals.total).toBe(70);
      expect(totals.discountAmount).toBe(30);
      expect(totals.productDiscountTotal).toBe(30);
      expect(totals.couponDiscountTotal).toBe(0);
    });

    it("uses the coupon when the product has 0% (0% + SAVE20 -> 20%)", () => {
      const items: DiscountableItem[] = [
        { price: 100, discount: 0, quantity: 1 }
      ];

      const totals = calculateCartTotals(items, "SAVE20");

      expect(totals.total).toBe(80);
      expect(totals.discountAmount).toBe(20);
      expect(totals.productDiscountTotal).toBe(0);
      expect(totals.couponDiscountTotal).toBe(20);
    });

    it("treats an invalid coupon as 0% discount", () => {
      const items: DiscountableItem[] = [
        { price: 100, discount: 0, quantity: 2 }
      ];

      const totals = calculateCartTotals(items, "INVALID");

      expect(totals.originalTotal).toBe(200);
      expect(totals.total).toBe(200);
      expect(totals.discountAmount).toBe(0);
    });

    it("computes correct totals across mixed lines and quantities", () => {
      const items: DiscountableItem[] = [
        { price: 100, discount: 30, quantity: 2 },
        { price: 50, discount: 0, quantity: 1 }
      ];

      const totals = calculateCartTotals(items, "SAVE20");

      // Line 1: product 30% wins -> 70 * 2 = 140 (product discount 60)
      // Line 2: coupon 20% wins -> 40 * 1 = 40 (coupon discount 10)
      expect(totals.originalTotal).toBe(250);
      expect(totals.total).toBe(180);
      expect(totals.discountAmount).toBe(70);
      expect(totals.productDiscountTotal).toBe(60);
      expect(totals.couponDiscountTotal).toBe(10);
    });

    it("reports a $0 coupon contribution when the product discount wins everywhere", () => {
      const items: DiscountableItem[] = [
        { price: 100, discount: 30, quantity: 1 }
      ];

      const totals = calculateCartTotals(items, "SAVE10");

      expect(totals.couponDiscountTotal).toBe(0);
      expect(totals.productDiscountTotal).toBe(30);
    });

    it("returns zeroed totals for an empty cart", () => {
      const totals = calculateCartTotals([], "SAVE20");

      expect(totals).toEqual({
        originalTotal: 0,
        discountAmount: 0,
        total: 0,
        productDiscountTotal: 0,
        couponDiscountTotal: 0
      });
    });
  });
});
