"use client";

import {
  CouponSection,
  Drawer,
  EmptyState,
  Link,
  OrderSummary
} from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { useTranslation } from "react-i18next";
import CartItemRow from "./CartItemRow";

interface CartDrawerProps {
  isOpen: boolean;
  onClose: () => void;
}

const CartDrawer = ({
  isOpen,
  onClose
}: Readonly<CartDrawerProps>): React.ReactElement => {
  const { t } = useTranslation();
  const {
    items,
    pricing,
    appliedCouponCode,
    isPricingLoading,
    couponError,
    applyCoupon,
    removeCoupon
  } = useCart();

  const orderSummaryLabels = {
    subtotalLabel: t("subtotal"),
    productDiscountsLabel: t("productDiscounts"),
    couponDiscountLabel: t("couponDiscount"),
    couponDiscountWithCodeLabel: t("couponDiscountWithCode"),
    totalLabel: t("totalLabel"),
    totalSavingsLabel: t("totalSavings")
  };

  const couponLabels = {
    couponCodeLabel: t("couponCodeLabel"),
    applyCouponLabel: t("applyCoupon"),
    removeCouponLabel: t("removeCoupon"),
    applyingCouponLabel: t("applyingCoupon"),
    couponPlaceholder: t("couponCodePlaceholder"),
    haveCouponCodeLabel: t("haveCouponCode"),
    couponAppliedSuccessLabel: t("couponAppliedSuccess"),
    couponAppliedPillLabel: t("couponAppliedPill")
  };

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={t("cartDrawerTitle")}
      aria-label={t("cartDrawerTitle")}
      closeLabel={t("close")}
      footer={
        items.length > 0 ? (
          <div className="flex flex-col gap-2.5">
            <CouponSection
              appliedCouponCode={appliedCouponCode}
              isLoading={isPricingLoading}
              error={couponError}
              labels={couponLabels}
              variant="drawer"
              onApply={(code) => void applyCoupon(code)}
              onRemove={() => void removeCoupon()}
            />
            {pricing && (
              <OrderSummary
                pricing={pricing}
                labels={orderSummaryLabels}
                variant="panel"
                showSavingsPill
              />
            )}
            <Link
              href="/checkout"
              onClick={onClose}
              className="block w-full rounded-[10px] bg-[#3b4fe8] py-3.5 text-center text-[15px] font-semibold text-white hover:bg-[#3244d4]"
            >
              {t("checkout")}
            </Link>
          </div>
        ) : undefined
      }
    >
      {items.length === 0 ? (
        <EmptyState
          title={t("cartEmptyTitle")}
          description={t("cartEmptyDescription")}
          actionLabel={t("continueShopping")}
          actionHref="/"
          onAction={onClose}
        />
      ) : (
        <ul>
          {items.map((item) => (
            <li key={item.productId}>
              <CartItemRow item={item} />
            </li>
          ))}
        </ul>
      )}
    </Drawer>
  );
};

export default CartDrawer;
