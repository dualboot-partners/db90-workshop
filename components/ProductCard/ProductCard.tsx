"use client";

import { Badge, Button, Price, Text } from "@/components/shared";
import { useCart } from "@/context/CartContext";
import { getDiscountedPrice } from "@/utils/discountUtils";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

export interface ProductCardProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  discount: number;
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
  const hasDiscount = product.discount > 0;
  const discountedPrice = getDiscountedPrice(product.price, product.discount);

  const handleAddToCart = (): void => {
    addItem({
      productId: product.id,
      name: product.name,
      price: product.price,
      discount: product.discount,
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
        <span className="absolute left-3 top-3">
          <Badge label={product.category} />
        </span>
        {hasDiscount ? (
          <span className="absolute right-3 top-3" data-testid="discount-badge">
            <Badge
              variant="success"
              label={t("discountBadge", { percent: product.discount })}
            />
          </span>
        ) : null}
      </div>
      <div className="flex flex-col gap-3 p-5">
        <Text as="h3" size="xl" weight="semibold" className="tracking-tight">
          {product.name}
        </Text>
        <Text as="p" size="sm" variant="muted" className="line-clamp-2">
          {product.description}
        </Text>
        <div className="mt-auto flex items-end justify-between gap-4">
          {hasDiscount ? (
            <span className="flex flex-col">
              <Price
                value={product.price}
                className="text-sm text-gray-500 line-through dark:text-gray-400"
              />
              <Price value={discountedPrice} variant="large" />
            </span>
          ) : (
            <Price value={product.price} variant="large" />
          )}
          <Button
            variant="primary"
            onClick={handleAddToCart}
            className="shrink-0"
          >
            {t("addToCart")}
          </Button>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
