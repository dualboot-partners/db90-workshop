import type { OrderPricingSummary } from "@/types/pricing";
import { classNames } from "@/utils/classNames";
import { formatPrice } from "@/utils/formatPrice";

export interface OrderSummaryLabels {
  subtotalLabel: string;
  productDiscountsLabel: string;
  couponDiscountLabel: string;
  couponDiscountWithCodeLabel?: string;
  totalLabel: string;
  totalSavingsLabel: string;
}

export interface OrderSummaryProps {
  pricing: OrderPricingSummary;
  labels: OrderSummaryLabels;
  className?: string;
  variant?: "default" | "panel" | "confirmation";
  showSavingsPill?: boolean;
  couponDiscountPercent?: number | null;
}

const OrderSummary = ({
  pricing,
  labels,
  className,
  variant = "default",
  showSavingsPill = true,
  couponDiscountPercent = null
}: Readonly<OrderSummaryProps>): React.ReactElement => {
  const couponPercent =
    couponDiscountPercent ??
    pricing.items.find((item) => item.couponDiscountPercent)
      ?.couponDiscountPercent ??
    null;

  const couponLabel =
    pricing.couponCode && labels.couponDiscountWithCodeLabel
      ? labels.couponDiscountWithCodeLabel
          .replace("{{code}}", pricing.couponCode)
          .replace("{{percent}}", String(couponPercent ?? ""))
      : labels.couponDiscountLabel;

  const isPanel = variant === "panel";
  const isConfirmation = variant === "confirmation";
  const rowTextClass = isPanel
    ? "text-xs text-gray-500"
    : isConfirmation
      ? "text-sm text-gray-500"
      : "text-sm text-gray-600 dark:text-gray-400";
  const discountTextClass = isPanel
    ? "text-xs text-ds-discount-500"
    : isConfirmation
      ? "text-sm text-ds-discount-500"
      : "text-sm text-ds-discount-500";
  const totalTextClass = isPanel
    ? "text-sm font-semibold text-gray-900 dark:text-white"
    : isConfirmation
      ? "text-sm font-semibold text-gray-900 dark:text-white"
      : "text-base font-semibold text-gray-900 dark:text-white";

  const formatDiscount = (amount: number): string => `–${formatPrice(amount)}`;

  const rows = (
    <>
      <div className="flex items-center justify-between">
        <span className={rowTextClass}>{labels.subtotalLabel}</span>
        <span className={classNames(rowTextClass, "text-right")}>
          {formatPrice(pricing.originalSubtotal)}
        </span>
      </div>

      {pricing.productDiscountTotal > 0 && (
        <div className="flex items-center justify-between">
          <span className={discountTextClass}>
            {labels.productDiscountsLabel}
          </span>
          <span
            className={classNames(
              discountTextClass,
              "text-right font-semibold"
            )}
          >
            {formatDiscount(pricing.productDiscountTotal)}
          </span>
        </div>
      )}

      {pricing.couponDiscountTotal > 0 && (
        <div className="flex items-center justify-between">
          <span className={discountTextClass}>{couponLabel}</span>
          <span
            className={classNames(
              discountTextClass,
              "text-right font-semibold"
            )}
          >
            {formatDiscount(pricing.couponDiscountTotal)}
          </span>
        </div>
      )}

      <div
        className={classNames(
          "flex items-center justify-between",
          isPanel
            ? "border-t border-gray-200 pt-1.5 dark:border-gray-700"
            : "border-t border-gray-200 pt-2 dark:border-gray-700"
        )}
      >
        <span className={totalTextClass}>{labels.totalLabel}</span>
        <span className={classNames(totalTextClass, "font-bold")}>
          {formatPrice(pricing.total)}
        </span>
      </div>
    </>
  );

  return (
    <div
      className={classNames("w-full", className)}
      data-testid="order-summary"
    >
      <div
        className={classNames(
          isPanel &&
            "rounded-lg border border-gray-200 bg-gray-50 px-3.5 py-3 dark:border-gray-700 dark:bg-gray-800/50",
          isConfirmation && "space-y-4",
          !isPanel && !isConfirmation && "space-y-2",
          isPanel && "flex flex-col gap-1.5"
        )}
      >
        {rows}
      </div>

      {showSavingsPill && pricing.totalSavings > 0 && !isConfirmation && (
        <div className="mt-2.5 flex justify-start">
          <span className="rounded-full border border-emerald-200 bg-emerald-50 px-3 py-1 text-[11px] font-semibold text-emerald-800 dark:border-emerald-800 dark:bg-emerald-900/20 dark:text-emerald-300">
            {labels.totalSavingsLabel.replace(
              "{{amount}}",
              pricing.totalSavings.toFixed(2)
            )}
          </span>
        </div>
      )}
    </div>
  );
};

export default OrderSummary;
