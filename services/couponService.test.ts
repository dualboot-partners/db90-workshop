import { calculateCartPricing, validateCoupon } from "./couponService";

jest.mock("@/db/prisma", () => ({
  prisma: {
    coupon: {
      findUnique: jest.fn()
    },
    product: {
      findMany: jest.fn()
    }
  }
}));

import { prisma } from "@/db/prisma";

const mockCouponFindUnique = prisma.coupon.findUnique as jest.Mock;
const mockProductFindMany = prisma.product.findMany as jest.Mock;

const headphones = {
  id: "prod-headphones",
  name: "Wireless Headphones",
  description: "Premium headphones",
  originalPrice: 149.99,
  discountPercent: 30,
  imageUrl: "/img/headphones.svg",
  category: "Electronics",
  createdAt: new Date()
};

const keyboard = {
  id: "prod-keyboard",
  name: "Mechanical Keyboard",
  description: "RGB keyboard",
  originalPrice: 129.0,
  discountPercent: null,
  imageUrl: "/img/keyboard.svg",
  category: "Electronics",
  createdAt: new Date()
};

const usbHub = {
  id: "prod-hub",
  name: "USB-C Hub",
  description: "7-in-1 hub",
  originalPrice: 49.99,
  discountPercent: 20,
  imageUrl: "/img/hub.svg",
  category: "Electronics",
  createdAt: new Date()
};

const save20Coupon = {
  id: "coupon-1",
  code: "SAVE20",
  discountPercent: 20,
  expiresAt: null,
  isActive: true,
  createdAt: new Date()
};

describe("validateCoupon", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("returns coupon when valid", async () => {
    mockCouponFindUnique.mockResolvedValue(save20Coupon);

    const result = await validateCoupon("save20");

    expect(result.code).toBe("SAVE20");
    expect(mockCouponFindUnique).toHaveBeenCalledWith({
      where: { code: "SAVE20" }
    });
  });

  it("throws for invalid coupon", async () => {
    mockCouponFindUnique.mockResolvedValue(null);

    await expect(validateCoupon("INVALID")).rejects.toThrow(
      "Invalid coupon code"
    );
  });

  it("throws for inactive coupon", async () => {
    mockCouponFindUnique.mockResolvedValue({
      ...save20Coupon,
      isActive: false
    });

    await expect(validateCoupon("SAVE20")).rejects.toThrow(
      "This coupon is no longer active"
    );
  });

  it("throws for expired coupon", async () => {
    mockCouponFindUnique.mockResolvedValue({
      ...save20Coupon,
      expiresAt: new Date("2020-01-01")
    });

    await expect(validateCoupon("SAVE20")).rejects.toThrow(
      "This coupon has expired"
    );
  });
});

describe("calculateCartPricing", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockCouponFindUnique.mockResolvedValue(save20Coupon);
  });

  it("returns empty summary for empty cart", async () => {
    const result = await calculateCartPricing([]);

    expect(result.total).toBe(0);
    expect(result.items).toHaveLength(0);
  });

  it("scenario A: product discount wins over coupon", async () => {
    mockProductFindMany.mockResolvedValue([headphones]);

    const result = await calculateCartPricing(
      [{ productId: headphones.id, quantity: 1 }],
      "SAVE20"
    );

    expect(result.productDiscountTotal).toBeGreaterThan(0);
    expect(result.couponDiscountTotal).toBe(0);
    expect(result.items[0]?.discountSource).toBe("product");
    expect(result.hasProductDiscountWins).toBe(true);
  });

  it("scenario B: coupon applies when product has no discount", async () => {
    mockProductFindMany.mockResolvedValue([keyboard]);

    const result = await calculateCartPricing(
      [{ productId: keyboard.id, quantity: 1 }],
      "SAVE20"
    );

    expect(result.couponDiscountTotal).toBeGreaterThan(0);
    expect(result.productDiscountTotal).toBe(0);
    expect(result.items[0]?.discountSource).toBe("coupon");
  });

  it("scenario C: tie goes to coupon", async () => {
    mockProductFindMany.mockResolvedValue([usbHub]);

    const result = await calculateCartPricing(
      [{ productId: usbHub.id, quantity: 1 }],
      "SAVE20"
    );

    expect(result.items[0]?.discountSource).toBe("coupon");
    expect(result.couponDiscountTotal).toBeGreaterThan(0);
    expect(result.productDiscountTotal).toBe(0);
  });

  it("throws when product is not found", async () => {
    mockProductFindMany.mockResolvedValue([]);

    await expect(
      calculateCartPricing([{ productId: "missing", quantity: 1 }], "SAVE20")
    ).rejects.toThrow("Product not found");
  });
});
