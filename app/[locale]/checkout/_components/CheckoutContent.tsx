"use client";

import {
  Button,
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
import { getCurrentLocale } from "@/utils/i18n";
import { usePathname, useRouter } from "next/navigation";
import { useCallback, useState } from "react";
import { useTranslation } from "react-i18next";

const CheckoutContent = (): React.ReactElement => {
  const pathname = usePathname();
  const locale = getCurrentLocale(pathname);
  const { t } = useTranslation();
  const router = useRouter();
  const { items, getSubtotal, clearCart } = useCart();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handlePlaceOrder = useCallback(async () => {
    if (items.length === 0) return;
    setError(null);
    setIsSubmitting(true);
    try {
      const result = await placeOrder({ items });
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
      setError(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  }, [items, clearCart, router, t, locale]);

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

  const subtotal = getSubtotal();

  return (
    <PageContainer maxWidth="2xl">
      <PageHeader title={t("checkoutPageTitle")} className="mb-6" />

      <div className="loop-card mb-6">
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
          {items.map((item) => (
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
                  <Price value={item.price} variant="accent" /> ×{" "}
                  {item.quantity}
                </Text>
              </div>
              <div className="shrink-0">
                <Text weight="medium">
                  <Price value={item.price * item.quantity} />
                </Text>
              </div>
            </li>
          ))}
        </ul>
      </div>

      <div className="loop-card mb-6">
        <div className="flex items-center justify-between">
          <Text size="lg" weight="semibold">
            {t("finalTotal")}
          </Text>
          <Text size="lg" weight="semibold">
            <Price value={subtotal} />
          </Text>
        </div>
      </div>

      {error && (
        <InlineAlert message={error} variant="error" className="mb-4" />
      )}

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
