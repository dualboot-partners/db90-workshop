"use server";

import { createOrder } from "@/services/orderService";
import type { ActionResponse } from "@/types/actions";
import type { CartItem } from "@/types/cart";
import { z } from "zod";
import { actionClient } from "./safe-action";

const placeOrderItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string(),
  imageUrl: z.string(),
  quantity: z.number().int().min(1),
  originalUnitPrice: z.number().positive(),
  productDiscountPercentage: z.number().min(0).max(100).nullable()
});

const placeOrderSchema = z.object({
  items: z.array(placeOrderItemSchema).min(1, "Cart cannot be empty"),
  couponCode: z.string().nullable()
});

export const placeOrder = actionClient
  .inputSchema(placeOrderSchema)
  .action(
    async ({ parsedInput }): Promise<ActionResponse<{ orderId: string }>> => {
      try {
        const order = await createOrder(
          parsedInput.items as CartItem[],
          parsedInput.couponCode
        );
        return { success: true, data: { orderId: order.id } };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to place order";
        return { success: false, error: message };
      }
    }
  );
