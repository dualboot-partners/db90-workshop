"use client";

import { Badge, Button, DiscountBadge, Price, Text } from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { getEffectiveUnitPrice } from "@/utils/pricing";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

export interface ProductCardProduct {
  id: string;
  name: string;
  description: string;
  originalPrice: number;
  discountPercent: number | null;
  imageUrl: string;
  category: string;
}

interface ProductCardProps {
  product: ProductCardProduct;
}

const ProductCard = ({
  product
}: Readonly<ProductCardProps>): React.ReactElement => {
  const { t } = useTranslation();
  const { addItem } = useCart();

  const hasDiscount =
    product.discountPercent !== null && product.discountPercent > 0;
  const effectivePrice = getEffectiveUnitPrice(
    product.originalPrice,
    product.discountPercent ?? 0
  );

  const handleAddToCart = (): void => {
    addItem({
      productId: product.id,
      name: product.name,
      originalPrice: product.originalPrice,
      productDiscountPercent: product.discountPercent,
      imageUrl: product.imageUrl
    });
    toast.success(t("addToCartSuccess"));
  };

  return (
    <article
      className="group relative overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:border-blue-200 hover:shadow-lg dark:border-gray-700 dark:bg-gray-900 dark:hover:border-blue-800"
      data-testid="product-card"
    >
      <div className="relative aspect-square overflow-hidden bg-gray-100 dark:bg-gray-800">
        <Image
          src={product.imageUrl}
          alt={product.name}
          fill
          className="object-cover transition-transform duration-300 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        />
        {hasDiscount && (
          <span className="absolute left-3 top-3">
            <DiscountBadge
              percent={product.discountPercent ?? 0}
              label={t("discountBadgeOff", {
                percent: product.discountPercent
              })}
            />
          </span>
        )}
      </div>
      <div className="flex flex-col gap-2 px-4 pb-4 pt-2">
        <Badge
          label={product.category}
          className="w-fit rounded-full bg-gray-800 px-2 py-[3px] text-[10px] font-bold text-gray-50 dark:bg-gray-800 dark:text-gray-50"
        />
        <Text as="h3" size="xl" weight="semibold" className="tracking-tight">
          {product.name}
        </Text>
        <Text as="p" size="sm" variant="muted" className="line-clamp-2">
          {product.description}
        </Text>
        <div className="mt-auto flex w-full items-center justify-between">
          <div className="flex flex-col items-start">
            <Price value={effectivePrice} variant="productCard" />
            {hasDiscount && (
              <Price value={product.originalPrice} variant="strikethrough" />
            )}
          </div>
          <Button
            variant="primary"
            onClick={handleAddToCart}
            className="shrink-0 rounded-[10px] px-3.5 py-2.5 text-[13px] font-semibold"
          >
            {t("addToCart")}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
