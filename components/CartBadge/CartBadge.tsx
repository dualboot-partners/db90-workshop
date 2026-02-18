"use client";

import { IconButton } from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { ShoppingBagIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";

interface CartBadgeProps {
  onOpenCart: () => void;
}

const CartBadge = ({
  onOpenCart
}: Readonly<CartBadgeProps>): React.ReactElement => {
  const { t } = useTranslation();
  const { getItemCount } = useCart();
  const count = getItemCount();

  return (
    <IconButton
      icon={<ShoppingBagIcon className="h-6 w-6" />}
      onClick={onOpenCart}
      aria-label={t("cartDrawerTitle")}
    >
      {count > 0 && (
        <span
          className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white"
          aria-live="polite"
        >
          {count > 99 ? "99+" : count}
        </span>
      )}
    </IconButton>
  );
};

export default CartBadge;
