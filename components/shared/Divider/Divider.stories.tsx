import type { Meta, StoryObj } from "@storybook/nextjs";
import Divider from "./Divider";

const meta: Meta<typeof Divider> = {
  title: "Divider",
  tags: ["autodocs"],
  component: Divider
};

export default meta;

export const Default: StoryObj<typeof Divider> = {
  args: {}
};
