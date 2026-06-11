"use client";

import { Badge, Button, DiscountBadge, Price, Text } from "@/components/shared";
import { useCart } from "@/context/CartContext";
import {
  getDiscountedPrice,
  hasProductDiscount,
  isHighProductDiscount
} from "@/utils/productDiscount";
import Image from "next/image";
import { useTranslation } from "react-i18next";
import { toast } from "sonner";

export interface ProductCardProduct {
  id: string;
  name: string;
  description: string;
  price: number;
  discountPercentage?: number | null;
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

  const productDiscount = product.discountPercentage ?? null;
  const isDiscounted = hasProductDiscount(productDiscount);
  const discountedPrice =
    isDiscounted && productDiscount != null
      ? getDiscountedPrice(product.price, productDiscount)
      : product.price;
  const priceVariant = !isDiscounted
    ? "catalog"
    : isHighProductDiscount(productDiscount!)
      ? "saleHigh"
      : "sale";

  const handleAddToCart = (): void => {
    addItem({
      productId: product.id,
      name: product.name,
      originalUnitPrice: product.price,
      productDiscountPercentage: productDiscount,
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
        {isDiscounted && productDiscount != null && (
          <span className="absolute left-3 top-3">
            <DiscountBadge discountPercentage={productDiscount} />
          </span>
        )}
        <span className="absolute right-3 top-3">
          <Badge label={product.category} />
        </span>
      </div>
      <div className="flex flex-col gap-3 p-5">
        <Text as="h3" size="xl" weight="semibold" className="tracking-tight">
          {product.name}
        </Text>
        <Text as="p" size="sm" variant="muted" className="line-clamp-2">
          {product.description}
        </Text>
        <div className="mt-auto flex items-end justify-between gap-4">
          <div className="flex flex-col">
            <Price value={discountedPrice} variant={priceVariant} />
            {isDiscounted && (
              <span data-testid="original-price">
                <Text
                  as="span"
                  size="sm"
                  variant="muted"
                  className="line-through"
                >
                  <Price value={product.price} variant="default" />
                </Text>
              </span>
            )}
          </div>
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
