"use server";

import { createOrder } from "@/services/orderService";
import type { ActionResponse } from "@/types/actions";
import { z } from "zod";
import { actionClient } from "./safe-action";

const placeOrderItemSchema = z.object({
  productId: z.string().min(1),
  name: z.string(),
  price: z.number().positive(),
  imageUrl: z.string(),
  quantity: z.number().int().min(1)
});

const placeOrderSchema = z.object({
  items: z.array(placeOrderItemSchema).min(1, "Cart cannot be empty")
});

export const placeOrder = actionClient
  .inputSchema(placeOrderSchema)
  .action(
    async ({ parsedInput }): Promise<ActionResponse<{ orderId: string }>> => {
      try {
        const order = await createOrder(parsedInput.items);
        return { success: true, data: { orderId: order.id } };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to place order";
        return { success: false, error: message };
      }
    }
  );
