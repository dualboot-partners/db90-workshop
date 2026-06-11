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
    price: 149.99,
    discountPercentage: 30,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Electronics",
  },
  {
    name: "Mechanical Keyboard",
    description: "RGB backlit mechanical keyboard with Cherry MX switches.",
    price: 129.0,
    discountPercentage: 20,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Electronics",
  },
  {
    name: "USB-C Hub",
    description: "7-in-1 USB-C hub with HDMI, USB 3.0, and SD card reader.",
    price: 49.99,
    discountPercentage: 15,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Electronics",
  },
  {
    name: "Leather Laptop Sleeve",
    description: "Handcrafted leather sleeve for 13–15 inch laptops.",
    price: 59.99,
    discountPercentage: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Accessories",
  },
  {
    name: "Desk Organizer",
    description: "Minimalist bamboo desk organizer with cable management.",
    price: 34.99,
    discountPercentage: 10,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Accessories",
  },
  {
    name: "Ergonomic Mouse Pad",
    description: "Extra-large mouse pad with wrist support and stitched edges.",
    price: 24.99,
    discountPercentage: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Accessories",
  },
  {
    name: "Cotton Crewneck Sweatshirt",
    description: "Unisex heavyweight cotton sweatshirt. Available in multiple colors.",
    price: 44.99,
    discountPercentage: 29,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Apparel",
  },
  {
    name: "Canvas Tote Bag",
    description: "Sturdy 100% cotton canvas tote with inner pocket.",
    price: 28.0,
    discountPercentage: null,
    imageUrl: "/assets/images/placeholder-product.svg",
    category: "Apparel",
  },
];

const coupons = [
  { code: "SAVE10", percentage: 10, status: "active" },
  { code: "SAVE20", percentage: 20, status: "active" },
  { code: "EXPIRED20", percentage: 20, status: "expired" },
  { code: "USED10", percentage: 10, status: "active" },
];

async function main(): Promise<void> {
  await prisma.couponRedemption.deleteMany();
  await prisma.coupon.deleteMany();
  await prisma.orderItem.deleteMany();
  await prisma.order.deleteMany();
  await prisma.product.deleteMany();

  for (const product of products) {
    await prisma.product.create({ data: product });
  }

  for (const coupon of coupons) {
    await prisma.coupon.create({ data: coupon });
  }

  const usedCoupon = await prisma.coupon.findUnique({
    where: { code: "USED10" },
  });
  if (usedCoupon) {
    await prisma.couponRedemption.create({
      data: { couponId: usedCoupon.id },
    });
  }

  console.log(
    `Seeded ${products.length} products and ${coupons.length} coupons.`
  );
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
