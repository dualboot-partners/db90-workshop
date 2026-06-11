"use client";

import {
  IconButton,
  Price,
  QuantitySelector,
  Text,
  Thumbnail
} from "@/components/shared";
import { useCart } from "@/context/CartContext";
import type { CartItem } from "@/types/cart";
import {
  getCouponDiscount,
  getDiscountedPrice,
  getEffectiveDiscount
} from "@/utils/discountUtils";
import { TrashIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";

interface CartItemRowProps {
  item: CartItem;
}

const CartItemRow = ({
  item
}: Readonly<CartItemRowProps>): React.ReactElement => {
  const { t } = useTranslation();
  const { couponCode, updateQuantity, removeItem } = useCart();
  const effective = getEffectiveDiscount(
    item.discount,
    getCouponDiscount(couponCode)
  );
  const discountedUnit = getDiscountedPrice(item.price, effective);
  const lineTotal = discountedUnit * item.quantity;

  return (
    <div className="flex gap-4 border-b border-gray-200 py-4 last:border-0 dark:border-gray-700">
      <Thumbnail src={item.imageUrl} alt={item.name} size="lg" />
      <div className="min-w-0 flex-1">
        <Text as="h4" weight="medium" truncate>
          {item.name}
        </Text>
        <p className="mt-1 flex items-center gap-2">
          {effective > 0 ? (
            <>
              <Price
                value={item.price}
                className="text-sm text-gray-400 line-through dark:text-gray-500"
              />
              <Price value={discountedUnit} variant="accent" />
            </>
          ) : (
            <Price value={item.price} variant="accent" />
          )}
        </p>
        <div className="mt-2 flex items-center gap-3">
          <QuantitySelector
            value={item.quantity}
            onIncrease={() => updateQuantity(item.productId, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.productId, item.quantity - 1)}
          />
          <IconButton
            icon={<TrashIcon className="h-4 w-4" />}
            onClick={() => removeItem(item.productId)}
            aria-label={t("removeItem")}
            variant="danger"
            className="rounded p-1"
          />
        </div>
      </div>
      <div className="shrink-0 text-right">
        {effective > 0 ? (
          <span className="flex flex-col items-end">
            <Price
              value={item.price * item.quantity}
              className="text-xs text-gray-400 line-through dark:text-gray-500"
            />
            <Price value={lineTotal} className="font-semibold" />
          </span>
        ) : (
          <Price value={lineTotal} className="font-semibold" />
        )}
      </div>
    </div>
  );
};

export default CartItemRow;
