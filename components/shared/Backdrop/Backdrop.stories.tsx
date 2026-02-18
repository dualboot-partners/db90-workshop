import type { Meta, StoryObj } from "@storybook/nextjs";
import { useState } from "react";
import Backdrop from "./Backdrop";

const meta: Meta<typeof Backdrop> = {
  title: "Backdrop",
  component: Backdrop,
  tags: ["autodocs"],
  argTypes: {
    variant: { control: "select", options: ["overlay", "transparent"] }
  }
};

export default meta;

type Story = StoryObj<typeof Backdrop>;

export const Overlay: Story = {
  render: function OverlayRender() {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Show overlay
        </button>
        {open && (
          <>
            <Backdrop variant="overlay" onClick={() => setOpen(false)} />
            <div className="fixed left-1/2 top-1/2 z-50 -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl dark:bg-gray-800">
              <p className="mb-4">Content above overlay</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded bg-gray-200 px-3 py-1 dark:bg-gray-700"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
};

export const Transparent: Story = {
  render: function TransparentRender() {
    const [open, setOpen] = useState(false);
    return (
      <div>
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="rounded bg-blue-600 px-4 py-2 text-white"
        >
          Show transparent backdrop
        </button>
        {open && (
          <>
            <Backdrop variant="transparent" onClick={() => setOpen(false)} />
            <div className="fixed left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 rounded-lg border border-gray-300 bg-white p-6 shadow-lg dark:border-gray-600 dark:bg-gray-800">
              <p className="mb-4">Dropdown-style content</p>
              <button
                type="button"
                onClick={() => setOpen(false)}
                className="rounded bg-gray-200 px-3 py-1 dark:bg-gray-700"
              >
                Close
              </button>
            </div>
          </>
        )}
      </div>
    );
  }
};
