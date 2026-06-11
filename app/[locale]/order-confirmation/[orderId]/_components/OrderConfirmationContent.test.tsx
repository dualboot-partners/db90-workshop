import type { OrderSummary } from "@/types/orderSummary";
import { render, screen } from "@/utils/test-utils";
import OrderConfirmationContent from "./OrderConfirmationContent";

const summaryWithDiscounts: OrderSummary = {
  subtotal: 200,
  productDiscountSavings: 30,
  appliedCoupon: { code: "SAVE20", percentage: 20 },
  couponSavings: 20,
  total: 150
};

const summaryWithoutDiscounts: OrderSummary = {
  subtotal: 100,
  productDiscountSavings: 0,
  appliedCoupon: null,
  couponSavings: 0,
  total: 100
};

const baseProps = {
  orderId: "ord-123",
  createdAt: new Date("2025-06-11T12:00:00"),
  orderIdLabel: "orderIdLabel",
  dateLabel: "dateLabel",
  continueShoppingLabel: "continueShopping"
};

describe("OrderConfirmationContent", () => {
  it("shows the full breakdown and savings pill after checkout", () => {
    render(
      <OrderConfirmationContent
        {...baseProps}
        summary={summaryWithDiscounts}
        variant="confirmation"
        successTitle="orderConfirmationTitle"
        successMessage="orderConfirmationMessage"
      />
    );

    expect(screen.getByText("orderConfirmationTitle")).toBeInTheDocument();
    expect(screen.getByTestId("order-summary-breakdown")).toBeInTheDocument();
    expect(screen.getByTestId("savings-pill")).toBeInTheDocument();
    expect(screen.getByText("continueShopping")).toBeInTheDocument();
  });

  it("shows a minimal breakdown without the savings pill when there are no discounts", () => {
    render(
      <OrderConfirmationContent
        {...baseProps}
        summary={summaryWithoutDiscounts}
        variant="confirmation"
        successTitle="orderConfirmationTitle"
        successMessage="orderConfirmationMessage"
      />
    );

    expect(screen.getByTestId("order-summary-breakdown")).toBeInTheDocument();
    expect(screen.queryByTestId("savings-pill")).not.toBeInTheDocument();
    expect(screen.queryByText("productDiscounts")).not.toBeInTheDocument();
  });

  it("renders read-only order detail view without the success message", () => {
    render(
      <OrderConfirmationContent
        {...baseProps}
        summary={summaryWithDiscounts}
        variant="detail"
        orderDetailTitle="orderDetailTitle"
      />
    );

    expect(screen.getByText("orderDetailTitle")).toBeInTheDocument();
    expect(
      screen.queryByText("orderConfirmationMessage")
    ).not.toBeInTheDocument();
    expect(screen.getByTestId("savings-pill")).toBeInTheDocument();
  });
});
