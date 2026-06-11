import { render, screen } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import CouponSection from "./CouponSection";

const labels = {
  couponCodeLabel: "Coupon code",
  applyCouponLabel: "Apply",
  removeCouponLabel: "Remove",
  applyingCouponLabel: "Applying coupon..."
};

describe("CouponSection", () => {
  it("shows loading state on apply button", () => {
    render(
      <CouponSection
        appliedCouponCode={null}
        isLoading
        labels={labels}
        onApply={jest.fn()}
        onRemove={jest.fn()}
      />
    );

    expect(screen.getByText("Applying coupon...")).toBeInTheDocument();
  });

  it("shows error message when provided", () => {
    render(
      <CouponSection
        appliedCouponCode={null}
        error="Invalid coupon code"
        labels={labels}
        onApply={jest.fn()}
        onRemove={jest.fn()}
      />
    );

    expect(screen.getByText("Invalid coupon code")).toBeInTheDocument();
  });

  it("shows applied coupon with remove button", async () => {
    const onRemove = jest.fn();
    const user = userEvent.setup();

    render(
      <CouponSection
        appliedCouponCode="SAVE20"
        labels={labels}
        onApply={jest.fn()}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText("SAVE20")).toBeInTheDocument();
    await user.click(screen.getByRole("button", { name: "Remove" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });

  it("calls onApply with trimmed code", async () => {
    const onApply = jest.fn();
    const user = userEvent.setup();

    render(
      <CouponSection
        appliedCouponCode={null}
        labels={labels}
        onApply={onApply}
        onRemove={jest.fn()}
      />
    );

    await user.type(screen.getByTestId("coupon-input"), "  save20  ");
    await user.click(screen.getByRole("button", { name: "Apply" }));

    expect(onApply).toHaveBeenCalledWith("save20");
  });
});
