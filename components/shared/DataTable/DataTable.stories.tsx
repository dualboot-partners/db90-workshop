import { formatDate } from "@/utils/formatDate";
import type { Meta, StoryObj } from "@storybook/nextjs";
import Price from "../Price/Price";
import DataTable, { type DataTableColumn } from "./DataTable";

type SampleOrder = {
  id: string;
  totalPrice: number;
  status: string;
  createdAt: Date;
};

const sampleData: SampleOrder[] = [
  {
    id: "ord-1",
    totalPrice: 49.99,
    status: "completed",
    createdAt: new Date("2025-01-15T10:30:00")
  },
  {
    id: "ord-2",
    totalPrice: 129.5,
    status: "pending",
    createdAt: new Date("2025-01-16T14:00:00")
  }
];

const columns: ReadonlyArray<DataTableColumn<SampleOrder>> = [
  {
    key: "id",
    header: "Order ID",
    render: (row) => row.id,
    cellClassName: "font-mono text-xs"
  },
  {
    key: "createdAt",
    header: "Date",
    render: (row) => formatDate(row.createdAt, { dateStyle: "medium" }),
    cellClassName: "text-gray-600 dark:text-gray-400"
  },
  {
    key: "status",
    header: "Status",
    render: (row) => row.status,
    cellClassName: "text-gray-600 dark:text-gray-400"
  },
  {
    key: "totalPrice",
    header: "Total",
    render: (row) => <Price value={row.totalPrice} />,
    cellClassName: "font-semibold"
  }
] as const;

const meta: Meta<typeof DataTable> = {
  title: "DataTable",
  component: DataTable,
  tags: ["autodocs"]
};

export default meta;

type Story = StoryObj<typeof DataTable>;

export const WithData: Story = {
  args: {
    columns: columns as ReadonlyArray<DataTableColumn<unknown>>,
    data: sampleData as ReadonlyArray<unknown>,
    getRowId: (row: unknown) => (row as SampleOrder).id
  }
};

export const Empty: Story = {
  args: {
    columns: columns as ReadonlyArray<DataTableColumn<unknown>>,
    data: [] as ReadonlyArray<unknown>,
    getRowId: (row: unknown) => (row as SampleOrder).id,
    emptyState: <p className="p-6 text-center text-gray-500">No orders yet.</p>
  }
};
