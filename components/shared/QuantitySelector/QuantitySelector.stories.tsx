import type { Meta, StoryObj } from "@storybook/nextjs";
import { useState } from "react";
import QuantitySelector from "./QuantitySelector";

const meta: Meta<typeof QuantitySelector> = {
  title: "QuantitySelector",
  component: QuantitySelector,
  tags: ["autodocs"],
  argTypes: {
    value: { control: "number" },
    min: { control: "number" },
    max: { control: "number" },
    "aria-label": { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof QuantitySelector>;

export const Default: Story = {
  args: {
    value: 1,
    min: 1,
    max: 99,
    onIncrease: () => {},
    onDecrease: () => {}
  }
};

export const Interactive: Story = {
  render: function InteractiveRender() {
    const [value, setValue] = useState(2);
    return (
      <div className="flex items-center gap-4">
        <QuantitySelector
          value={value}
          min={1}
          max={10}
          onIncrease={() => setValue((v) => Math.min(10, v + 1))}
          onDecrease={() => setValue((v) => Math.max(1, v - 1))}
          aria-label="Quantity"
        />
        <span className="text-sm text-gray-500">Value: {value}</span>
      </div>
    );
  }
};

export const AtMin: Story = {
  args: {
    value: 1,
    min: 1,
    max: 99,
    onIncrease: () => {},
    onDecrease: () => {}
  }
};

export const AtMax: Story = {
  args: {
    value: 99,
    min: 1,
    max: 99,
    onIncrease: () => {},
    onDecrease: () => {}
  }
};
