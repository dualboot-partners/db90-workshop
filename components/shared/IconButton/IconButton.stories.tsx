import {
  ShoppingBagIcon,
  TrashIcon,
  XMarkIcon
} from "@heroicons/react/24/outline";
import type { Meta, StoryObj } from "@storybook/nextjs";
import IconButton from "./IconButton";

const meta: Meta<typeof IconButton> = {
  title: "IconButton",
  component: IconButton,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["default", "danger"] },
    "aria-label": { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof IconButton>;

export const Default: Story = {
  args: {
    icon: <XMarkIcon className="h-6 w-6" />,
    "aria-label": "Close",
    variant: "default"
  }
};

export const Danger: Story = {
  args: {
    icon: <TrashIcon className="h-6 w-6" />,
    "aria-label": "Delete",
    variant: "danger"
  }
};

export const WithBadge: Story = {
  render: function WithBadgeRender() {
    return (
      <IconButton
        icon={<ShoppingBagIcon className="h-6 w-6" />}
        aria-label="Cart"
      >
        <span
          className="absolute -right-1 -top-1 flex h-5 min-w-[1.25rem] items-center justify-center rounded-full bg-blue-600 px-1.5 text-xs font-bold text-white"
          aria-live="polite"
        >
          3
        </span>
      </IconButton>
    );
  }
};

export const AllVariants: Story = {
  render: () => (
    <div className="flex gap-4">
      <IconButton
        icon={<XMarkIcon className="h-6 w-6" />}
        aria-label="Close"
        variant="default"
      />
      <IconButton
        icon={<TrashIcon className="h-6 w-6" />}
        aria-label="Delete"
        variant="danger"
      />
    </div>
  )
};
