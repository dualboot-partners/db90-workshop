import { createOrder } from "./orderService";

jest.mock("@/db/prisma", () => ({
  prisma: {
    product: { findMany: jest.fn() },
    $transaction: jest.fn()
  }
}));

import { prisma } from "@/db/prisma";

interface CapturedOrder {
  totalPrice: number;
  originalTotal: number;
  discountAmount: number;
  couponCode: string | null;
  status: string;
}

interface CapturedItem {
  orderId: string;
  productId: string;
  quantity: number;
  unitPrice: number;
}

const PRODUCTS = [
  {
    id: "p1",
    name: "Wireless Headphones",
    description: "",
    price: 100,
    discount: 30,
    imageUrl: "/p1.jpg",
    category: "Electronics",
    createdAt: new Date()
  },
  {
    id: "p2",
    name: "Mechanical Keyboard",
    description: "",
    price: 50,
    discount: 0,
    imageUrl: "/p2.jpg",
    category: "Electronics",
    createdAt: new Date()
  }
];

/**
 * Wires up the prisma mock and returns the data captured by order.create and
 * orderItem.createMany so assertions can target the persisted record.
 */
const setupPrismaMock = (products = PRODUCTS) => {
  const captured: { order?: CapturedOrder; items?: CapturedItem[] } = {};

  (prisma.product.findMany as jest.Mock).mockResolvedValue(products);

  const orderCreate = jest.fn(({ data }: { data: CapturedOrder }) => {
    captured.order = data;
    return Promise.resolve({ id: "order-1", createdAt: new Date(), ...data });
  });
  const orderItemCreateMany = jest.fn(
    ({ data }: { data: CapturedItem[] }) => {
      captured.items = data;
      return Promise.resolve({ count: data.length });
    }
  );

  (prisma.$transaction as jest.Mock).mockImplementation(
    async (cb: (tx: unknown) => unknown) =>
      cb({
        order: { create: orderCreate },
        orderItem: { createMany: orderItemCreateMany }
      })
  );

  return captured;
};

describe("orderService.createOrder", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("recalculates totals from DB prices/discounts using the SSOT (ignores client totals)", async () => {
    const captured = setupPrismaMock();

    await createOrder(
      [
        { productId: "p1", quantity: 2 },
        { productId: "p2", quantity: 1 }
      ],
      "SAVE20"
    );

    // p1: product 30% wins -> 70 * 2 = 140; p2: coupon 20% wins -> 40 * 1 = 40
    expect(captured.order?.originalTotal).toBe(250);
    expect(captured.order?.totalPrice).toBe(180);
    expect(captured.order?.discountAmount).toBe(70);
  });

  it("persists originalTotal, discountAmount and couponCode", async () => {
    const captured = setupPrismaMock();

    await createOrder([{ productId: "p1", quantity: 1 }], "SAVE20");

    expect(captured.order).toEqual(
      expect.objectContaining({
        originalTotal: 100,
        totalPrice: 70,
        discountAmount: 30,
        couponCode: "SAVE20",
        status: "completed"
      })
    );
  });

  it("sets the couponCode even when the coupon contributes $0", async () => {
    const captured = setupPrismaMock();

    // p1 has a 30% product discount that beats SAVE10 (10%) -> coupon adds nothing
    await createOrder([{ productId: "p1", quantity: 1 }], "SAVE10");

    expect(captured.order?.couponCode).toBe("SAVE10");
    expect(captured.order?.totalPrice).toBe(70);
    expect(captured.order?.discountAmount).toBe(30);
  });

  it("stores the effective discounted unit price per line", async () => {
    const captured = setupPrismaMock();

    await createOrder(
      [
        { productId: "p1", quantity: 2 },
        { productId: "p2", quantity: 1 }
      ],
      "SAVE20"
    );

    expect(captured.items).toEqual([
      expect.objectContaining({ productId: "p1", quantity: 2, unitPrice: 70 }),
      expect.objectContaining({ productId: "p2", quantity: 1, unitPrice: 40 })
    ]);
  });

  it("persists a null couponCode when none is applied", async () => {
    const captured = setupPrismaMock();

    await createOrder([{ productId: "p2", quantity: 1 }]);

    expect(captured.order?.couponCode).toBeNull();
    expect(captured.order?.totalPrice).toBe(50);
    expect(captured.order?.discountAmount).toBe(0);
  });

  it("throws when a referenced product does not exist", async () => {
    setupPrismaMock([]);

    await expect(
      createOrder([{ productId: "missing", quantity: 1 }])
    ).rejects.toThrow("Product not found: missing");
  });
});
