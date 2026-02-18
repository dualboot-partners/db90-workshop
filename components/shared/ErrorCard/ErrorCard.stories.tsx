import type { Meta, StoryObj } from "@storybook/nextjs";
import Button from "../Button/Button";
import Link from "../Link/Link";
import ErrorCard from "./ErrorCard";

const meta: Meta<typeof ErrorCard> = {
  title: "ErrorCard",
  component: ErrorCard,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" },
    message: { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof ErrorCard>;

export const Default: Story = {
  args: {
    title: "Something went wrong",
    message: "An unexpected error occurred. Please try again.",
    children: (
      <Button variant="primary" onClick={() => {}}>
        Try again
      </Button>
    )
  }
};

export const WithMultipleActions: Story = {
  args: {
    title: "Page not found",
    message: "The order you are looking for could not be found.",
    children: (
      <div className="flex gap-3">
        <Button variant="primary" onClick={() => {}}>
          Try again
        </Button>
        <Link href="/" className="loop-button-secondary">
          Continue shopping
        </Link>
      </div>
    )
  }
};

export const TitleAndMessageOnly: Story = {
  args: {
    title: "Error",
    message: "No actions provided."
  }
};
