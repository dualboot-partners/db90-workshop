"use client";

import { cva, type VariantProps } from "class-variance-authority";

const inlineAlertVariants = cva("rounded-md p-3 text-sm", {
  variants: {
    variant: {
      error: "bg-red-50 text-red-700 dark:bg-red-900/20 dark:text-red-400",
      info: "bg-blue-50 text-blue-700 dark:bg-blue-900/20 dark:text-blue-400",
      warning:
        "bg-yellow-50 text-yellow-700 dark:bg-yellow-900/20 dark:text-yellow-400"
    }
  },
  defaultVariants: {
    variant: "error"
  }
});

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
