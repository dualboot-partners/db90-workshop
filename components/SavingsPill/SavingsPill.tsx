"use client";

import { Text } from "@/components/shared";
import { formatPrice } from "@/utils/formatPrice";
import { useTranslation } from "react-i18next";

interface SavingsPillProps {
  totalSavings: number;
  className?: string;
}

/**
 * Highlights total savings on an order when discounts were applied.
 */
const SavingsPill = ({
  totalSavings,
  className = ""
}: Readonly<SavingsPillProps>): React.ReactElement | null => {
  const { t } = useTranslation();

  if (totalSavings <= 0) {
    return null;
  }

  return (
    <span
      className={`inline-flex items-center rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-800 dark:bg-green-900/30 dark:text-green-300 ${className}`}
      data-testid="savings-pill"
      aria-live="polite"
    >
      <Text as="span" size="sm" weight="medium">
        {t("orderSavingsPill", { amount: formatPrice(totalSavings) })}
      </Text>
    </span>
  );
};

export default SavingsPill;
