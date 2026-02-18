import type { Meta, StoryObj } from "@storybook/nextjs";
import Loading from "./Loading";

const meta: Meta<typeof Loading> = {
  title: "Loading",
  tags: ["autodocs"],
  component: Loading
};

export default meta;

export const Default: StoryObj<typeof Loading> = {
  args: {
    color: "bg-slate-200"
  }
};
