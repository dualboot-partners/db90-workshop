"use client";

import { MinusIcon, PlusIcon } from "@heroicons/react/24/outline";

interface QuantitySelectorProps {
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
  "aria-label": ariaLabel = "Quantity"
}: Readonly<QuantitySelectorProps>): React.ReactElement => {
  const canDecrease = value > min;
  const canIncrease = value < max;

  return (
    <div
      className="inline-flex items-center rounded-md border border-gray-300 dark:border-gray-600"
      role="group"
      aria-label={ariaLabel}
    >
      <button
        type="button"
        onClick={onDecrease}
        disabled={!canDecrease}
        className="flex h-9 w-9 items-center justify-center text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-700"
        aria-label="Decrease quantity"
      >
        <MinusIcon className="h-4 w-4" />
      </button>
      <span
        className="min-w-10 px-2 text-center text-sm font-medium tabular-nums text-gray-900 dark:text-white"
        aria-live="polite"
      >
        {value}
      </span>
      <button
        type="button"
        onClick={onIncrease}
        disabled={!canIncrease}
        className="flex h-9 w-9 items-center justify-center text-gray-600 transition-colors hover:bg-gray-100 disabled:cursor-not-allowed disabled:opacity-50 dark:text-gray-400 dark:hover:bg-gray-700"
        aria-label="Increase quantity"
      >
        <PlusIcon className="h-4 w-4" />
      </button>
    </div>
  );
};

export default QuantitySelector;
