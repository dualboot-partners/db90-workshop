"use client";

import {
  Divider,
  Drawer,
  EmptyState,
  Link,
  Price,
  Text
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
  const { items, couponCode, getTotals } = useCart();
  const totals = getTotals();
  const hasDiscounts = totals.discountAmount > 0;
  const showCouponHint =
    !couponCode && items.some((item) => item.discount === 0);

  return (
    <Drawer
      isOpen={isOpen}
      onClose={onClose}
      title={t("cartDrawerTitle")}
      aria-label={t("cartDrawerTitle")}
      closeLabel={t("close")}
      footer={
        items.length > 0 ? (
          <>
            {hasDiscounts ? (
              <div className="mb-4">
                <div className="flex items-center justify-between text-sm text-gray-500 dark:text-gray-400">
                  <span>{t("subtotal")}</span>
                  <Price
                    value={totals.originalTotal}
                    className="line-through"
                  />
                </div>
                <div className="mt-1 flex items-center justify-between text-sm font-medium text-green-700 dark:text-green-400">
                  <span>{t("youSave")}</span>
                  <span>
                    −<Price value={totals.discountAmount} />
                  </span>
                </div>
                <Divider />
                <div className="flex items-center justify-between text-lg font-semibold text-gray-900 dark:text-white">
                  <span>{t("finalTotal")}</span>
                  <Price value={totals.total} className="font-semibold" />
                </div>
              </div>
            ) : (
              <div className="mb-4 flex items-center justify-between text-lg font-semibold text-gray-900 dark:text-white">
                <span>{t("subtotal")}</span>
                <Price value={totals.total} className="font-semibold" />
              </div>
            )}
            {showCouponHint ? (
              <Text
                as="p"
                size="sm"
                variant="muted"
                className="mb-3 text-center"
              >
                {t("haveCouponHint")}
              </Text>
            ) : null}
            <Link
              href="/checkout"
              onClick={onClose}
              className="loop-button-primary block w-full rounded-md py-2.5 text-center text-sm font-medium"
            >
              {t("checkout")}
            </Link>
          </>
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
        <ul className="divide-y divide-gray-200 dark:divide-gray-700">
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
