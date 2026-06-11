"use client";

import {
  Button,
  CouponSection,
  DiscTag,
  EmptyState,
  InlineAlert,
  OrderSummary,
  PageContainer,
  Price,
  Text,
  Thumbnail
} from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { placeOrder } from "@/server-actions/orderActions";
import type { ActionResponse } from "@/types/actions";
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
  const {
    items,
    pricing,
    getSubtotal,
    clearCart,
    appliedCouponCode,
    isPricingLoading,
    couponError,
    applyCoupon,
    removeCoupon,
    getPricingLine
  } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = useCallback(async () => {
    if (items.length === 0) return;
    setIsSubmitting(true);
    try {
      const result = await placeOrder({
        items: items.map((item) => ({
          productId: item.productId,
          quantity: item.quantity
        })),
        couponCode: appliedCouponCode ?? undefined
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
  }, [items, appliedCouponCode, clearCart, router, t, locale]);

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

  const total = getSubtotal();

  const orderSummaryLabels = {
    subtotalLabel: t("subtotal"),
    productDiscountsLabel: t("productDiscounts"),
    couponDiscountLabel: t("couponDiscount"),
    couponDiscountWithCodeLabel: t("couponDiscountWithCode"),
    totalLabel: t("totalLabel"),
    totalSavingsLabel: t("totalSavings")
  };

  const couponLabels = {
    couponCodeLabel: t("couponCodeLabel"),
    applyCouponLabel: t("applyCoupon"),
    removeCouponLabel: t("removeCoupon"),
    applyingCouponLabel: t("applyingCoupon"),
    couponPlaceholder: t("couponCodePlaceholder"),
    couponAppliedPillLabel: t("couponAppliedPill")
  };

  return (
    <PageContainer maxWidth="full" className="w-full bg-[#f0f2f5] py-10">
      <Text as="h1" size="2xl" weight="bold" className="mb-5">
        {t("checkoutPageTitle")}
      </Text>

      <div className="mb-5 w-full overflow-hidden rounded-xl border border-gray-200 bg-white dark:border-gray-700 dark:bg-gray-900">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {items.map((item) => {
            const pricingLine = getPricingLine(item.productId);
            const unitPrice =
              pricingLine?.effectiveUnitPrice ??
              item.originalPrice *
                (1 - (item.productDiscountPercent ?? 0) / 100);
            const lineTotal =
              pricingLine?.lineEffectiveTotal ?? unitPrice * item.quantity;
            const lineOriginalTotal =
              pricingLine?.lineOriginalTotal ??
              item.originalPrice * item.quantity;
            const hasDiscount = lineOriginalTotal > lineTotal;
            const discTagLabel =
              pricingLine?.discountSource === "coupon" && appliedCouponCode
                ? appliedCouponCode
                : pricingLine?.discountSource === "product" &&
                    pricingLine.productDiscountPercent
                  ? t("discountTagProduct", {
                      percent: pricingLine.productDiscountPercent
                    })
                  : null;

            return (
              <li key={item.productId} className="flex items-center gap-4 p-5">
                <Thumbnail
                  src={item.imageUrl}
                  alt={item.name}
                  size="md"
                  className="h-11 w-11 rounded-lg bg-gray-100 dark:bg-gray-800"
                />
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-2">
                    <Text as="p" size="base" weight="semibold">
                      {item.name}
                    </Text>
                    {discTagLabel && (
                      <DiscTag
                        label={discTagLabel}
                        variant={
                          pricingLine?.discountSource === "coupon"
                            ? "coupon"
                            : "product"
                        }
                      />
                    )}
                  </div>
                  <Text as="p" className="text-[13px] text-[#3b4fe8]">
                    {formatPrice(unitPrice)} × {item.quantity}
                  </Text>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-0.5">
                  <Price value={lineTotal} variant="lineTotal" />
                  {hasDiscount && (
                    <Price value={lineOriginalTotal} variant="strikethrough" />
                  )}
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <CouponSection
        appliedCouponCode={appliedCouponCode}
        isLoading={isPricingLoading}
        error={couponError}
        labels={couponLabels}
        variant="checkout"
        onApply={(code) => void applyCoupon(code)}
        onRemove={() => void removeCoupon()}
        className="mb-5 w-full bg-white dark:bg-gray-900"
      />

      {pricing && (
        <div className="mb-5 w-full rounded-[10px] border border-gray-200 bg-gray-50 px-5 py-4 dark:border-gray-700 dark:bg-gray-800/50">
          <OrderSummary
            pricing={pricing}
            labels={orderSummaryLabels}
            variant="panel"
            showSavingsPill={false}
          />
        </div>
      )}

      {pricing?.hasProductDiscountWins && (
        <InlineAlert
          variant="warning"
          message={t("discountBannerMessage")}
          className="mb-5"
        />
      )}

      <Button
        variant="primary"
        onClick={handlePlaceOrder}
        type="button"
        className="w-full rounded-xl py-4 text-[15px] font-semibold"
        disabled={isSubmitting || isPricingLoading}
      >
        {isSubmitting
          ? t("placingOrder")
          : t("placeOrderWithTotal", { total: formatPrice(total) })}
      </Button>
    </PageContainer>
  );
};

export default CheckoutContent;
