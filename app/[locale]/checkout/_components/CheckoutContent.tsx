"use client";

import CouponSection from "@/components/CouponSection/CouponSection";
import DiscTag from "@/components/DiscTag/DiscTag";
import HighestAppliesNote from "@/components/HighestAppliesNote/HighestAppliesNote";
import OrderSummaryBreakdown from "@/components/OrderSummaryBreakdown/OrderSummaryBreakdown";
import {
  Button,
  EmptyState,
  PageContainer,
  PageHeader,
  Price,
  Text,
  Thumbnail
} from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { placeOrder } from "@/server-actions/orderActions";
import type { ActionResponse } from "@/types/actions";
import {
  getEffectiveUnitPrice,
  getLineDiscountBreakdown,
  shouldShowCheckoutDiscTag
} from "@/utils/discountUtils";
import { formatPrice } from "@/utils/formatPrice";
import { getCurrentLocale } from "@/utils/i18n";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

const CheckoutContent = (): React.ReactElement => {
  const pathname = usePathname();
  const locale = getCurrentLocale(pathname);
  const { t } = useTranslation();
  const router = useRouter();
  const { items, appliedCoupon, getOrderSummary, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const summary = getOrderSummary();

  const handlePlaceOrder = useCallback(async () => {
    if (items.length === 0) return;
    setIsSubmitting(true);
    try {
      const result = await placeOrder({
        items,
        couponCode: appliedCoupon?.code ?? null
      });
      const payload = result?.data as
        | ActionResponse<{ orderId: string }>
        | undefined;
      if (payload?.success && payload.data?.orderId) {
        clearCart();
        router.push(`/${locale}/order-confirmation/${payload.data.orderId}`);
        return;
      }
      const errMsg =
        (payload && !payload.success ? payload.error : null) ||
        result?.serverError ||
        t("placeOrderError");
      toast.error(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  }, [items, appliedCoupon, clearCart, router, t, locale]);

  if (items.length === 0 && !isSubmitting) {
    return (
      <PageContainer>
        <EmptyState
          title={t("cartEmptyTitle")}
          description={t("cartEmptyDescription")}
          actionLabel={t("continueShopping")}
          actionHref="/"
        />
      </PageContainer>
    );
  }

  return (
    <PageContainer maxWidth="2xl">
      <PageHeader title={t("checkoutPageTitle")} className="mb-6" />

      <div className="loop-card mb-6">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {items.map((item) => {
            const unitPrice = getEffectiveUnitPrice(
              item,
              appliedCoupon?.percentage ?? null
            );
            const lineTotal = unitPrice * item.quantity;
            const originalLineTotal = item.originalUnitPrice * item.quantity;
            const hasDiscount = unitPrice < item.originalUnitPrice;
            const lineDiscount = getLineDiscountBreakdown(item, appliedCoupon);
            const showDiscTag = shouldShowCheckoutDiscTag(item, appliedCoupon);

            return (
              <li
                key={item.productId}
                className="flex gap-4 py-4 first:pt-0 last:pb-0"
              >
                <Thumbnail src={item.imageUrl} alt={item.name} size="md" />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Text as="p" weight="medium">
                      {item.name}
                    </Text>
                    {showDiscTag && (
                      <DiscTag
                        source={lineDiscount.source}
                        productDiscountPercentage={
                          lineDiscount.productDiscountPercentage
                        }
                        couponCode={appliedCoupon?.code}
                      />
                    )}
                  </div>
                  <Text as="p" size="sm" variant="mutedLight">
                    <Price value={unitPrice} variant="accent" /> ×{" "}
                    {item.quantity}
                  </Text>
                </div>
                <div className="shrink-0 text-right">
                  <Text weight="medium">
                    <Price value={lineTotal} />
                  </Text>
                  {hasDiscount && (
                    <Text
                      as="p"
                      size="sm"
                      variant="muted"
                      className="line-through"
                    >
                      <Price value={originalLineTotal} />
                    </Text>
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="loop-card mb-6">
        <CouponSection showAppliedPill />
      </div>

      <div className="loop-card mb-6">
        <OrderSummaryBreakdown summary={summary} />
      </div>

      <HighestAppliesNote className="mb-6" />

      <Button
        variant="primary"
        onClick={handlePlaceOrder}
        type="button"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting
          ? t("placingOrder")
          : t("placeOrderWithTotal", {
              total: formatPrice(summary.total)
            })}
      </Button>
    </PageContainer>
  );
};

export default CheckoutContent;
