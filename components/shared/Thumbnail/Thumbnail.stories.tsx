import type { Meta, StoryObj } from "@storybook/nextjs";
import Thumbnail from "./Thumbnail";

const meta: Meta<typeof Thumbnail> = {
  title: "Shared/Thumbnail",
  component: Thumbnail,
  parameters: {
    layout: "centered"
  },
  tags: ["autodocs"]
};

export default meta;
type Story = StoryObj<typeof Thumbnail>;

const sampleImage = "/assets/images/placeholder-product.svg";

export const AllSizes: Story = {
  render: function AllSizesRender() {
    return (
      <div className="flex items-end gap-4">
        <div className="flex flex-col items-center gap-2">
          <Thumbnail src={sampleImage} alt="Small thumbnail" size="sm" />
          <span className="text-sm">Small (48px)</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Thumbnail src={sampleImage} alt="Medium thumbnail" size="md" />
          <span className="text-sm">Medium (64px)</span>
        </div>
        <div className="flex flex-col items-center gap-2">
          <Thumbnail src={sampleImage} alt="Large thumbnail" size="lg" />
          <span className="text-sm">Large (80px)</span>
        </div>
      </div>
    );
  }
};

export const Small: Story = {
  args: {
    src: sampleImage,
    alt: "Small product thumbnail",
    size: "sm"
  }
};

export const Medium: Story = {
  args: {
    src: sampleImage,
    alt: "Medium product thumbnail",
    size: "md"
  }
};

export const Large: Story = {
  args: {
    src: sampleImage,
    alt: "Large product thumbnail",
    size: "lg"
  }
};

export const Playground: Story = {
  args: {
    src: sampleImage,
    alt: "Product thumbnail",
    size: "md"
  }
};
