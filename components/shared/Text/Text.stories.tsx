import type { Meta, StoryObj } from "@storybook/nextjs";
import Text from "./Text";

const meta: Meta<typeof Text> = {
  title: "Shared/Text",
  component: Text,
  parameters: {
    layout: "centered"
  },
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof Text>;

export const AllVariants: Story = {
  render: function AllVariantsRender() {
    return (
      <div className="flex flex-col gap-4">
        <Text variant="primary">Primary text (default)</Text>
        <Text variant="secondary">Secondary text</Text>
        <Text variant="muted">Muted text</Text>
        <Text variant="mutedLight">Muted light text</Text>
        <Text variant="error">Error text</Text>
      </div>
    );
  }
};

export const AllSizes: Story = {
  render: function AllSizesRender() {
    return (
      <div className="flex flex-col gap-4">
        <Text size="xs">Extra small text (xs)</Text>
        <Text size="sm">Small text (sm)</Text>
        <Text size="base">Base text (default)</Text>
        <Text size="lg">Large text (lg)</Text>
        <Text size="xl">Extra large text (xl)</Text>
        <Text size="2xl">2XL text</Text>
      </div>
    );
  }
};

export const AllWeights: Story = {
  render: function AllWeightsRender() {
    return (
      <div className="flex flex-col gap-4">
        <Text weight="normal">Normal weight (default)</Text>
        <Text weight="medium">Medium weight</Text>
        <Text weight="semibold">Semibold weight</Text>
        <Text weight="bold">Bold weight</Text>
      </div>
    );
  }
};

export const WithTruncate: Story = {
  render: function WithTruncateRender() {
    return (
      <div className="w-48">
        <Text truncate>
          This is a very long text that will be truncated with an ellipsis when
          it exceeds the container width
        </Text>
      </div>
    );
  }
};

export const WithMono: Story = {
  render: function WithMonoRender() {
    return (
      <div className="flex flex-col gap-4">
        <Text>Regular font: ABC123</Text>
        <Text mono>Monospace font: ABC123</Text>
      </div>
    );
  }
};

export const AsHeading: Story = {
  render: function AsHeadingRender() {
    return (
      <div className="flex flex-col gap-4">
        <Text as="h1" size="2xl" weight="bold">
          Heading 1
        </Text>
        <Text as="h2" size="xl" weight="semibold">
          Heading 2
        </Text>
        <Text as="h3" size="lg" weight="semibold">
          Heading 3
        </Text>
        <Text as="p">Paragraph text</Text>
      </div>
    );
  }
};

export const Playground: Story = {
  args: {
    children: "Sample text content",
    variant: "primary",
    size: "base",
    weight: "normal",
    truncate: false,
    mono: false,
    as: "span"
  }
};
