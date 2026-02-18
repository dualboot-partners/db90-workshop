import type { Meta, StoryObj } from "@storybook/nextjs";
import Price from "./Price";

const meta: Meta<typeof Price> = {
  title: "Price",
  component: Price,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "number" },
    currency: { control: "text" },
    variant: { control: "select", options: ["default", "large", "accent"] }
  }
};

export default meta;

type Story = StoryObj<typeof Price>;

export const Default: Story = {
  args: {
    value: 29.99,
    currency: "USD",
    variant: "default"
  }
};

export const Large: Story = {
  args: {
    value: 99.5,
    variant: "large"
  }
};

export const Accent: Story = {
  args: {
    value: 19.99,
    variant: "accent"
  }
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-col gap-2">
      <Price value={29.99} variant="default" />
      <Price value={99.5} variant="large" />
      <Price value={19.99} variant="accent" />
    </div>
  )
};
