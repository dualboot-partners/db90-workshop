import type { Meta, StoryObj } from "@storybook/nextjs";
import Button from "./Button";

const meta: Meta<typeof Button> = {
  title: "Button",
  tags: ["autodocs"],
  component: Button,
  argTypes: {
    variant: {
      control: { type: "select" },
      options: ["primary", "secondary", "link"]
    },
    onClick: { action: "clicked" }
  }
};

export default meta;

export const Primary: StoryObj<typeof Button> = {
  args: {
    variant: "primary",
    label: "Primary Button"
  }
};

export const Secondary: StoryObj<typeof Button> = {
  args: {
    variant: "secondary",
    label: "Secondary Button"
  }
};

export const Link: StoryObj<typeof Button> = {
  args: {
    variant: "link",
    label: "Visit Dualboot Partners",
    href: "http://dualbootpartners.com",
    target: "_blank"
  }
};

export const WithChildren: StoryObj<typeof Button> = {
  args: {
    variant: "primary",
    label: "Button with icon",
    children: <span style={{ marginLeft: "8px" }}>→</span>
  }
};

export const WithOnClick: StoryObj<typeof Button> = {
  args: {
    variant: "secondary",
    label: "Click me!",
    onClick: () => alert("Button clicked!")
  }
};

export const CustomStyled: StoryObj<typeof Button> = {
  args: {
    variant: "primary",
    label: "Custom Styled",
    className: "rounded-full px-8"
  }
};

export const SubmitButton: StoryObj<typeof Button> = {
  args: {
    variant: "primary",
    label: "Submit Form",
    type: "submit"
  }
};

export const InternalLink: StoryObj<typeof Button> = {
  args: {
    variant: "link",
    label: "Go to About Page",
    href: "/about"
  }
};
