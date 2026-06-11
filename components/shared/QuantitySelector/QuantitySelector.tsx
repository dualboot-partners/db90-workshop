"use client";

import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";
import { cva, type VariantProps } from "class-variance-authority";

const quantitySelectorVariants = cva(
  "inline-flex items-center border border-gray-200 dark:border-gray-700",
  {
    variants: {
      size: {
        default: "rounded-md",
        compact: "rounded-lg"
      }
    },
    defaultVariants: {
      size: "default"
    }
  }
);

const buttonVariants = cva(
  "flex items-center justify-center text-gray-700 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-300 dark:hover:bg-gray-700",
  {
    variants: {
      size: {
        default: "h-9 w-9",
        compact: "h-7 w-7 text-sm"
      }
    },
    defaultVariants: {
      size: "default"
    }
  }
);

const valueVariants = cva(
  "text-center font-normal tabular-nums text-gray-700 dark:text-gray-300",
  {
    variants: {
      size: {
        default:
          "min-w-10 px-2 text-sm font-medium text-gray-900 dark:text-white",
        compact: "h-7 w-8 text-sm"
      }
    },
    defaultVariants: {
      size: "default"
    }
  }
);

interface QuantitySelectorProps extends VariantProps<
  typeof quantitySelectorVariants
> {
  value: number;
  min?: number;
  max?: number;
  onIncrease: () => void;
  onDecrease: () => void;
  "aria-label"?: string;
}

const QuantitySelector = ({
  value,
  min = 1,
  max = 99,
  onIncrease,
  onDecrease,
  size = "default",
  "aria-label": ariaLabel = "Quantity"
}: Readonly<QuantitySelectorProps>): React.ReactElement => {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <div
      className={quantitySelectorVariants({ size })}
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={!canDecrease}
        className={buttonVariants({ size })}
        aria-label="Decrease quantity"
      >
        {size === "compact" ? (
          <span aria-hidden="true">−</span>
        ) : (
          <MinusIcon className="h-4 w-4" />
        )}
      </button>
      <span className={valueVariants({ size })} aria-live="polite">
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={!canIncrease}
        className={buttonVariants({ size })}
        aria-label="Increase quantity"
      >
        {size === "compact" ? (
          <span aria-hidden="true">+</span>
        ) : (
          <PlusIcon className="h-4 w-4" />
        )}
      </button>
    </div>
  );
};

export default QuantitySelector;
