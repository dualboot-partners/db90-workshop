"use client";

import { cva, type VariantProps } from "class-variance-authority";
import type { ButtonHTMLAttributes } from "react";

const iconButtonVariants = cva(
  "inline-flex items-center justify-center rounded-md p-2 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 dark:focus:ring-offset-gray-900",
  {
    variants: {
      variant: {
        default:
          "text-gray-500 hover:bg-gray-100 hover:text-gray-700 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-gray-300",
        danger:
          "text-gray-500 hover:bg-red-50 hover:text-red-600 dark:hover:bg-gray-700 dark:hover:text-red-400"
      }
    },
    defaultVariants: {
      variant: "default"
    }
  }
);

export interface IconButtonProps
  extends
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children">,
    VariantProps<typeof iconButtonVariants> {
  icon: React.ReactNode;
  "aria-label": string;
  children?: React.ReactNode;
}

const IconButton = ({
  icon,
  variant = "default",
  className,
  children,
  ...rest
}: Readonly<IconButtonProps>): React.ReactElement => {
  return (
    <button
      type="button"
      className={iconButtonVariants({ variant, className })}
      {...rest}
    >
      <span className="relative inline-flex">
        {icon}
        {children}
      </span>
    </button>
  );
};

export default IconButton;
