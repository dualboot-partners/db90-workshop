/**
 * Load env so DATABASE_URL is set when running via `tsx prisma/seed.ts`.
 * Uses .env then .env.development so seed works without a root .env file.
 */
import { config } from "dotenv";

config(); // .env from project root
if (!process.env.DATABASE_URL) {
  config({ path: ".env.development" });
}

import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

const products = [
  {
    name: "Wireless Headphones",
    description: "Premium noise-cancelling over-ear headphones with 30-hour battery.",
    originalPrice: 149.99,
    discountPercent: 30,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Electronics",
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with Cherry MX switches.",
    originalPrice: 129.0,
    discountPercent: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Electronics",
  },
  {
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.",
    originalPrice: 49.99,
    discountPercent: 20,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Electronics",
  },
  {
    name: "Leather Laptop Sleeve",
    description: "Handcrafted leather sleeve for 13–15 inch laptops.",
    originalPrice: 59.99,
    discountPercent: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Accessories",
  },
  {
    name: "Desk Organizer",
    description: "Minimalist bamboo desk organizer with cable management.",
    originalPrice: 34.99,
    discountPercent: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Accessories",
  },
  {
    name: "Ergonomic Mouse Pad",
    description: "Extra-large mouse pad with wrist support and stitched edges.",
    originalPrice: 24.99,
    discountPercent: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Accessories",
  },
  {
    name: "Cotton Crewneck Sweatshirt",
    description: "Unisex heavyweight cotton sweatshirt. Available in multiple colors.",
    originalPrice: 44.99,
    discountPercent: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Apparel",
  },
  {
    name: "Canvas Tote Bag",
    description: "Sturdy 100% cotton canvas tote with inner pocket.",
    originalPrice: 28.0,
    discountPercent: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Apparel",
  },
];

async function main(): Promise<void> {
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();
  await prisma.coupon.deleteMany();

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  await prisma.coupon.create({
    data: {
      code: "SAVE20",
      discountPercent: 20,
      isActive: true,
      expiresAt: null,
    },
  });

  console.log(`Seeded ${products.length} products and 1 coupon.`);
}

main()
  .then(async () => {
    await prisma.$disconnect();
  })
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
