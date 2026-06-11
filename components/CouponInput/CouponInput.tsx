"use client";

import { Badge, Button, Text } from "@/components/shared";
import { getCouponDiscount, normalizeCoupon } from "@/utils/discountUtils";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { useId, useState } from "react";
import { useTranslation } from "react-i18next";

export interface CouponInputProps {
  couponCode: string | null;
  onApply: (code: string) => void;
  onRemove: () => void;
}

const CouponInput = ({
  couponCode,
  onApply,
  onRemove
}: Readonly<CouponInputProps>): React.ReactElement => {
  const { t } = useTranslation();
  const inputId = useId();
  const [value, setValue] = useState("");
  const [hasError, setHasError] = useState(false);

  const handleApply = (): void => {
    const normalized = normalizeCoupon(value);
    if (getCouponDiscount(normalized) > 0) {
      onApply(normalized);
      setValue("");
      setHasError(false);
      return;
    }
    setHasError(true);
  };

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>): void => {
    setValue(event.target.value);
    if (hasError) setHasError(false);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleApply();
    }
  };

  if (couponCode) {
    const percent = getCouponDiscount(couponCode);

    return (
      <div className="flex flex-col gap-2">
        <Text as="label" size="sm" weight="medium">
          {t("couponLabel")}
        </Text>
        <div className="flex items-center justify-between gap-3 rounded-md border border-green-300 bg-green-50 px-3 py-2 dark:border-green-800 dark:bg-green-900/20">
          <span className="flex items-center gap-2">
            <CheckCircleIcon className="h-5 w-5 text-green-600 dark:text-green-400" />
            <Text
              size="sm"
              weight="medium"
              className="text-green-800 dark:text-green-300"
            >
              {t("couponApplied")}
            </Text>
            <Badge variant="success" label={t("discountBadge", { percent })} />
            <Text size="sm" weight="semibold" mono>
              {couponCode}
            </Text>
          </span>
          <Button variant="link" onClick={onRemove}>
            {t("removeCoupon")}
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-2">
      <label htmlFor={inputId}>
        <Text size="sm" weight="medium">
          {t("couponLabel")}
        </Text>
      </label>
      <div className="flex items-stretch gap-2">
        <input
          id={inputId}
          type="text"
          value={value}
          onChange={handleChange}
          onKeyDown={handleKeyDown}
          placeholder={t("couponPlaceholder")}
          aria-invalid={hasError}
          className={`min-w-0 flex-1 rounded-md border bg-white px-3 py-2 text-sm text-gray-900 outline-none transition-colors placeholder:text-gray-400 focus:ring-2 focus:ring-blue-500 dark:bg-gray-900 dark:text-white ${
            hasError
              ? "border-red-400 focus:ring-red-500 dark:border-red-700"
              : "border-gray-300 dark:border-gray-700"
          }`}
        />
        <Button
          variant="primary"
          onClick={handleApply}
          disabled={value.trim() === ""}
          className="shrink-0 rounded-md px-4"
        >
          {t("applyCoupon")}
        </Button>
      </div>
      {hasError ? (
        <Text as="p" size="sm" variant="error">
          {t("couponInvalid")}
        </Text>
      ) : null}
    </div>
  );
};

export default CouponInput;
