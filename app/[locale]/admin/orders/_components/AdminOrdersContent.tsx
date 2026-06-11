import {
  DataTable,
  EmptyState,
  Link,
  PageContainer,
  PageHeader,
  Price
} from "@/components/shared";
import type { DataTableColumn } from "@/components/shared/DataTable/DataTable";
import appRoutes from "@/routes/appRoutes";
import { formatDate } from "@/utils/formatDate";

type OrderRow = {
  id: string;
  totalPrice: number;
  status: string;
  createdAt: Date;
  detailHref: string;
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
  backToShopLabel
}: Readonly<AdminOrdersContentProps>): React.ReactElement => {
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

  const columns: DataTableColumn<OrderRow>[] = [
    {
      key: "id",
      header: orderIdColumn,
      render: (row) => row.id,
      cellClassName: "font-mono text-xs text-gray-900 dark:text-white"
    },
    {
      key: "createdAt",
      header: dateColumn,
      render: (row) => formatDate(row.createdAt, { dateStyle: "medium" }),
      cellClassName: "text-gray-600 dark:text-gray-400"
    },
    {
      key: "status",
      header: statusColumn,
      render: (row) => row.status,
      cellClassName: "text-gray-600 dark:text-gray-400"
    },
    {
      key: "totalPrice",
      header: totalColumn,
      render: (row) => <Price value={row.totalPrice} />,
      cellClassName: "font-semibold text-gray-900 dark:text-white"
    }
  ];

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
      <DataTable
        columns={columns}
        data={orders}
        getRowId={(row) => row.id}
        getRowHref={(row) => row.detailHref}
      />
    </PageContainer>
  );
};

export default AdminOrdersContent;
