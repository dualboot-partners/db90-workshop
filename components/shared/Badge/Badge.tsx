import { classNames } from "@/utils/classNames";
import { cva, type VariantProps } from "class-variance-authority";

const badgeVariants = cva(
  "inline-flex items-center font-medium uppercase tracking-wider",
  {
    variants: {
      variant: {
        default:
          "bg-gray-900/80 text-white dark:bg-gray-100 dark:text-gray-900",
        success:
          "bg-green-100 text-green-800 dark:bg-green-900/30 dark:text-green-300",
        warning:
          "bg-yellow-100 text-yellow-800 dark:bg-yellow-900/30 dark:text-yellow-300",
        error: "bg-red-100 text-red-800 dark:bg-red-900/30 dark:text-red-300",
        info: "bg-blue-100 text-blue-800 dark:bg-blue-900/30 dark:text-blue-300"
      },
      size: {
        sm: "rounded-md px-2 py-1 text-xs",
        md: "rounded-md px-2.5 py-1 text-xs"
      }
    },
    defaultVariants: {
      variant: "default",
      size: "sm"
    }
  }
);

export interface BadgeProps extends VariantProps<typeof badgeVariants> {
  label: string;
  className?: string;
}

const Badge = ({
  label,
  variant = "default",
  size = "sm",
  className
}: Readonly<BadgeProps>): React.ReactElement => {
  return (
    <span className={classNames(badgeVariants({ variant, size }), className)}>
      {label}
    </span>
  );
};

export default Badge;
