import {
  getDiscountedPrice,
  hasProductDiscount,
  isHighProductDiscount
} from "./productDiscount";

describe("productDiscount", () => {
  describe("hasProductDiscount", () => {
    it("returns false for null, undefined, and zero", () => {
      expect(hasProductDiscount(null)).toBe(false);
      expect(hasProductDiscount(undefined)).toBe(false);
      expect(hasProductDiscount(0)).toBe(false);
    });

    it("returns true for positive percentages", () => {
      expect(hasProductDiscount(10)).toBe(true);
    });
  });

  describe("isHighProductDiscount", () => {
    it("returns false below 30% and true at or above 30%", () => {
      expect(isHighProductDiscount(29)).toBe(false);
      expect(isHighProductDiscount(30)).toBe(true);
      expect(isHighProductDiscount(50)).toBe(true);
    });
  });

  describe("getDiscountedPrice", () => {
    it("calculates the discounted price from the original price", () => {
      expect(getDiscountedPrice(100, 20)).toBe(80);
      expect(getDiscountedPrice(149.99, 30)).toBeCloseTo(104.993);
    });
  });
});
