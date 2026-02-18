import type { Meta, StoryObj } from "@storybook/nextjs";
import LoadingPage from "./LoadingPage";

const meta: Meta<typeof LoadingPage> = {
  title: "Shared/LoadingPage",
  component: LoadingPage,
  parameters: {
    layout: "fullscreen"
  },
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof LoadingPage>;

export const Default: Story = {};

export const InPageContext: Story = {
  render: function InPageContextRender() {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-gray-900">
        <LoadingPage />
      </div>
    );
  }
};
