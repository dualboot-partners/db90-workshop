"use client";

import { cva, type VariantProps } from "class-variance-authority";

const backdropVariants = cva("fixed inset-0", {
  variants: {
    variant: {
      overlay:
        "z-40 bg-gray-900/60 backdrop-blur-sm transition-opacity dark:bg-gray-950/70",
      transparent: "z-10"
    }
  },
  defaultVariants: {
    variant: "overlay"
  }
});

export interface BackdropProps
  extends
    VariantProps<typeof backdropVariants>,
    React.HTMLAttributes<HTMLDivElement> {
  onClick: () => void;
  className?: string;
}

const Backdrop = ({
  variant = "overlay",
  onClick,
  className,
  ...rest
}: Readonly<BackdropProps>): React.ReactElement => {
  return (
    <div
      role="presentation"
      aria-hidden
      className={backdropVariants({ variant, className })}
      onClick={onClick}
      onKeyDown={(e) => {
        if (e.key === "Escape") onClick();
      }}
      {...rest}
    />
  );
};

export default Backdrop;
