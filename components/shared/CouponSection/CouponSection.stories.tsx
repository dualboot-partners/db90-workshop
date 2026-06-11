import type { Meta, StoryObj } from "@storybook/nextjs";
import CouponSection from "./CouponSection";

const labels = {
  couponCodeLabel: "Coupon code",
  applyCouponLabel: "Apply",
  removeCouponLabel: "Remove",
  applyingCouponLabel: "Applying coupon...",
  couponPlaceholder: "Enter code"
};

const meta: Meta<typeof CouponSection> = {
  title: "CouponSection",
  component: CouponSection,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof CouponSection>;

export const Default: Story = {
  args: {
    appliedCouponCode: null,
    labels,
    onApply: () => {},
    onRemove: () => {}
  }
};

export const Applied: Story = {
  args: {
    appliedCouponCode: "SAVE20",
    labels,
    onApply: () => {},
    onRemove: () => {}
  }
};

export const Loading: Story = {
  args: {
    appliedCouponCode: null,
    isLoading: true,
    labels,
    onApply: () => {},
    onRemove: () => {}
  }
};

export const WithError: Story = {
  args: {
    appliedCouponCode: null,
    error: "Invalid coupon code",
    labels,
    onApply: () => {},
    onRemove: () => {}
  }
};
