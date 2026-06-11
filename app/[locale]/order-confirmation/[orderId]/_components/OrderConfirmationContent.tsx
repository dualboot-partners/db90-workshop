import { Link, PageContainer, Text } from "@/components/shared";
import appRoutes from "@/routes/appRoutes";
import { formatDate } from "@/utils/formatDate";
import { formatPrice } from "@/utils/formatPrice";

interface OrderSummaryLabels {
  subtotalLabel: string;
  productDiscountsLabel: string;
  couponDiscountLabel: string;
  couponDiscountWithCodeLabel: string;
  totalLabel: string;
  totalSavingsLabel: string;
}

interface OrderConfirmationContentProps {
  orderId: string;
  totalPrice: number;
  originalSubtotal: number;
  productDiscountTotal: number;
  couponDiscountTotal: number;
  couponCode: string | null;
  couponDiscountPercent?: number | null;
  createdAt: Date;
  successTitle: string;
  successMessage: string;
  orderIdLabel: string;
  totalLabel: string;
  dateLabel: string;
  continueShoppingLabel: string;
  orderSavingsMessageLabel: string;
  orderSummaryLabels: OrderSummaryLabels;
}

const formatDiscount = (amount: number): string => `–${formatPrice(amount)}`;

const OrderConfirmationContent = ({
  orderId,
  totalPrice,
  originalSubtotal,
  productDiscountTotal,
  couponDiscountTotal,
  couponCode,
  couponDiscountPercent = null,
  createdAt,
  successTitle,
  successMessage,
  orderIdLabel,
  totalLabel,
  dateLabel,
  continueShoppingLabel,
  orderSavingsMessageLabel,
  orderSummaryLabels
}: Readonly<OrderConfirmationContentProps>): React.ReactElement => {
  const couponLabel = couponCode
    ? orderSummaryLabels.couponDiscountWithCodeLabel
        .replace("{{code}}", couponCode)
        .replace("{{percent}}", String(couponDiscountPercent ?? ""))
    : orderSummaryLabels.couponDiscountLabel;

  const totalSavings = productDiscountTotal + couponDiscountTotal;

  return (
    <PageContainer maxWidth="full" className="w-full py-10">
      <div className="w-full rounded-2xl border border-gray-200 bg-white px-10 py-6 text-center dark:border-gray-700 dark:bg-gray-900">
        <div className="mx-auto mb-6 flex h-12 w-12 items-center justify-center rounded-3xl border border-emerald-200 bg-emerald-50">
          <span className="text-ds-discount-500 text-xl font-bold">✓</span>
        </div>

        <Text as="h1" size="2xl" weight="bold" className="mb-2">
          {successTitle}
        </Text>
        <Text as="p" variant="muted" className="mb-8">
          {successMessage}
        </Text>

        <div className="space-y-4 text-left">
          <div className="flex items-start justify-between text-sm">
            <span className="text-gray-500">{orderIdLabel}</span>
            <Text size="sm" weight="semibold" mono className="text-right">
              {orderId}
            </Text>
          </div>

          <div className="h-px bg-gray-200 dark:bg-gray-700" />

          <div className="flex items-center justify-between text-sm">
            <span className="text-gray-500">
              {orderSummaryLabels.subtotalLabel}
            </span>
            <Text size="sm" weight="semibold">
              {formatPrice(originalSubtotal)}
            </Text>
          </div>

          {productDiscountTotal > 0 && (
            <div className="text-ds-discount-500 flex items-center justify-between text-sm">
              <span>{orderSummaryLabels.productDiscountsLabel}</span>
              <Text size="sm" weight="semibold">
                {formatDiscount(productDiscountTotal)}
              </Text>
            </div>
          )}

          {couponDiscountTotal > 0 && (
            <div className="text-ds-discount-500 flex items-center justify-between text-sm">
              <span>{couponLabel}</span>
              <Text size="sm" weight="semibold">
                {formatDiscount(couponDiscountTotal)}
              </Text>
            </div>
          )}

          <div className="h-px bg-gray-200 dark:bg-gray-700" />

          <div className="flex items-start justify-between text-sm">
            <span className="font-semibold text-gray-500">{totalLabel}</span>
            <Text size="sm" weight="bold">
              {formatPrice(totalPrice)}
            </Text>
          </div>

          <div className="h-px bg-gray-200 dark:bg-gray-700" />

          <div className="flex items-start justify-between text-sm">
            <span className="text-gray-500">{dateLabel}</span>
            <Text size="sm" weight="semibold" className="text-right">
              {formatDate(createdAt)}
            </Text>
          </div>
        </div>
      </div>

      {totalSavings > 0 && (
        <div className="mt-5 flex w-full items-center justify-center rounded-lg border border-emerald-200 bg-emerald-50 px-5 py-3 dark:border-emerald-800 dark:bg-emerald-900/20">
          <p className="text-center text-[13px] font-semibold text-emerald-800 dark:text-emerald-300">
            {orderSavingsMessageLabel.replace(
              "{{amount}}",
              totalSavings.toFixed(2)
            )}
          </p>
        </div>
      )}

      <div className="mt-6 text-center">
        <Link
          href={appRoutes.rootPath()}
          className="loop-button-primary inline-block rounded-md px-6 py-2.5"
        >
          {continueShoppingLabel}
        </Link>
      </div>
    </PageContainer>
  );
};

export default OrderConfirmationContent;
