import { prisma } from "@/db/prisma";
import { calculateCartTotals } from "@/services/couponService";
import type { CartItem } from "@/types/cart";
import type { OrderDetail } from "@/types/order";
import { getEffectiveUnitPrice } from "@/utils/discountUtils";
import type { Order, OrderItem, Product } from "@prisma/client";

type OrderWithItems = Order & {
  items: Array<OrderItem & { product: Pick<Product, "name"> }>;
};

/**
 * Maps a Prisma order record to the domain order detail shape.
 */
function mapOrderToDetail(order: OrderWithItems): OrderDetail {
  const subtotal =
    order.subtotal ??
    order.items.reduce(
      (sum, item) => sum + item.originalUnitPrice * item.quantity,
      0
    );

  const appliedCoupon =
    order.couponCode != null && order.couponPercentage != null
      ? { code: order.couponCode, percentage: order.couponPercentage }
      : null;

  return {
    id: order.id,
    status: order.status,
    createdAt: order.createdAt,
    subtotal,
    productDiscountSavings: order.productDiscountSavings,
    couponSavings: order.couponSavings,
    totalPrice: order.totalPrice,
    appliedCoupon,
    items: order.items.map((item) => ({
      id: item.id,
      productId: item.productId,
      productName: item.product.name,
      quantity: item.quantity,
      unitPrice: item.unitPrice,
      originalUnitPrice: item.originalUnitPrice,
      productDiscountPercentage: item.productDiscountPercentage
    }))
  };
}

/**
 * Creates a new order with line items in a single transaction.
 * Totals and discount breakdown are recalculated server-side; client data is not trusted.
 */
export async function createOrder(
  items: CartItem[],
  couponCode: string | null = null
): Promise<Order> {
  const totals = await calculateCartTotals(
    items.map((item) => ({
      originalUnitPrice: item.originalUnitPrice,
      productDiscountPercentage: item.productDiscountPercentage,
      quantity: item.quantity
    })),
    couponCode
  );

  const couponPercentage = totals.appliedCoupon?.percentage ?? null;

  return prisma.$transaction(async (tx) => {
    const order = await tx.order.create({
      data: {
        totalPrice: totals.total,
        subtotal: totals.subtotal,
        productDiscountSavings: totals.productDiscountSavings,
        couponSavings: totals.couponSavings,
        couponCode: totals.appliedCoupon?.code ?? null,
        couponPercentage: totals.appliedCoupon?.percentage ?? null,
        status: "completed"
      }
    });

    await tx.orderItem.createMany({
      data: items.map((item) => ({
        orderId: order.id,
        productId: item.productId,
        quantity: item.quantity,
        unitPrice: getEffectiveUnitPrice(item, couponPercentage),
        originalUnitPrice: item.originalUnitPrice,
        productDiscountPercentage: item.productDiscountPercentage
      }))
    });

    return order;
  });
}

/**
 * Fetches an order by ID with discount breakdown and line items.
 */
export async function getOrderDetail(
  orderId: string
): Promise<OrderDetail | null> {
  const order = await prisma.order.findUnique({
    where: { id: orderId },
    include: {
      items: {
        include: { product: { select: { name: true } } }
      }
    }
  });

  if (!order) {
    return null;
  }

  return mapOrderToDetail(order);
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
