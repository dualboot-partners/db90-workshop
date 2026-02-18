import type { Meta, StoryObj } from "@storybook/nextjs";
import { useState } from "react";
import Button from "../Button/Button";
import Drawer from "./Drawer";

const meta: Meta<typeof Drawer> = {
  title: "Drawer",
  component: Drawer,
  tags: ["autodocs"],
  argTypes: {
    title: { control: "text" }
  }
};

export default meta;

type Story = StoryObj<typeof Drawer>;

export const Default: Story = {
  render: function DefaultRender() {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open drawer</Button>
        <Drawer
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Drawer title"
        >
          <p>Drawer body content goes here.</p>
        </Drawer>
      </div>
    );
  }
};

export const WithFooter: Story = {
  render: function WithFooterRender() {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <Button onClick={() => setOpen(true)}>Open drawer with footer</Button>
        <Drawer
          isOpen={open}
          onClose={() => setOpen(false)}
          title="Cart"
          footer={
            <div className="flex flex-col gap-2">
              <div className="flex justify-between text-lg font-semibold">
                <span>Subtotal</span>
                <span>$99.00</span>
              </div>
              <Button variant="primary" className="w-full">
                Checkout
              </Button>
            </div>
          }
        >
          <p>Cart items would appear here.</p>
        </Drawer>
      </div>
    );
  }
};
