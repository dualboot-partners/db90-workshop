"use client";

import { Text } from "@/components/shared";

export interface DescriptionListItem {
  label: string;
  value: React.ReactNode;
  valueClassName?: string;
}

interface DescriptionListProps {
  items: ReadonlyArray<DescriptionListItem>;
  className?: string;
}

const DescriptionList = ({
  items,
  className = ""
}: Readonly<DescriptionListProps>): React.ReactElement => {
  return (
    <dl className={`space-y-3 ${className}`}>
      {items.map((item, index) => (
        <div key={index} className="flex justify-between">
          <Text as="dt" variant="muted">
            {item.label}
          </Text>
          <dd className={item.valueClassName ?? ""}>{item.value}</dd>
        </div>
      ))}
    </dl>
  );
};

export default DescriptionList;
