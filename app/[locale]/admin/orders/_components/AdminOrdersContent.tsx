"use client";

import {
  Badge,
  Divider,
  EmptyState,
  Link,
  PageContainer,
  PageHeader,
  Price,
  Text
} from "@/components/shared";
import appRoutes from "@/routes/appRoutes";
import { classNames } from "@/utils/classNames";
import { formatDate } from "@/utils/formatDate";
import { ChevronDownIcon, ChevronRightIcon } from "@heroicons/react/24/outline";
import { useState } from "react";

interface OrderLineItem {
  productId: string;
  name: string;
  quantity: number;
  unitPrice: number;
}

type OrderRow = {
  id: string;
  totalPrice: number;
  originalTotal: number;
  discountAmount: number;
  couponCode: string | null;
  status: string;
  createdAt: Date;
  items: OrderLineItem[];
};

interface AdminOrdersContentProps {
  orders: OrderRow[];
  pageTitle: string;
  orderIdColumn: string;
  dateColumn: string;
  totalColumn: string;
  statusColumn: string;
  emptyTitle: string;
  emptyDescription: string;
  backToShopLabel: string;
  originalSubtotalLabel: string;
  youSavedLabel: string;
  couponUsedLabel: string;
  finalTotalLabel: string;
  lineItemsLabel: string;
  toggleBreakdownLabel: string;
}

const AdminOrdersContent = ({
  orders,
  pageTitle,
  orderIdColumn,
  dateColumn,
  totalColumn,
  statusColumn,
  emptyTitle,
  emptyDescription,
  backToShopLabel,
  originalSubtotalLabel,
  youSavedLabel,
  couponUsedLabel,
  finalTotalLabel,
  lineItemsLabel,
  toggleBreakdownLabel
}: Readonly<AdminOrdersContentProps>): React.ReactElement => {
  const [expandedId, setExpandedId] = useState<string | null>(null);

  if (orders.length === 0) {
    return (
      <PageContainer>
        <EmptyState
          title={emptyTitle}
          description={emptyDescription}
          actionLabel={backToShopLabel}
          actionHref={appRoutes.rootPath()}
        />
      </PageContainer>
    );
  }

  const toggle = (id: string): void => {
    setExpandedId((current) => (current === id ? null : id));
  };

  return (
    <PageContainer>
      <PageHeader
        title={pageTitle}
        action={
          <Link
            href={appRoutes.rootPath()}
            className="text-sm font-medium text-blue-600 hover:underline dark:text-blue-400"
          >
            {backToShopLabel}
          </Link>
        }
      />
      <div className="loop-card overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full min-w-[480px] text-left text-sm">
            <thead>
              <tr className="border-b border-gray-200 bg-gray-50 dark:border-gray-700 dark:bg-gray-800">
                <th className="w-10 px-4 py-4" />
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  {orderIdColumn}
                </th>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  {dateColumn}
                </th>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  {statusColumn}
                </th>
                <th className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
                  {totalColumn}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-gray-700">
              {orders.map((order) => {
                const isExpanded = expandedId === order.id;
                const hasDiscount = order.discountAmount > 0;

                return (
                  <FragmentRow
                    key={order.id}
                    order={order}
                    isExpanded={isExpanded}
                    hasDiscount={hasDiscount}
                    onToggle={() => toggle(order.id)}
                    dateLabel={formatDate(order.createdAt, {
                      dateStyle: "medium"
                    })}
                    toggleBreakdownLabel={toggleBreakdownLabel}
                    originalSubtotalLabel={originalSubtotalLabel}
                    youSavedLabel={youSavedLabel}
                    couponUsedLabel={couponUsedLabel}
                    finalTotalLabel={finalTotalLabel}
                    lineItemsLabel={lineItemsLabel}
                  />
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </PageContainer>
  );
};

interface FragmentRowProps {
  order: OrderRow;
  isExpanded: boolean;
  hasDiscount: boolean;
  onToggle: () => void;
  dateLabel: string;
  toggleBreakdownLabel: string;
  originalSubtotalLabel: string;
  youSavedLabel: string;
  couponUsedLabel: string;
  finalTotalLabel: string;
  lineItemsLabel: string;
}

const FragmentRow = ({
  order,
  isExpanded,
  hasDiscount,
  onToggle,
  dateLabel,
  toggleBreakdownLabel,
  originalSubtotalLabel,
  youSavedLabel,
  couponUsedLabel,
  finalTotalLabel,
  lineItemsLabel
}: Readonly<FragmentRowProps>): React.ReactElement => {
  return (
    <>
      <tr
        className="cursor-pointer bg-white hover:bg-gray-50 dark:bg-gray-900 dark:hover:bg-gray-800"
        onClick={onToggle}
        data-testid={`order-row-${order.id}`}
      >
        <td className="px-4 py-4">
          <button
            type="button"
            aria-label={toggleBreakdownLabel}
            aria-expanded={isExpanded}
            className="text-gray-500 dark:text-gray-400"
            onClick={(event) => {
              event.stopPropagation();
              onToggle();
            }}
          >
            {isExpanded ? (
              <ChevronDownIcon className="h-4 w-4" />
            ) : (
              <ChevronRightIcon className="h-4 w-4" />
            )}
          </button>
        </td>
        <td className="px-6 py-4 font-mono text-xs text-gray-900 dark:text-white">
          {order.id}
        </td>
        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
          {dateLabel}
        </td>
        <td className="px-6 py-4 text-gray-600 dark:text-gray-400">
          {order.status}
        </td>
        <td className="px-6 py-4 font-semibold text-gray-900 dark:text-white">
          <Price value={order.totalPrice} />
        </td>
      </tr>
      {isExpanded ? (
        <tr
          className="bg-gray-50 dark:bg-gray-800/50"
          data-testid={`order-breakdown-${order.id}`}
        >
          <td colSpan={5} className="px-6 py-4">
            <div className="mx-auto max-w-md">
              <Text as="p" size="sm" weight="semibold" className="mb-2">
                {lineItemsLabel}
              </Text>
              <ul className="mb-3 space-y-1">
                {order.items.map((item) => (
                  <li
                    key={item.productId}
                    className="flex items-center justify-between text-sm text-gray-600 dark:text-gray-400"
                  >
                    <span>
                      {item.name} × {item.quantity}
                    </span>
                    <Price value={item.unitPrice * item.quantity} />
                  </li>
                ))}
              </ul>
              <div className="flex items-center justify-between text-sm">
                <Text size="sm" variant="muted">
                  {originalSubtotalLabel}
                </Text>
                <Text
                  size="sm"
                  variant="muted"
                  className={classNames(hasDiscount && "line-through")}
                >
                  <Price value={order.originalTotal} />
                </Text>
              </div>
              {hasDiscount ? (
                <div className="mt-1 flex items-center justify-between text-sm text-green-700 dark:text-green-400">
                  <span>{youSavedLabel}</span>
                  <span>
                    −<Price value={order.discountAmount} />
                  </span>
                </div>
              ) : null}
              {hasDiscount && order.couponCode ? (
                <div className="mt-1 flex items-center justify-between text-sm">
                  <Text size="sm" variant="muted">
                    {couponUsedLabel}
                  </Text>
                  <Badge variant="success" label={order.couponCode} />
                </div>
              ) : null}
              <Divider />
              <div className="flex items-center justify-between">
                <Text weight="semibold">{finalTotalLabel}</Text>
                <Text weight="semibold">
                  <Price value={order.totalPrice} />
                </Text>
              </div>
            </div>
          </td>
        </tr>
      ) : null}
    </>
  );
};

export default AdminOrdersContent;
