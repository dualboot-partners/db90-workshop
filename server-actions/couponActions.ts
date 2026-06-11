"use server";

import { calculateCartPricing, validateCoupon } from "@/services/couponService";
import type { ActionResponse } from "@/types/actions";
import type { OrderPricingSummary } from "@/types/pricing";
import { z } from "zod";
import { actionClient } from "./safe-action";

const cartLineInputSchema = z.object({
  productId: z.string().min(1),
  quantity: z.number().int().min(1)
});

const applyCouponSchema = z.object({
  items: z.array(cartLineInputSchema).min(1, "Cart cannot be empty"),
  couponCode: z.string().trim().min(1, "Coupon code is required")
});

const calculateCartPricingSchema = z.object({
  items: z.array(cartLineInputSchema),
  couponCode: z.string().trim().optional()
});

export const applyCoupon = actionClient
  .inputSchema(applyCouponSchema)
  .action(
    async ({ parsedInput }): Promise<ActionResponse<OrderPricingSummary>> => {
      try {
        await validateCoupon(parsedInput.couponCode);
        const pricing = await calculateCartPricing(
          parsedInput.items,
          parsedInput.couponCode
        );
        return { success: true, data: pricing };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to apply coupon";
        return { success: false, error: message };
      }
    }
  );

export const calculateCartPricingAction = actionClient
  .inputSchema(calculateCartPricingSchema)
  .action(
    async ({ parsedInput }): Promise<ActionResponse<OrderPricingSummary>> => {
      try {
        const pricing = await calculateCartPricing(
          parsedInput.items,
          parsedInput.couponCode
        );
        return { success: true, data: pricing };
      } catch (err) {
        const message =
          err instanceof Error ? err.message : "Failed to calculate pricing";
        return { success: false, error: message };
      }
    }
  );
