"use client";

import { useCart } from "@/context/CartContext";
import { hasAnyProductDiscountBeatsCoupon } from "@/utils/discountUtils";
import { CheckIcon } from "@heroicons/react/24/solid";
import { useTranslation } from "react-i18next";

interface AppliedPillProps {
  className?: string;
}

/**
 * Checkout pill summarizing how broadly the applied coupon affects the cart.
 */
const AppliedPill = ({
  className = ""
}: Readonly<AppliedPillProps>): React.ReactElement | null => {
  const { t } = useTranslation();
  const { items, appliedCoupon } = useCart();

  if (!appliedCoupon) {
    return null;
  }

  const partialApplication = hasAnyProductDiscountBeatsCoupon(
    items,
    appliedCoupon
  );

  const label = partialApplication
    ? t("appliedPillBestDeal", { code: appliedCoupon.code })
    : t("appliedPillAllItems", { code: appliedCoupon.code });

  return (
    <span
      className={`inline-flex items-center gap-1 rounded-full bg-green-100 px-2.5 py-1 text-xs font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300 ${className}`}
      data-testid="applied-pill"
    >
      <CheckIcon className="h-3.5 w-3.5 shrink-0" aria-hidden />
      {label}
    </span>
  );
};

export default AppliedPill;
