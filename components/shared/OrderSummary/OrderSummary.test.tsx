import { render, screen } from "@/utils/test-utils";
import type { OrderPricingSummary } from "@/types/pricing";
import OrderSummary from "./OrderSummary";

const basePricing: OrderPricingSummary = {
  items: [],
  originalSubtotal: 100,
  productDiscountTotal: 0,
  couponDiscountTotal: 0,
  total: 100,
  totalSavings: 0,
  couponCode: null,
  hasProductDiscountWins: false
};

const labels = {
  subtotalLabel: "Subtotal",
  productDiscountsLabel: "Product discounts",
  couponDiscountLabel: "Coupon discount",
  couponDiscountWithCodeLabel: "Coupon {{code}} ({{percent}}%)",
  totalLabel: "Total",
  totalSavingsLabel: "You save ${{amount}} total"
};

describe("OrderSummary", () => {
  it("hides discount rows when amounts are zero", () => {
    render(<OrderSummary pricing={basePricing} labels={labels} />);

    expect(screen.getByText("Subtotal")).toBeInTheDocument();
    expect(screen.queryByText("Product discounts")).not.toBeInTheDocument();
    expect(screen.queryByText("Coupon discount")).not.toBeInTheDocument();
  });

  it("shows discount rows when amounts are greater than zero", () => {
    render(
      <OrderSummary
        pricing={{
          ...basePricing,
          productDiscountTotal: 10,
          couponDiscountTotal: 5,
          totalSavings: 15,
          total: 85,
          couponCode: "SAVE20",
          items: [
            {
              productId: "1",
              name: "Test",
              imageUrl: "/img.svg",
              quantity: 1,
              originalPrice: 100,
              productDiscountPercent: null,
              couponDiscountPercent: 20,
              effectivePercent: 20,
              discountSource: "coupon",
              effectiveUnitPrice: 80,
              lineOriginalTotal: 100,
              lineEffectiveTotal: 80,
              lineSavings: 20,
              productSavings: 0,
              couponSavings: 20
            }
          ]
        }}
        labels={labels}
      />
    );

    expect(screen.getByText("Product discounts")).toBeInTheDocument();
    expect(screen.getByText("Coupon SAVE20 (20%)")).toBeInTheDocument();
    expect(screen.getByText(/You save \$15\.00 total/)).toBeInTheDocument();
  });
});
