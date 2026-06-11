"use client";

import { Text } from "@/components/shared";
import { useTranslation } from "react-i18next";

interface DiscNoteProps {
  productDiscountPercentage: number;
  className?: string;
}

/**
 * Cart line note when a coupon cannot beat the product's higher discount.
 */
const DiscNote = ({
  productDiscountPercentage,
  className = ""
}: Readonly<DiscNoteProps>): React.ReactElement => {
  const { t } = useTranslation();

  return (
    <p className={className} data-testid="disc-note">
      <Text as="span" size="sm" variant="muted">
        {t("discNoteHigherProductDiscount", {
          percentage: productDiscountPercentage
        })}
      </Text>
    </p>
  );
};

export default DiscNote;
