import { classNames } from "@/utils/classNames";
import { formatPrice as formatPriceUtil } from "@/utils/formatPrice";
import { cva, type VariantProps } from "class-variance-authority";

const priceVariants = cva("", {
  variants: {
    variant: {
      default: "font-medium text-gray-900 dark:text-white",
      large: "text-2xl font-bold text-blue-600 dark:text-blue-400",
      productCard: "text-[19px] font-bold text-[#3b4fe8]",
      accent: "text-[13px] font-normal text-[#3b4fe8]",
      strikethrough:
        "text-[11px] font-normal text-gray-400 line-through dark:text-gray-500",
      lineTotal: "text-sm font-semibold text-gray-900 dark:text-white"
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
