import type { Meta, StoryObj } from "@storybook/nextjs";
import Link from "../Link/Link";
import PageHeader from "./PageHeader";

const meta: Meta<typeof PageHeader> = {
  title: "PageHeader",
  component: PageHeader,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    subtitle: { control: "text" },
    size: { control: "select", options: ["default", "large"] }
  }
};

export default meta;

type Story = StoryObj<typeof PageHeader>;

export const Default: Story = {
  args: {
    title: "Page Title"
  }
};

export const WithSubtitle: Story = {
  args: {
    title: "Product Catalog",
    subtitle: "Browse our selection of products",
    size: "large"
  }
};

export const WithAction: Story = {
  args: {
    title: "Orders",
    action: (
      <Link
        href="/"
        className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        Back to shop
      </Link>
    )
  }
};

export const Full: Story = {
  args: {
    title: "Checkout",
    subtitle: "Review your order",
    action: (
      <Link
        href="/"
        className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
      >
        Continue shopping
      </Link>
    )
  }
};
