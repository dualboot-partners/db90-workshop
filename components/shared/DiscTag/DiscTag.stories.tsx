import type { Meta, StoryObj } from "@storybook/nextjs";
import DiscTag from "./DiscTag";

const meta: Meta<typeof DiscTag> = {
  title: "DiscTag",
  component: DiscTag,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    variant: { control: "select", options: ["product", "coupon"] }
  }
};

export default meta;

type Story = StoryObj<typeof DiscTag>;

export const Product: Story = {
  args: {
    label: "30% product",
    variant: "product"
  }
};

export const Coupon: Story = {
  args: {
    label: "SAVE20",
    variant: "coupon"
  }
};
