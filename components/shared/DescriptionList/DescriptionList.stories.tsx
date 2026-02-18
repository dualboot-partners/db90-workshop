import type { Meta, StoryObj } from "@storybook/nextjs";
import DescriptionList from "./DescriptionList";
import type { DescriptionListItem } from "./DescriptionList";
import { Text } from "@/components/shared";

const meta: Meta<typeof DescriptionList> = {
  title: "Shared/DescriptionList",
  component: DescriptionList,
  parameters: {
    layout: "centered"
  },
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof DescriptionList>;

const basicItems: DescriptionListItem[] = [
  { label: "Order ID", value: "ORD-12345" },
  { label: "Total", value: "$99.99" },
  { label: "Date", value: "Jan 15, 2024" }
];

const styledItems: DescriptionListItem[] = [
  {
    label: "Order ID",
    value: (
      <Text size="sm" weight="medium" mono>
        ORD-12345
      </Text>
    )
  },
  {
    label: "Total",
    value: <Text weight="semibold">$99.99</Text>
  },
  {
    label: "Date",
    value: <Text>Jan 15, 2024</Text>
  }
];

export const Default: Story = {
  args: {
    items: basicItems
  }
};

export const WithStyledValues: Story = {
  args: {
    items: styledItems
  }
};

export const OrderSummary: Story = {
  render: function OrderSummaryRender() {
    const items: DescriptionListItem[] = [
      { label: "Subtotal", value: "$89.99" },
      { label: "Shipping", value: "$10.00" },
      { label: "Tax", value: "$8.00" },
      {
        label: "Total",
        value: (
          <Text weight="bold" size="lg">
            $107.99
          </Text>
        )
      }
    ];

    return (
      <div className="w-80 rounded-lg border border-gray-200 p-6 dark:border-gray-700">
        <DescriptionList items={items} />
      </div>
    );
  }
};

export const UserProfile: Story = {
  render: function UserProfileRender() {
    const items: DescriptionListItem[] = [
      { label: "Name", value: "John Doe" },
      { label: "Email", value: "john@example.com" },
      { label: "Role", value: "Administrator" },
      { label: "Status", value: <span className="text-green-600">Active</span> }
    ];

    return (
      <div className="w-96 rounded-lg border border-gray-200 p-6 dark:border-gray-700">
        <h3 className="mb-4 text-lg font-semibold">User Details</h3>
        <DescriptionList items={items} />
      </div>
    );
  }
};

export const Playground: Story = {
  args: {
    items: basicItems
  }
};
