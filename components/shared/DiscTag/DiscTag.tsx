import { classNames } from "@/utils/classNames";
import { cva, type VariantProps } from "class-variance-authority";

const discTagVariants = cva(
  "inline-flex items-center rounded px-1.5 py-0.5 text-[11px] font-semibold",
  {
    variants: {
      variant: {
        product:
          "border border-emerald-200 bg-emerald-50 text-ds-discount-500 dark:border-emerald-800 dark:bg-emerald-900/20",
        coupon:
          "border border-blue-200 bg-blue-50 text-blue-700 dark:border-blue-800 dark:bg-blue-900/20 dark:text-blue-300"
      }
    },
    defaultVariants: {
      variant: "product"
    }
  }
);

export interface DiscTagProps extends VariantProps<typeof discTagVariants> {
  label: string;
  className?: string;
}

const DiscTag = ({
  label,
  variant = "product",
  className
}: Readonly<DiscTagProps>): React.ReactElement => {
  return (
    <span
      className={classNames(discTagVariants({ variant }), className)}
      data-testid="disc-tag"
    >
      {label}
    </span>
  );
};

export default DiscTag;
