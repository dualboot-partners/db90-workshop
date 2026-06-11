import { render, screen } from "@/utils/test-utils";
import DiscountBadge from "./DiscountBadge";

describe("DiscountBadge", () => {
  it("renders green lowercase label for discounts below 30%", () => {
    render(<DiscountBadge discountPercentage={20} />);

    const badge = screen.getByTestId("discount-badge");
    expect(badge).toHaveTextContent("20% off");
    expect(badge).toHaveClass("bg-green-100");
    expect(badge).toHaveClass("normal-case");
  });

  it("renders green label at 29% (threshold boundary)", () => {
    render(<DiscountBadge discountPercentage={29} />);

    const badge = screen.getByTestId("discount-badge");
    expect(badge).toHaveTextContent("29% off");
    expect(badge).toHaveClass("bg-green-100");
  });

  it("renders red uppercase label for 30% discount (threshold boundary)", () => {
    render(<DiscountBadge discountPercentage={30} />);

    const badge = screen.getByTestId("discount-badge");
    expect(badge).toHaveTextContent("30% OFF");
    expect(badge).toHaveClass("bg-red-100");
    expect(badge).toHaveClass("uppercase");
  });

  it("renders red uppercase label for discounts at or above 30%", () => {
    render(<DiscountBadge discountPercentage={50} />);

    const badge = screen.getByTestId("discount-badge");
    expect(badge).toHaveTextContent("50% OFF");
    expect(badge).toHaveClass("bg-red-100");
  });
});
