import { prisma } from "@/db/prisma";
import type { Product } from "@prisma/client";
import { getEffectiveUnitPrice } from "@/utils/pricing";

/**
 * Fetches all products from the database.
 */
export async function getAllProducts(): Promise<Product[]> {
  return prisma.product.findMany({
    orderBy: { createdAt: "asc" }
  });
}

/**
 * Fetches a single product by ID.
 */
export async function getProductById(
  id: string
): Promise<Product | null> {
  return prisma.product.findUnique({
    where: { id }
  });
}

/**
 * Returns the effective unit price for a product using its product-level discount only.
 */
export function getProductEffectiveUnitPrice(product: Product): number {
  return getEffectiveUnitPrice(
    product.originalPrice,
    product.discountPercent ?? 0
  );
}
