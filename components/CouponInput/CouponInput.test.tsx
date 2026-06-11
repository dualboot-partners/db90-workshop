import { render, screen } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import CouponInput from "./CouponInput";

describe("CouponInput", () => {
  it("disables the Apply button when the input is empty", () => {
    render(
      <CouponInput couponCode={null} onApply={jest.fn()} onRemove={jest.fn()} />
    );

    expect(screen.getByRole("button", { name: "applyCoupon" })).toBeDisabled();
  });

  it("enables Apply once the user types and applies a valid coupon (normalized)", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(
      <CouponInput couponCode={null} onApply={onApply} onRemove={jest.fn()} />
    );

    await user.type(
      screen.getByPlaceholderText("couponPlaceholder"),
      " save20 "
    );
    const applyButton = screen.getByRole("button", { name: "applyCoupon" });
    expect(applyButton).toBeEnabled();

    await user.click(applyButton);

    expect(onApply).toHaveBeenCalledTimes(1);
    expect(onApply).toHaveBeenCalledWith("SAVE20");
  });

  it("shows an error for an invalid coupon and does not call onApply", async () => {
    const user = userEvent.setup();
    const onApply = jest.fn();
    render(
      <CouponInput couponCode={null} onApply={onApply} onRemove={jest.fn()} />
    );

    await user.type(screen.getByPlaceholderText("couponPlaceholder"), "NOPE");
    await user.click(screen.getByRole("button", { name: "applyCoupon" }));

    expect(screen.getByText("couponInvalid")).toBeInTheDocument();
    expect(onApply).not.toHaveBeenCalled();
  });

  it("clears the error when the user types again", async () => {
    const user = userEvent.setup();
    render(
      <CouponInput couponCode={null} onApply={jest.fn()} onRemove={jest.fn()} />
    );

    const input = screen.getByPlaceholderText("couponPlaceholder");
    await user.type(input, "NOPE");
    await user.click(screen.getByRole("button", { name: "applyCoupon" }));
    expect(screen.getByText("couponInvalid")).toBeInTheDocument();

    await user.type(input, "X");
    expect(screen.queryByText("couponInvalid")).not.toBeInTheDocument();
  });

  it("renders the applied state and triggers onRemove", async () => {
    const user = userEvent.setup();
    const onRemove = jest.fn();
    render(
      <CouponInput
        couponCode="SAVE20"
        onApply={jest.fn()}
        onRemove={onRemove}
      />
    );

    expect(screen.getByText("SAVE20")).toBeInTheDocument();
    expect(screen.getByText("couponApplied")).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "removeCoupon" }));
    expect(onRemove).toHaveBeenCalledTimes(1);
  });
});
