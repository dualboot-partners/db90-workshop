"use client";

import { cva, type VariantProps } from "class-variance-authority";

const inlineAlertVariants = cva(
  "rounded-lg border px-4 py-3 text-xs leading-normal",
  {
    variants: {
      variant: {
        error:
          "border-red-200 bg-red-50 text-red-700 dark:border-red-800 dark:bg-red-900/20 dark:text-red-400",
        info: "border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-400",
        warning:
          "border-amber-200 bg-amber-50 text-amber-900 dark:border-amber-800 dark:bg-amber-900/20 dark:text-amber-200"
      }
    },
    defaultVariants: {
      variant: "error"
    }
  }
);

interface InlineAlertProps extends VariantProps<typeof inlineAlertVariants> {
  message: string;
  className?: string;
}

const InlineAlert = ({
  message,
  variant,
  className = ""
}: Readonly<InlineAlertProps>): React.ReactElement => {
  return (
    <p className={inlineAlertVariants({ variant, className })}>{message}</p>
  );
};

export default InlineAlert;
