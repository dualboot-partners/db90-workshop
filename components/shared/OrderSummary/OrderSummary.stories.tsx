import type { Meta, StoryObj } from "@storybook/nextjs";
import type { OrderPricingSummary } from "@/types/pricing";
import OrderSummary from "./OrderSummary";

const mockPricing: OrderPricingSummary = {
  items: [],
  originalSubtotal: 179.98,
  productDiscountTotal: 45.0,
  couponDiscountTotal: 25.8,
  total: 109.18,
  totalSavings: 70.8,
  couponCode: "SAVE20",
  hasProductDiscountWins: true
};

const labels = {
  subtotalLabel: "Subtotal",
  productDiscountsLabel: "Product discounts",
  couponDiscountLabel: "Coupon discount",
  couponDiscountWithCodeLabel: "Coupon ({{code}})",
  totalLabel: "Total",
  totalSavingsLabel: "You save ${{amount}} total"
};

const meta: Meta<typeof OrderSummary> = {
  title: "OrderSummary",
  component: OrderSummary,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof OrderSummary>;

export const WithDiscounts: Story = {
  args: {
    pricing: mockPricing,
    labels
  }
};

export const NoDiscounts: Story = {
  args: {
    pricing: {
      ...mockPricing,
      productDiscountTotal: 0,
      couponDiscountTotal: 0,
      totalSavings: 0,
      total: mockPricing.originalSubtotal,
      couponCode: null
    },
    labels
  }
};
