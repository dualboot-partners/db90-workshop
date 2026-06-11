import { prisma } from "@/db/prisma";
import type { CartLineInput } from "@/types/cart";
import type { OrderPricingSummary } from "@/types/pricing";
import type { Order } from "@prisma/client";

/**
 * Creates a new order with line items in a single transaction.
 * Uses server-calculated pricing — never trusts client-provided prices.
 */
export async function createOrder(
  _lines: CartLineInput[],
  pricing: OrderPricingSummary
): Promise<Order> {
  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        totalPrice: pricing.total,
        originalSubtotal: pricing.originalSubtotal,
        productDiscountTotal: pricing.productDiscountTotal,
        couponDiscountTotal: pricing.couponDiscountTotal,
        couponCode: pricing.couponCode,
        status: "completed"
      }
    });

    await tx.orderItem.createMany({
      data: pricing.items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.effectiveUnitPrice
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
        include: { product: true }
      }
    }
  });
}

/**
 * Fetches all orders for the admin dashboard.
 */
export async function getAllOrders() {
  return prisma.order.findMany({
    orderBy: { createdAt: "desc" },
    include: {
      items: {
        include: { product: { select: { name: true } } }
      }
    }
  });
}
