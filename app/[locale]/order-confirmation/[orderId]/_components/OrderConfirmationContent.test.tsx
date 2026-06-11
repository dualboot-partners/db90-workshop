import { render, screen } from "@/utils/test-utils";
import OrderConfirmationContent from "./OrderConfirmationContent";

const baseProps = {
  orderId: "order-1",
  createdAt: new Date("2026-01-01T12:00:00Z"),
  successTitle: "Order confirmed",
  successMessage: "Thank you",
  orderIdLabel: "Order ID",
  totalLabel: "Total",
  originalTotalLabel: "Original total",
  youSavedLabel: "You saved",
  couponUsedLabel: "Coupon used",
  dateLabel: "Date",
  continueShoppingLabel: "Continue Shopping"
};

describe("OrderConfirmationContent", () => {
  it("shows discount rows and the coupon when a discount was applied", () => {
    render(
      <OrderConfirmationContent
        {...baseProps}
        totalPrice={70}
        originalTotal={100}
        discountAmount={30}
        couponCode="SAVE20"
      />
    );

    expect(screen.getByText("Original total")).toBeInTheDocument();
    expect(screen.getByText("You saved")).toBeInTheDocument();
    expect(screen.getByText("Coupon used")).toBeInTheDocument();
    expect(screen.getByText("SAVE20")).toBeInTheDocument();
  });

  it("does not show discount rows when there was no discount", () => {
    render(
      <OrderConfirmationContent
        {...baseProps}
        totalPrice={100}
        originalTotal={100}
        discountAmount={0}
        couponCode={null}
      />
    );

    expect(screen.queryByText("Original total")).not.toBeInTheDocument();
    expect(screen.queryByText("You saved")).not.toBeInTheDocument();
    expect(screen.queryByText("Coupon used")).not.toBeInTheDocument();
    expect(screen.getByText("Total")).toBeInTheDocument();
  });

  it("hides the coupon row when a discount exists but no coupon was used", () => {
    render(
      <OrderConfirmationContent
        {...baseProps}
        totalPrice={70}
        originalTotal={100}
        discountAmount={30}
        couponCode={null}
      />
    );

    expect(screen.getByText("You saved")).toBeInTheDocument();
    expect(screen.queryByText("Coupon used")).not.toBeInTheDocument();
  });
});
