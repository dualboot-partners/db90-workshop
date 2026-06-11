import { prisma } from "@/db/prisma";
import { calculateCartTotals } from "@/services/couponService";
import type { CartItem } from "@/types/cart";
import { getEffectiveUnitPrice } from "@/utils/discountUtils";
import type { Order } from "@prisma/client";

/**
 * Creates a new order with line items in a single transaction.
 * Totals are recalculated server-side; client-sent prices are not trusted.
 */
export async function createOrder(
  items: CartItem[],
  couponCode: string | null = null
): Promise<Order> {
  const totals = await calculateCartTotals(
    items.map((item) => ({
      originalUnitPrice: item.originalUnitPrice,
      productDiscountPercentage: item.productDiscountPercentage,
      quantity: item.quantity,
    })),
    couponCode
  );

  const couponPercentage = totals.appliedCoupon?.percentage ?? null;

  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        totalPrice: totals.total,
        status: "completed",
      },
    });

    await tx.orderItem.createMany({
      data: items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: getEffectiveUnitPrice(item, couponPercentage),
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
