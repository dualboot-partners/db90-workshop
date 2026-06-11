import type { Meta, StoryObj } from "@storybook/nextjs";
import { useState } from "react";
import CouponInput from "./CouponInput";

const meta: Meta<typeof CouponInput> = {
  title: "CouponInput",
  component: CouponInput,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof CouponInput>;

export const Default: Story = {
  args: {
    couponCode: null,
    onApply: () => {},
    onRemove: () => {}
  }
};

export const Applied: Story = {
  args: {
    couponCode: "SAVE20",
    onApply: () => {},
    onRemove: () => {}
  }
};

export const Interactive: Story = {
  render: () => {
    const InteractiveCoupon = () => {
      const [couponCode, setCouponCode] = useState<string | null>(null);
      return (
        <CouponInput
          couponCode={couponCode}
          onApply={setCouponCode}
          onRemove={() => setCouponCode(null)}
        />
      );
    };
    return <InteractiveCoupon />;
  }
};
