import type { Meta, StoryObj } from "@storybook/nextjs";
import EmptyState from "./EmptyState";

const meta: Meta<typeof EmptyState> = {
  title: "EmptyState",
  component: EmptyState,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    description: { control: "text" },
    actionLabel: { control: "text" },
    actionHref: { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof EmptyState>;

export const Default: Story = {
  args: {
    title: "No items yet",
    description: "Your cart is empty. Add some products to get started.",
    actionLabel: "Continue shopping",
    actionHref: "/"
  }
};

export const TitleOnly: Story = {
  args: {
    title: "Nothing here",
    actionLabel: "Go back",
    actionHref: "/"
  }
};

export const WithDescription: Story = {
  args: {
    title: "No orders found",
    description:
      "You haven't placed any orders yet. When you do, they will appear here.",
    actionLabel: "Start shopping",
    actionHref: "/"
  }
};
