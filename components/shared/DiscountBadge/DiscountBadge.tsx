import { classNames } from "@/utils/classNames";

export interface DiscountBadgeProps {
  percent: number;
  label?: string;
  className?: string;
}

const DiscountBadge = ({
  percent,
  label,
  className
}: Readonly<DiscountBadgeProps>): React.ReactElement => {
  const displayLabel = label ?? `${percent}% off`;

  return (
    <span
      className={classNames(
        "bg-ds-discount-500 inline-flex items-center rounded-[6px] px-2 py-1 text-[10px] font-bold uppercase text-white",
        className
      )}
      data-testid="discount-badge"
    >
      {displayLabel}
    </span>
  );
};

export default DiscountBadge;
