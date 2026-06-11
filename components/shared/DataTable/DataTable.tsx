"use client";

import { classNames } from "@/utils/classNames";
import { useRouter } from "next/navigation";
import { useCallback } from "react";

export interface DataTableColumn<T> {
  key: string;
  header: string;
  render: (item: T) => React.ReactNode;
  cellClassName?: string;
  headerClassName?: string;
}

export interface DataTableProps<T> {
  columns: ReadonlyArray<DataTableColumn<T>>;
  data: ReadonlyArray<T>;
  getRowId: (item: T) => string;
  getRowHref?: (item: T) => string;
  emptyState?: React.ReactNode;
  className?: string;
}

function DataTableInner<T>({
  columns,
  data,
  getRowId,
  getRowHref,
  emptyState,
  className
}: Readonly<DataTableProps<T>>): React.ReactElement {
  const router = useRouter();

  const handleRowActivate = useCallback(
    (item: T) => {
      const href = getRowHref?.(item);
      if (href) {
        router.push(href);
      }
    },
    [getRowHref, router]
  );

  if (data.length === 0 && emptyState != null) {
    return <>{emptyState}</>;
  }

  return (
    <div className={classNames("loop-card overflow-hidden", className)}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-[400px] text-left text-sm">
          <thead>
            <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
              {columns.map((col) => (
                <th
                  key={col.key}
                  className={classNames(
                    "px-6 py-4 font-semibold text-gray-900 dark:text-white",
                    col.headerClassName
                  )}
                >
                  {col.header}
                </th>
              ))}
            </tr>
          </thead>
          <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
            {data.map((item) => {
              const rowHref = getRowHref?.(item);
              const isClickable = rowHref != null;

              return (
                <tr
                  key={getRowId(item)}
                  className={classNames(
                    "bg-white dark:bg-gray-900",
                    isClickable &&
                      "cursor-pointer hover:bg-gray-50 dark:hover:bg-gray-800"
                  )}
                  onClick={
                    isClickable ? () => handleRowActivate(item) : undefined
                  }
                  onKeyDown={
                    isClickable
                      ? (event) => {
                          if (event.key === "Enter" || event.key === " ") {
                            event.preventDefault();
                            handleRowActivate(item);
                          }
                        }
                      : undefined
                  }
                  tabIndex={isClickable ? 0 : undefined}
                  role={isClickable ? "link" : undefined}
                >
                  {columns.map((col) => (
                    <td
                      key={col.key}
                      className={classNames(
                        "px-6 py-4 text-gray-900 dark:text-white",
                        col.cellClassName
                      )}
                    >
                      {col.render(item)}
                    </td>
                  ))}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

const DataTable = DataTableInner as <T>(
  props: Readonly<DataTableProps<T>>
) => React.ReactElement;

export default DataTable;
