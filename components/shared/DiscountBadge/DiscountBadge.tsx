import { classNames } from "@/utils/classNames";
import { isHighProductDiscount } from "@/utils/productDiscount";
import { cva, type VariantProps } from "class-variance-authority";

const discountBadgeVariants = cva(
  "inline-flex items-center rounded-md px-2 py-1 text-xs font-medium",
  {
    variants: {
      tier: {
        standard:
          "bg-green-100 text-green-800 normal-case dark:bg-green-900/30 dark:text-green-300",
        high: "bg-red-100 text-red-800 uppercase dark:bg-red-900/30 dark:text-red-300"
      }
    },
    defaultVariants: {
      tier: "standard"
    }
  }
);

export interface DiscountBadgeProps extends VariantProps<
  typeof discountBadgeVariants
> {
  discountPercentage: number;
  className?: string;
}

/**
 * Shop product discount badge with tiered styling (green/lowercase below 30%, red/uppercase at 30%+).
 */
const DiscountBadge = ({
  discountPercentage,
  className
}: Readonly<DiscountBadgeProps>): React.ReactElement => {
  const tier = isHighProductDiscount(discountPercentage) ? "high" : "standard";
  const label = isHighProductDiscount(discountPercentage)
    ? `${discountPercentage}% OFF`
    : `${discountPercentage}% off`;

  return (
    <span
      className={classNames(discountBadgeVariants({ tier }), className)}
      data-testid="discount-badge"
    >
      {label}
    </span>
  );
};

export default DiscountBadge;
