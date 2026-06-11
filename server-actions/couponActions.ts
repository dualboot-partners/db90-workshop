"use server";

import { calculateCartTotals, validateCoupon } from "@/services/couponService";
import type { ActionResponse } from "@/types/actions";
import type { CouponErrorCode } from "@/types/coupon";
import { z } from "zod";
import { actionClient } from "./safe-action";

const validateCouponSchema = z.object({
  code: z.string().min(1, "Coupon code is required")
});

const calculateCartTotalsSchema = z.object({
  items: z
    .array(
      z.object({
        originalUnitPrice: z.number().positive(),
        productDiscountPercentage: z.number().min(0).max(100).nullable(),
        quantity: z.number().int().min(1)
      })
    )
    .min(1),
  couponCode: z.string().nullable()
});

export type ValidateCouponSuccess = {
  code: string;
  percentage: number;
};

export type ValidateCouponFailure = {
  errorCode: CouponErrorCode;
};

export const validateCouponAction = actionClient
  .inputSchema(validateCouponSchema)
  .action(
    async ({
      parsedInput
    }): Promise<
      ActionResponse<ValidateCouponSuccess | ValidateCouponFailure>
    > => {
      try {
        const result = await validateCoupon(parsedInput.code);
        if ("errorCode" in result) {
          return { success: true, data: { errorCode: result.errorCode } };
        }
        return { success: true, data: result };
      } catch {
        return { success: false, error: "NETWORK_ERROR" };
      }
    }
  );

export const calculateCartTotalsAction = actionClient
  .inputSchema(calculateCartTotalsSchema)
  .action(
    async ({
      parsedInput
    }): Promise<
      ActionResponse<Awaited<ReturnType<typeof calculateCartTotals>>>
    > => {
      try {
        const totals = await calculateCartTotals(
          parsedInput.items,
          parsedInput.couponCode
        );
        return { success: true, data: totals };
      } catch (err) {
        const message =
          err instanceof Error
            ? err.message
            : "Failed to calculate cart totals";
        return { success: false, error: message };
      }
    }
  );
