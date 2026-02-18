import { classNames } from "@/utils/classNames";
import { cva, type VariantProps } from "class-variance-authority";

const titleVariants = cva("font-bold text-gray-900 dark:text-white", {
  variants: {
    size: {
      default: "text-2xl",
      large: "text-3xl tracking-tight md:text-4xl"
    }
  },
  defaultVariants: {
    size: "default"
  }
});

export interface PageHeaderProps extends VariantProps<typeof titleVariants> {
  title: string;
  subtitle?: string;
  action?: React.ReactNode;
  className?: string;
}

const PageHeader = ({
  title,
  subtitle,
  action,
  size = "default",
  className
}: Readonly<PageHeaderProps>): React.ReactElement => {
  return (
    <div
      className={classNames(
        action ? "mb-6 flex items-center justify-between" : "mb-10",
        className
      )}
    >
      <div>
        <h1
          className={classNames(
            titleVariants({ size }),
            subtitle ? "mb-2" : ""
          )}
        >
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg text-gray-600 dark:text-gray-400">{subtitle}</p>
        )}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </div>
  );
};

export default PageHeader;
