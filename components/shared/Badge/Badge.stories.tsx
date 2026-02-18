import type { Meta, StoryObj } from "@storybook/nextjs";
import Badge from "./Badge";

const meta: Meta<typeof Badge> = {
  title: "Badge",
  component: Badge,
  tags: ["autodocs"],
  argTypes: {
    label: { control: "text" },
    variant: {
      control: "select",
      options: ["default", "success", "warning", "error", "info"]
    },
    size: { control: "select", options: ["sm", "md"] }
  }
};

export default meta;

type Story = StoryObj<typeof Badge>;

export const Default: Story = {
  args: {
    label: "Category",
    variant: "default",
    size: "sm"
  }
};

export const Success: Story = {
  args: {
    label: "Completed",
    variant: "success"
  }
};

export const Warning: Story = {
  args: {
    label: "Pending",
    variant: "warning"
  }
};

export const Error: Story = {
  args: {
    label: "Failed",
    variant: "error"
  }
};

export const Info: Story = {
  args: {
    label: "New",
    variant: "info"
  }
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex flex-wrap gap-2">
      <Badge label="Default" variant="default" />
      <Badge label="Success" variant="success" />
      <Badge label="Warning" variant="warning" />
      <Badge label="Error" variant="error" />
      <Badge label="Info" variant="info" />
    </div>
  )
};

export const AllSizes: Story = {
  render: () => (
    <div className="flex items-center gap-4">
      <Badge label="Small" size="sm" />
      <Badge label="Medium" size="md" />
    </div>
  )
};
