import type { Meta, StoryObj } from "@storybook/nextjs";
import Link from "./Link";

const meta: Meta<typeof Link> = {
  title: "Link",
  component: Link,
  tags: ["autodocs"],
  argTypes: {
    href: { control: "text" },
    children: { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof Link>;

export const Internal: Story = {
  args: {
    href: "/",
    children: "Home"
  }
};

export const InternalWithPath: Story = {
  args: {
    href: "/checkout",
    children: "Go to checkout"
  }
};

export const External: Story = {
  args: {
    href: "https://example.com",
    children: "External link",
    target: "_blank",
    rel: "noopener noreferrer"
  }
};

export const Styled: Story = {
  args: {
    href: "/",
    children: "Styled link",
    className: "text-blue-600 hover:underline dark:text-blue-400"
  }
};
