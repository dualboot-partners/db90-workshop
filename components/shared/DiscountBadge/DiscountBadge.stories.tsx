import type { Meta, StoryObj } from "@storybook/nextjs";
import DiscountBadge from "./DiscountBadge";

const meta: Meta<typeof DiscountBadge> = {
  title: "DiscountBadge",
  component: DiscountBadge,
  tags: ["autodocs"],
  argTypes: {
    percent: { control: "number" },
    label: { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof DiscountBadge>;

export const Default: Story = {
  args: {
    percent: 30
  }
};

export const CustomLabel: Story = {
  args: {
    percent: 20,
    label: "20% off"
  }
};
