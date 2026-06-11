"use client";

import { Text } from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { getItemsWhereProductBeatsCoupon } from "@/utils/discountUtils";
import { useTranslation } from "react-i18next";

interface HighestAppliesNoteProps {
  className?: string;
}

/**
 * Checkout explainer when at least one item keeps a higher product discount than the coupon.
 */
const HighestAppliesNote = ({
  className = ""
}: Readonly<HighestAppliesNoteProps>): React.ReactElement | null => {
  const { t } = useTranslation();
  const { items, appliedCoupon } = useCart();

  if (!appliedCoupon) {
    return null;
  }

  const overriddenItems = getItemsWhereProductBeatsCoupon(items, appliedCoupon);
  if (overriddenItems.length === 0) {
    return null;
  }

  const primaryItem = overriddenItems[0];
  const productPercentage = primaryItem.productDiscountPercentage ?? 0;
  const productName =
    overriddenItems.length > 1
      ? t("highestAppliesProductAndOthers", { productName: primaryItem.name })
      : primaryItem.name;

  return (
    <div
      className={`rounded-lg border border-blue-200 bg-blue-50 px-4 py-3 dark:border-blue-800 dark:bg-blue-900/20 ${className}`}
      data-testid="highest-applies-note"
      role="note"
    >
      <Text as="p" size="sm" variant="secondary">
        {t("highestAppliesNote", {
          productName,
          productPercentage,
          couponPercentage: appliedCoupon.percentage
        })}
      </Text>
    </div>
  );
};

export default HighestAppliesNote;
