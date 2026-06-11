"use client";

import CouponSection from "@/components/CouponSection/CouponSection";
import OrderSummaryBreakdown from "@/components/OrderSummaryBreakdown/OrderSummaryBreakdown";
import { Drawer, EmptyState, Link } from "@/components/shared";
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
  const { items, getOrderSummary } = useCart();
  const summary = getOrderSummary();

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
            <OrderSummaryBreakdown summary={summary} className="mb-4" />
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
        <>
          <ul className="divide-y divide-gray-200 dark:divide-gray-700">
            {items.map((item) => (
              <li key={item.productId}>
                <CartItemRow item={item} />
              </li>
            ))}
          </ul>
          <CouponSection className="mt-6 rounded-lg border border-gray-200 p-4 dark:border-gray-700" />
        </>
      )}
    </Drawer>
  );
};

export default CartDrawer;
