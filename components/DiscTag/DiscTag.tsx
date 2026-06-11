"use client";

import { classNames } from "@/utils/classNames";
import type { DiscountSource } from "@/types/discount";
import { useTranslation } from "react-i18next";

interface DiscTagProps {
  source: DiscountSource;
  productDiscountPercentage: number;
  couponCode?: string;
  className?: string;
}

/**
 * Checkout line tag indicating whether the product or coupon discount won.
 */
const DiscTag = ({
  source,
  productDiscountPercentage,
  couponCode,
  className = ""
}: Readonly<DiscTagProps>): React.ReactElement | null => {
  const { t } = useTranslation();

  if (source === "none") {
    return null;
  }

  const label =
    source === "product"
      ? t("discTagProduct", { percentage: productDiscountPercentage })
      : (couponCode ?? "");

  return (
    <span
      className={classNames(
        "inline-flex shrink-0 items-center rounded bg-green-100 px-1.5 py-0.5 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300",
        className
      )}
      data-testid="disc-tag"
    >
      {label}
    </span>
  );
};

export default DiscTag;
