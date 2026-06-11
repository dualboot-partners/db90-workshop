import { prisma } from "@/db/prisma";
import {
  calculateCartTotals,
  getCouponDiscount,
  getDiscountedPrice,
  getEffectiveDiscount,
  type DiscountableItem
} from "@/utils/discountUtils";
import type { Order } from "@prisma/client";

/** A requested order line. Only productId and quantity are trusted from the client. */
export interface CreateOrderItem {
  productId: string;
  quantity: number;
}

/**
 * Creates a new order with line items in a single transaction.
 *
 * The server never trusts client-supplied prices or discounts: it reads the
 * real `price` and `discount` from each `Product` and recalculates every total
 * with the shared discount SSOT (`calculateCartTotals`). The applied coupon is
 * persisted (nullable) even when it contributes $0 so the order record reflects
 * what the customer applied.
 * @param items - The requested line items (productId + quantity).
 * @param couponCode - The applied coupon code (any casing) or null.
 * @returns The created order.
 * @throws When a referenced product does not exist.
 */
export async function createOrder(
  items: ReadonlyArray<CreateOrderItem>,
  couponCode: string | null = null
): Promise<Order> {
  const productIds = items.map((item) => item.productId);
  const products = await prisma.product.findMany({
    where: { id: { in: productIds } }
  });
  const productById = new Map(products.map((product) => [product.id, product]));

  const couponDiscount = getCouponDiscount(couponCode);

  const lines = items.map((item) => {
    const product = productById.get(item.productId);
    if (!product) {
      throw new Error(`Product not found: ${item.productId}`);
    }
    const effective = getEffectiveDiscount(product.discount, couponDiscount);
    return {
      productId: product.id,
      quantity: item.quantity,
      unitPrice: getDiscountedPrice(product.price, effective),
      discountable: {
        price: product.price,
        discount: product.discount,
        quantity: item.quantity
      } satisfies DiscountableItem
    };
  });

  const totals = calculateCartTotals(
    lines.map((line) => line.discountable),
    couponCode
  );

  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        totalPrice: totals.total,
        originalTotal: totals.originalTotal,
        discountAmount: totals.discountAmount,
        couponCode: couponCode ?? null,
        status: "completed"
      }
    });

    await tx.orderItem.createMany({
      data: lines.map((line) => ({
        orderId: order.id,
        productId: line.productId,
        quantity: line.quantity,
        unitPrice: line.unitPrice
      }))
    });

    return order;
  });
}

/**
 * Fetches an order by ID with its line items and product details.
 */
export async function getOrderById(orderId: string) {
  return prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: { product: true },
      },
    },
  });
}

/**
 * Fetches all orders for the admin dashboard, including discount totals and
 * line items for the expandable breakdown.
 */
export async function getAllOrders() {
  return prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: { product: { select: { name: true } } },
      },
    },
  });
}
