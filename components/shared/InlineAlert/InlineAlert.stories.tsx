import type { Meta, StoryObj } from "@storybook/nextjs";
import InlineAlert from "./InlineAlert";

const meta: Meta<typeof InlineAlert> = {
  title: "Shared/InlineAlert",
  component: InlineAlert,
  parameters: {
    layout: "centered"
  },
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof InlineAlert>;

export const AllVariants: Story = {
  render: function AllVariantsRender() {
    return (
      <div className="flex w-96 flex-col gap-4">
        <InlineAlert
          variant="error"
          message="This is an error message. Please check your input."
        />
        <InlineAlert
          variant="info"
          message="This is an info message. Here's some helpful information."
        />
        <InlineAlert
          variant="warning"
          message="This is a warning message. Please proceed with caution."
        />
      </div>
    );
  }
};

export const Error: Story = {
  args: {
    variant: "error",
    message: "Unable to process your request. Please try again."
  }
};

export const Info: Story = {
  args: {
    variant: "info",
    message: "Your changes have been saved successfully."
  }
};

export const Warning: Story = {
  args: {
    variant: "warning",
    message: "This action cannot be undone. Are you sure you want to continue?"
  }
};

export const InFormContext: Story = {
  render: function InFormContextRender() {
    return (
      <div className="w-96 space-y-4">
        <div>
          <label className="mb-2 block text-sm font-medium">Email</label>
          <input
            type="email"
            className="w-full rounded-md border border-red-500 px-3 py-2"
            placeholder="john@example.com"
          />
          <InlineAlert
            variant="error"
            message="Please enter a valid email address."
            className="mt-2"
          />
        </div>
        <div>
          <label className="mb-2 block text-sm font-medium">Password</label>
          <input
            type="password"
            className="w-full rounded-md border border-gray-300 px-3 py-2"
            placeholder="••••••••"
          />
          <InlineAlert
            variant="info"
            message="Password must be at least 8 characters long."
            className="mt-2"
          />
        </div>
      </div>
    );
  }
};

export const Playground: Story = {
  args: {
    variant: "error",
    message: "This is an inline alert message."
  }
};
