"use client";

import Button from "../Button/Button";
import Text from "../Text/Text";
import { classNames } from "@/utils/classNames";
import { useState } from "react";

export interface CouponSectionLabels {
  couponCodeLabel: string;
  applyCouponLabel: string;
  removeCouponLabel: string;
  applyingCouponLabel: string;
  couponPlaceholder?: string;
  haveCouponCodeLabel?: string;
  couponAppliedSuccessLabel?: string;
  couponAppliedPillLabel?: string;
}

export interface CouponSectionProps {
  appliedCouponCode: string | null;
  isLoading?: boolean;
  error?: string | null;
  labels: CouponSectionLabels;
  onApply: (code: string) => void;
  onRemove: () => void;
  className?: string;
  variant?: "default" | "drawer" | "checkout";
  couponDiscountPercent?: number | null;
}

const CouponSection = ({
  appliedCouponCode,
  isLoading = false,
  error = null,
  labels,
  onApply,
  onRemove,
  className,
  variant = "default",
  couponDiscountPercent = 20
}: Readonly<CouponSectionProps>): React.ReactElement => {
  const [code, setCode] = useState("");
  const isDrawer = variant === "drawer";
  const isCheckout = variant === "checkout";

  const handleApply = (): void => {
    const trimmed = code.trim();
    if (!trimmed || isLoading) return;
    onApply(trimmed);
  };

  const handleKeyDown = (
    event: React.KeyboardEvent<HTMLInputElement>
  ): void => {
    if (event.key === "Enter") {
      event.preventDefault();
      handleApply();
    }
  };

  if (appliedCouponCode) {
    const appliedSuccessLabel = labels.couponAppliedSuccessLabel
      ?.replace("{{code}}", appliedCouponCode)
      .replace("{{percent}}", String(couponDiscountPercent ?? ""));

    const appliedPillLabel = labels.couponAppliedPillLabel?.replace(
      "{{code}}",
      appliedCouponCode
    );

    return (
      <div
        className={classNames(
          "flex flex-col gap-2.5",
          (isDrawer || isCheckout) &&
            "rounded-xl border border-gray-200 px-5 py-4 dark:border-gray-700",
          className
        )}
        data-testid="coupon-section"
      >
        {isCheckout && (
          <div className="flex items-center justify-between">
            <span className="text-[13px] text-gray-500">
              {labels.couponCodeLabel}
            </span>
            {appliedPillLabel && (
              <span className="rounded-full border border-emerald-200 bg-emerald-50 px-2.5 py-1 text-xs font-semibold text-emerald-800">
                {appliedPillLabel}
              </span>
            )}
          </div>
        )}

        {isDrawer && labels.haveCouponCodeLabel && (
          <span className="text-xs text-gray-500">
            {labels.haveCouponCodeLabel}
          </span>
        )}

        <div className="flex gap-2">
          <div className="rounded-lg border border-emerald-400 bg-emerald-50 px-3 py-2">
            <span className="text-xs font-semibold text-emerald-800 dark:text-emerald-300">
              {appliedCouponCode}
            </span>
          </div>
          <button
            type="button"
            onClick={onRemove}
            disabled={isLoading}
            className="rounded-lg bg-gray-100 px-3 py-2 text-[11px] text-gray-500 transition-colors hover:bg-gray-200 disabled:opacity-50 dark:bg-gray-800 dark:text-gray-400"
          >
            {labels.removeCouponLabel}
          </button>
        </div>

        {appliedSuccessLabel && isDrawer && (
          <span className="text-ds-discount-500 text-[11px]">
            {appliedSuccessLabel}
          </span>
        )}
      </div>
    );
  }

  return (
    <div
      className={classNames(
        "flex flex-col gap-2.5",
        isDrawer &&
          "rounded-[10px] border border-gray-200 p-3.5 dark:border-gray-700",
        isCheckout &&
          "rounded-xl border border-gray-200 px-5 py-4 dark:border-gray-700",
        className
      )}
      data-testid="coupon-section"
    >
      {isDrawer && labels.haveCouponCodeLabel ? (
        <span className="text-xs text-gray-500">
          {labels.haveCouponCodeLabel}
        </span>
      ) : (
        <label
          htmlFor="coupon-code"
          className="text-sm font-medium text-gray-900 dark:text-white"
        >
          {labels.couponCodeLabel}
        </label>
      )}

      <div className="flex gap-2">
        <input
          id="coupon-code"
          type="text"
          value={code}
          onChange={(event) => setCode(event.target.value)}
          onKeyDown={handleKeyDown}
          placeholder={labels.couponPlaceholder ?? labels.couponCodeLabel}
          disabled={isLoading}
          className="flex-1 rounded-lg border border-gray-200 px-3 py-2 text-sm dark:border-gray-600 dark:bg-gray-800"
          data-testid="coupon-input"
        />
        <Button
          variant="secondary"
          onClick={handleApply}
          disabled={isLoading || !code.trim()}
          className="rounded-lg px-3 py-2 text-xs"
        >
          {isLoading ? labels.applyingCouponLabel : labels.applyCouponLabel}
        </Button>
      </div>
      {error && (
        <Text size="sm" className="text-red-600 dark:text-red-400">
          {error}
        </Text>
      )}
    </div>
  );
};

export default CouponSection;
