"use client";

import CouponInput from "@/components/CouponInput/CouponInput";
import {
  Badge,
  Button,
  Divider,
  EmptyState,
  InlineAlert,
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
  getCouponDiscount,
  getDiscountedPrice,
  getEffectiveDiscount
} from "@/utils/discountUtils";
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
  const { items, couponCode, applyCoupon, removeCoupon, getTotals, clearCart } =
    useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handlePlaceOrder = useCallback(async () => {
    if (items.length === 0) return;
    setIsSubmitting(true);
    try {
      const result = await placeOrder({ items, couponCode });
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
  }, [items, couponCode, clearCart, router, t, locale]);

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

  const couponDiscount = getCouponDiscount(couponCode);
  const totals = getTotals();
  const showDisclosure =
    couponDiscount > 0 && items.some((item) => item.discount > couponDiscount);

  return (
    <PageContainer maxWidth="2xl">
      <PageHeader title={t("checkoutPageTitle")} className="mb-6" />

      <div className="loop-card mb-6">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {items.map((item) => {
            const effective = getEffectiveDiscount(
              item.discount,
              couponDiscount
            );
            const discountedUnit = getDiscountedPrice(item.price, effective);
            const couponWins = couponDiscount > item.discount;

            return (
              <li
                key={item.productId}
                className="flex gap-4 py-4 first:pt-0 last:pb-0"
              >
                <Thumbnail src={item.imageUrl} alt={item.name} size="md" />
                <div className="min-w-0 flex-1">
                  <Text as="p" weight="medium">
                    {item.name}
                  </Text>
                  <Text as="p" size="sm" variant="mutedLight">
                    {effective > 0 ? (
                      <>
                        <Price
                          value={item.price}
                          variant="accent"
                          className="text-gray-400 line-through dark:text-gray-500"
                        />{" "}
                        <Price value={discountedUnit} variant="accent" /> ×{" "}
                        {item.quantity}
                      </>
                    ) : (
                      <>
                        <Price value={item.price} variant="accent" /> ×{" "}
                        {item.quantity}
                      </>
                    )}
                  </Text>
                  {effective > 0 ? (
                    <span className="mt-1 inline-block">
                      <Badge
                        variant="success"
                        label={
                          couponWins
                            ? t("couponAppliedLabel", {
                                percent: couponDiscount
                              })
                            : t("productDiscountLabel", {
                                percent: item.discount
                              })
                        }
                      />
                    </span>
                  ) : null}
                </div>
                <div className="shrink-0">
                  <Text weight="medium">
                    <Price value={discountedUnit * item.quantity} />
                  </Text>
                </div>
              </li>
            );
          })}
        </ul>
      </div>

      <div className="loop-card mb-6">
        <CouponInput
          couponCode={couponCode}
          onApply={applyCoupon}
          onRemove={removeCoupon}
        />
      </div>

      {showDisclosure ? (
        <InlineAlert
          variant="info"
          message={t("highestWinsNote")}
          className="mb-6"
        />
      ) : null}

      <div className="loop-card mb-6">
        <div className="flex items-center justify-between">
          <Text variant="muted">{t("originalSubtotal")}</Text>
          <Text variant="muted">
            <Price value={totals.originalTotal} />
          </Text>
        </div>
        {totals.discountAmount > 0 ? (
          <div className="mt-2 flex items-center justify-between">
            <Text className="text-green-700 dark:text-green-400">
              {t("youSave")}
            </Text>
            <Text className="text-green-700 dark:text-green-400">
              −<Price value={totals.discountAmount} />
            </Text>
          </div>
        ) : null}
        {totals.couponDiscountTotal > 0 ? (
          <div className="mt-2 flex items-center justify-between">
            <Text size="sm" variant="muted">
              {t("couponUsed")} ({couponCode})
            </Text>
            <Text size="sm" variant="muted">
              −<Price value={totals.couponDiscountTotal} />
            </Text>
          </div>
        ) : null}
        <Divider />
        <div className="flex items-center justify-between">
          <Text size="lg" weight="semibold">
            {t("finalTotal")}
          </Text>
          <Text size="lg" weight="semibold">
            <Price value={totals.total} />
          </Text>
        </div>
      </div>

      <Button
        variant="primary"
        onClick={handlePlaceOrder}
        type="button"
        className="w-full"
        disabled={isSubmitting}
      >
        {isSubmitting ? t("placingOrder") : t("placeOrder")}
      </Button>
    </PageContainer>
  );
};

export default CheckoutContent;
