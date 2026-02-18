import { prisma } from "@/db/prisma";
import type { CartItem } from "@/types/cart";
import type { Order } from "@prisma/client";

/**
 * Creates a new order with line items in a single transaction.
 */
export async function createOrder(items: CartItem[]): Promise<Order> {
  const totalPrice = items.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        totalPrice,
        status: "completed",
      },
    });

    await tx.orderItem.createMany({
      data: items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: item.price,
      })),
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
 * Fetches all orders for the admin dashboard.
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
