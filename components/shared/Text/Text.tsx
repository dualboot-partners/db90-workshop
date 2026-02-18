"use client";

import { cva, type VariantProps } from "class-variance-authority";
import React from "react";

const textVariants = cva("", {
  variants: {
    variant: {
      primary: "text-gray-900 dark:text-white",
      secondary: "text-gray-700 dark:text-gray-300",
      muted: "text-gray-600 dark:text-gray-400",
      mutedLight: "text-gray-500 dark:text-gray-400",
      error: "text-red-700 dark:text-red-400"
    },
    size: {
      xs: "text-xs",
      sm: "text-sm",
      base: "",
      lg: "text-lg",
      xl: "text-xl",
      "2xl": "text-2xl"
    },
    weight: {
      normal: "",
      medium: "font-medium",
      semibold: "font-semibold",
      bold: "font-bold"
    }
  },
  defaultVariants: {
    variant: "primary",
    size: "base",
    weight: "normal"
  }
});

type TextElement =
  | "span"
  | "p"
  | "h1"
  | "h2"
  | "h3"
  | "h4"
  | "dt"
  | "dd"
  | "label";

interface TextProps extends VariantProps<typeof textVariants> {
  as?: TextElement;
  children: React.ReactNode;
  className?: string;
  truncate?: boolean;
  mono?: boolean;
}

const Text = ({
  as: Component = "span",
  variant,
  size,
  weight,
  children,
  className = "",
  truncate = false,
  mono = false
}: Readonly<TextProps>): React.ReactElement => {
  const classes = [
    textVariants({ variant, size, weight }),
    truncate && "truncate",
    mono && "font-mono",
    className
  ]
    .filter(Boolean)
    .join(" ");

  return <Component className={classes}>{children}</Component>;
};

export default Text;
