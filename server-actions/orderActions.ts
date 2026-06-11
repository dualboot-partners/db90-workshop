"use server";

import { calculateCartPricing } from "@/services/couponService";
import { createOrder } from "@/services/orderService";
import type { ActionResponse } from "@/types/actions";
import { z } from "zod";
import { actionClient } from "./safe-action";

const cartLineInputSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1)
});

const placeOrderSchema = z.object({
  items: z.array(cartLineInputSchema).min(1, "Cart cannot be empty"),
  couponCode: z.string().trim().optional()
});

export const placeOrder = actionClient
  .inputSchema(placeOrderSchema)
  .action(
    async ({ parsedInput }): Promise<ActionResponse<{ orderId: string }>> => {
      try {
        const pricing = await calculateCartPricing(
          parsedInput.items,
          parsedInput.couponCode
        );
        const order = await createOrder(parsedInput.items, pricing);
        return { success: true, data: { orderId: order.id } };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to place order";
        return { success: false, error: message };
      }
    }
  );
