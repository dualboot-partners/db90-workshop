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
import { TrashIcon } from "@heroicons/react/24/outline";
import { useTranslation } from "react-i18next";

interface CartItemRowProps {
  item: CartItem;
}

const CartItemRow = ({
  item
}: Readonly<CartItemRowProps>): React.ReactElement => {
  const { t } = useTranslation();
  const { updateQuantity, removeItem, getPricingLine } = useCart();

  const pricingLine = getPricingLine(item.productId);
  const unitPrice =
    pricingLine?.effectiveUnitPrice ??
    item.originalPrice * (1 - (item.productDiscountPercent ?? 0) / 100);
  const lineOriginalTotal =
    pricingLine?.lineOriginalTotal ?? item.originalPrice * item.quantity;
  const lineEffectiveTotal =
    pricingLine?.lineEffectiveTotal ?? unitPrice * item.quantity;
  const hasLineDiscount = lineOriginalTotal > lineEffectiveTotal;
  const hasProductDiscountWin =
    pricingLine?.discountSource === "product" &&
    (pricingLine.productDiscountPercent ?? 0) > 0;

  const discountMessage = hasProductDiscountWin
    ? t("productDiscountApplied", {
        percent: pricingLine?.productDiscountPercent
      })
    : t("noProductDiscount");

  return (
    <div className="flex gap-3 py-4">
      <Thumbnail
        src={item.imageUrl}
        alt={item.name}
        size="md"
        className="h-14 w-14 rounded-lg bg-gray-100 dark:bg-gray-800"
      />
      <div className="min-w-0 flex-1">
        <div className="flex flex-col gap-1">
          {hasLineDiscount ? (
            <>
              <Text as="p" size="sm" weight="semibold">
                {item.name}
              </Text>
              <Price value={lineEffectiveTotal} variant="lineTotal" />
              <Price value={lineOriginalTotal} variant="strikethrough" />
            </>
          ) : (
            <div className="flex items-start justify-between gap-2">
              <Text as="p" size="sm" weight="semibold">
                {item.name}
              </Text>
              <Price value={lineEffectiveTotal} variant="lineTotal" />
            </div>
          )}
          <Price value={unitPrice} variant="accent" />
          <Text
            as="p"
            size="xs"
            className={
              hasProductDiscountWin
                ? "text-ds-discount-500 text-[11px]"
                : "text-[11px] text-gray-400"
            }
          >
            {discountMessage}
          </Text>
        </div>

        <div className="mt-2 flex items-center gap-2 pt-2">
          <QuantitySelector
            size="compact"
            value={item.quantity}
            onIncrease={() => updateQuantity(item.productId, item.quantity + 1)}
            onDecrease={() => updateQuantity(item.productId, item.quantity - 1)}
          />
          <IconButton
            icon={<TrashIcon className="h-4 w-4 text-gray-400" />}
            onClick={() => removeItem(item.productId)}
            aria-label={t("removeItem")}
            variant="danger"
            className="rounded p-0"
          />
        </div>
      </div>
    </div>
  );
};

export default CartItemRow;
