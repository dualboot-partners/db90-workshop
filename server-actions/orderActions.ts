"use server";

import { createOrder } from "@/services/orderService";
import type { ActionResponse } from "@/types/actions";
import { z } from "zod";
import { actionClient } from "./safe-action";

const placeOrderItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string(),
  price: z.number().positive(),
  discount: z.number().int().min(0).max(100),
  imageUrl: z.string(),
  quantity: z.number().int().min(1)
});

const placeOrderSchema = z.object({
  items: z.array(placeOrderItemSchema).min(1, "Cart cannot be empty"),
  couponCode: z.string().nullable().optional()
});

export const placeOrder = actionClient
  .inputSchema(placeOrderSchema)
  .action(
    async ({ parsedInput }): Promise<ActionResponse<{ orderId: string }>> => {
      try {
        const order = await createOrder(
          parsedInput.items.map((item) => ({
            productId: item.productId,
            quantity: item.quantity
          })),
          parsedInput.couponCode ?? null
        );
        return { success: true, data: { orderId: order.id } };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to place order";
        return { success: false, error: message };
      }
    }
  );
