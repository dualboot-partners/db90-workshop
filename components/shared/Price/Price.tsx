import { classNames } from "@/utils/classNames";
import { formatPrice as formatPriceUtil } from "@/utils/formatPrice";
import { cva, type VariantProps } from "class-variance-authority";

const priceVariants = cva("", {
  variants: {
    variant: {
      default: "font-medium text-gray-900 dark:text-white",
      large: "text-2xl font-bold text-blue-600 dark:text-blue-400",
      catalog: "text-2xl font-bold text-gray-900 dark:text-white",
      accent: "text-sm font-medium text-blue-600 dark:text-blue-400",
      sale: "text-2xl font-bold text-[#3b4fe8] dark:text-blue-400",
      saleHigh: "text-2xl font-bold text-red-600 dark:text-red-400"
    }
  },
  defaultVariants: {
    variant: "default"
  }
});

export interface PriceProps extends VariantProps<typeof priceVariants> {
  value: number;
  currency?: string;
  className?: string;
}

const Price = ({
  value,
  currency = "USD",
  variant = "default",
  className
}: Readonly<PriceProps>): React.ReactElement => {
  return (
    <span className={classNames(priceVariants({ variant }), className)}>
      {formatPriceUtil(value, currency)}
    </span>
  );
};

export default Price;
