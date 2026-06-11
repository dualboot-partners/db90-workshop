"use client";

import { Divider, Price, Text } from "@/components/shared";
import type { OrderSummary } from "@/types/orderSummary";
import { useTranslation } from "react-i18next";

interface OrderSummaryBreakdownProps {
  summary: OrderSummary;
  className?: string;
}

const OrderSummaryBreakdown = ({
  summary,
  className = ""
}: Readonly<OrderSummaryBreakdownProps>): React.ReactElement => {
  const { t } = useTranslation();
  const showProductDiscounts = summary.productDiscountSavings > 0;
  const showCouponLine = summary.appliedCoupon != null;

  return (
    <div className={className} data-testid="order-summary-breakdown">
      <div className="flex items-center justify-between py-1">
        <Text size="sm">{t("subtotal")}</Text>
        <Text size="sm">
          <Price value={summary.subtotal} />
        </Text>
      </div>

      {showProductDiscounts && (
        <div className="flex items-center justify-between py-1">
          <Text size="sm" className="text-green-600 dark:text-green-400">
            {t("productDiscounts")}
          </Text>
          <Text size="sm" className="text-green-600 dark:text-green-400">
            −<Price value={summary.productDiscountSavings} />
          </Text>
        </div>
      )}

      {showCouponLine && summary.appliedCoupon && (
        <div className="flex items-center justify-between py-1">
          <Text size="sm" className="text-green-600 dark:text-green-400">
            {t("couponLine", {
              code: summary.appliedCoupon.code,
              percentage: summary.appliedCoupon.percentage
            })}
          </Text>
          <Text size="sm" className="text-green-600 dark:text-green-400">
            −<Price value={summary.couponSavings} />
          </Text>
        </div>
      )}

      <Divider className="my-2" />

      <div className="flex items-center justify-between">
        <Text size="lg" weight="semibold">
          {t("total")}
        </Text>
        <Text size="lg" weight="semibold">
          <Price value={summary.total} />
        </Text>
      </div>
    </div>
  );
};

export default OrderSummaryBreakdown;
