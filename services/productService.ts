import { prisma } from "@/db/prisma";
import type { Product } from "@prisma/client";

/**
 * Fetches all products from the database.
 */
export async function getAllProducts(): Promise<Product[]> {
  return prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });
}

/**
 * Fetches a single product by ID.
 */
export async function getProductById(
  id: string
): Promise<Product | null> {
  return prisma.product.findUnique({
    where: { id },
  });
}
