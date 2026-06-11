import { render, screen } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import AdminOrdersContent from "./AdminOrdersContent";

const labels = {
  pageTitle: "Orders",
  orderIdColumn: "Order ID",
  dateColumn: "Date",
  totalColumn: "Total",
  statusColumn: "Status",
  emptyTitle: "No orders",
  emptyDescription: "None yet",
  backToShopLabel: "Back",
  originalSubtotalLabel: "Original subtotal",
  youSavedLabel: "You saved",
  couponUsedLabel: "Coupon used",
  finalTotalLabel: "Final total",
  lineItemsLabel: "Items",
  toggleBreakdownLabel: "Toggle breakdown"
};

const DISCOUNTED_ORDER = {
  id: "order-1",
  totalPrice: 70,
  originalTotal: 100,
  discountAmount: 30,
  couponCode: "SAVE20",
  status: "completed",
  createdAt: new Date("2026-01-01T12:00:00Z"),
  items: [
    { productId: "p1", name: "Headphones", quantity: 1, unitPrice: 70 }
  ]
};

const PLAIN_ORDER = {
  id: "order-2",
  totalPrice: 50,
  originalTotal: 50,
  discountAmount: 0,
  couponCode: null,
  status: "completed",
  createdAt: new Date("2026-01-02T12:00:00Z"),
  items: [{ productId: "p2", name: "Keyboard", quantity: 1, unitPrice: 50 }]
};

describe("AdminOrdersContent", () => {
  it("renders the paid (discounted) total in the Total column", () => {
    render(<AdminOrdersContent orders={[DISCOUNTED_ORDER]} {...labels} />);

    expect(screen.getByText("$70.00")).toBeInTheDocument();
  });

  it("expands a row to reveal the breakdown with the coupon when it contributed", async () => {
    const user = userEvent.setup();
    render(<AdminOrdersContent orders={[DISCOUNTED_ORDER]} {...labels} />);

    expect(
      screen.queryByTestId("order-breakdown-order-1")
    ).not.toBeInTheDocument();

    await user.click(screen.getByTestId("order-row-order-1"));

    expect(screen.getByTestId("order-breakdown-order-1")).toBeInTheDocument();
    expect(screen.getByText("Original subtotal")).toBeInTheDocument();
    expect(screen.getByText("You saved")).toBeInTheDocument();
    expect(screen.getByText("Coupon used")).toBeInTheDocument();
    expect(screen.getByText("SAVE20")).toBeInTheDocument();
  });

  it("does not show savings or coupon rows for an order without discounts", async () => {
    const user = userEvent.setup();
    render(<AdminOrdersContent orders={[PLAIN_ORDER]} {...labels} />);

    await user.click(screen.getByTestId("order-row-order-2"));

    expect(screen.getByTestId("order-breakdown-order-2")).toBeInTheDocument();
    expect(screen.queryByText("You saved")).not.toBeInTheDocument();
    expect(screen.queryByText("Coupon used")).not.toBeInTheDocument();
  });

  it("shows the empty state when there are no orders", () => {
    render(<AdminOrdersContent orders={[]} {...labels} />);

    expect(screen.getByText("No orders")).toBeInTheDocument();
  });
});
