"use client";

import AppliedPill from "@/components/AppliedPill/AppliedPill";
import { Button, Loading, Text } from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { CheckCircleIcon } from "@heroicons/react/24/solid";
import { FormEvent, useCallback, useEffect, useRef, useState } from "react";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

const COUPON_REMOVED_TOAST_DURATION_MS = 3000;

interface CouponSectionProps {
  className?: string;
  showAppliedPill?: boolean;
}

const CouponSection = ({
  className = "",
  showAppliedPill = false
}: Readonly<CouponSectionProps>): React.ReactElement => {
  const { t } = useTranslation();
  const {
    appliedCoupon,
    couponFeedbackType,
    couponFeedbackKey,
    isValidatingCoupon,
    applyCoupon,
    removeCoupon,
    clearCouponFeedback
  } = useCart();
  const [inputValue, setInputValue] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (appliedCoupon) {
      setInputValue(appliedCoupon.code);
    }
  }, [appliedCoupon]);

  const handleSubmit = useCallback(
    async (event: FormEvent<HTMLFormElement>) => {
      event.preventDefault();
      if (!inputValue.trim() || isValidatingCoupon || appliedCoupon) return;
      await applyCoupon(inputValue);
    },
    [inputValue, isValidatingCoupon, appliedCoupon, applyCoupon]
  );

  const handleInputChange = useCallback(
    (value: string) => {
      setInputValue(value);
      if (couponFeedbackType === "error") {
        clearCouponFeedback();
      }
    },
    [couponFeedbackType, clearCouponFeedback]
  );

  const handleRemove = useCallback(() => {
    removeCoupon();
    setInputValue("");
    clearCouponFeedback();
    toast.success(t("couponRemoved"), {
      duration: COUPON_REMOVED_TOAST_DURATION_MS
    });
    inputRef.current?.focus();
  }, [removeCoupon, clearCouponFeedback, t]);

  const isApplied = appliedCoupon != null;
  const canApply =
    !isApplied && inputValue.trim().length > 0 && !isValidatingCoupon;

  return (
    <section
      className={className}
      aria-label={t("couponCodeLabel")}
      data-testid="coupon-section"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <Text as="p" size="sm" weight="medium">
          {t("couponCodeLabel")}
        </Text>
        {showAppliedPill && <AppliedPill />}
      </div>

      <form
        onSubmit={handleSubmit}
        className="flex flex-wrap items-center gap-2"
      >
        <div className="relative flex min-w-[140px] flex-1 items-center">
          <input
            ref={inputRef}
            type="text"
            value={inputValue}
            onChange={(event) => handleInputChange(event.target.value)}
            placeholder={t("couponCodePlaceholder")}
            disabled={isValidatingCoupon || isApplied}
            aria-label={t("couponCodeLabel")}
            className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 placeholder:text-gray-400 focus:border-blue-500 focus:outline-none focus:ring-1 focus:ring-blue-500 disabled:cursor-not-allowed disabled:bg-gray-50 dark:border-gray-600 dark:bg-gray-800 dark:text-white dark:placeholder:text-gray-500 dark:disabled:bg-gray-900"
          />
          {isValidatingCoupon && (
            <span className="absolute right-2">
              <Loading />
            </span>
          )}
        </div>

        {isApplied ? (
          <Button type="button" variant="secondary" onClick={handleRemove}>
            {t("couponRemove")}
          </Button>
        ) : (
          <Button type="submit" variant="secondary" disabled={!canApply}>
            {t("couponApply")}
          </Button>
        )}
      </form>

      {couponFeedbackKey && (
        <div className="mt-2" aria-live="polite" data-testid="coupon-feedback">
          {couponFeedbackType === "success" ? (
            <Text
              as="p"
              size="sm"
              className="flex items-center gap-1 text-green-600 dark:text-green-400"
            >
              <CheckCircleIcon className="h-4 w-4 shrink-0" aria-hidden />
              {t(couponFeedbackKey)}
            </Text>
          ) : (
            <Text as="p" size="sm" variant="error">
              {t(couponFeedbackKey)}
            </Text>
          )}
        </div>
      )}
    </section>
  );
};

export default CouponSection;
