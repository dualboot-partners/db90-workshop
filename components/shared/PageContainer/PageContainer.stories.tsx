import type { Meta, StoryObj } from "@storybook/nextjs";
import PageContainer from "./PageContainer";

const meta: Meta<typeof PageContainer> = {
  title: "PageContainer",
  component: PageContainer,
  tags: ["autodocs"],
  argTypes: {
    maxWidth: {
      control: "select",
      options: ["sm", "md", "lg", "xl", "2xl", "full"]
    }
  }
};

export default meta;

type Story = StoryObj<typeof PageContainer>;

export const Full: Story = {
  args: {
    maxWidth: "full",
    children: <p>Full width content (loop-main-content only)</p>
  }
};

export const Narrow: Story = {
  args: {
    maxWidth: "md",
    children: (
      <p className="rounded border border-gray-200 p-4 dark:border-gray-700">
        Centered content with max-w-md
      </p>
    )
  }
};

export const TwoXL: Story = {
  args: {
    maxWidth: "2xl",
    children: (
      <p className="rounded border border-gray-200 p-4 dark:border-gray-700">
        Centered content with max-w-2xl (e.g. checkout)
      </p>
    )
  }
};
