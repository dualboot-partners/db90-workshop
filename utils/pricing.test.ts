import {
  getEffectiveUnitPrice,
  resolveEffectiveDiscount,
  roundCurrency
} from "./pricing";

describe("roundCurrency", () => {
  it("rounds to two decimal places", () => {
    expect(roundCurrency(10.555)).toBe(10.56);
    expect(roundCurrency(10.554)).toBe(10.55);
  });
});

describe("getEffectiveUnitPrice", () => {
  it("returns original price when discount is 0", () => {
    expect(getEffectiveUnitPrice(100, 0)).toBe(100);
  });

  it("applies discount percentage correctly", () => {
    expect(getEffectiveUnitPrice(149.99, 30)).toBe(104.99);
  });
});

describe("resolveEffectiveDiscount", () => {
  it("returns none when no discounts apply", () => {
    expect(resolveEffectiveDiscount(null, null)).toEqual({
      effectivePercent: 0,
      discountSource: "none"
    });
  });

  it("returns product when product discount is higher", () => {
    expect(resolveEffectiveDiscount(30, 20)).toEqual({
      effectivePercent: 30,
      discountSource: "product"
    });
  });

  it("returns coupon when coupon discount is higher", () => {
    expect(resolveEffectiveDiscount(null, 20)).toEqual({
      effectivePercent: 20,
      discountSource: "coupon"
    });
  });

  it("returns coupon on tie", () => {
    expect(resolveEffectiveDiscount(20, 20)).toEqual({
      effectivePercent: 20,
      discountSource: "coupon"
    });
  });
});
