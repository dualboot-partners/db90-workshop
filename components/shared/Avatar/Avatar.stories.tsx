import type { Meta, StoryObj } from "@storybook/nextjs";
import Avatar from "./Avatar";

const meta: Meta<typeof Avatar> = {
  title: "Avatar",
  component: Avatar,
  tags: ["autodocs"],
  argTypes: {
    initials: { control: "text" },
    size: { control: "select", options: ["sm", "md", "lg"] }
  }
};

export default meta;

type Story = StoryObj<typeof Avatar>;

export const Default: Story = {
  args: {
    initials: "SC",
    size: "md"
  }
};

export const Small: Story = {
  args: {
    initials: "AB",
    size: "sm"
  }
};

export const Large: Story = {
  args: {
    initials: "XY",
    size: "lg"
  }
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Avatar initials="S" size="sm" />
      <Avatar initials="MD" size="md" />
      <Avatar initials="LG" size="lg" />
    </div>
  )
};
