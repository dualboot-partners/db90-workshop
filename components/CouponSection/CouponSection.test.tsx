import { CartProvider } from "@/context/CartContext";
import { validateCouponAction } from "@/server-actions/couponActions";
import { render, screen, waitFor } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import CouponSection from "./CouponSection";

jest.mock("@/server-actions/couponActions", () => ({
  validateCouponAction: jest.fn()
}));

const renderCouponSection = () =>
  render(
    <CartProvider>
      <CouponSection />
    </CartProvider>
  );

describe("CouponSection", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("renders empty state with label and placeholder", () => {
    renderCouponSection();

    expect(screen.getByText("couponCodeLabel")).toBeInTheDocument();
    expect(
      screen.getByPlaceholderText("couponCodePlaceholder")
    ).toBeInTheDocument();
    expect(screen.queryByTestId("coupon-feedback")).not.toBeInTheDocument();
  });

  it("applies a valid coupon and shows success feedback", async () => {
    const user = userEvent.setup();
    (validateCouponAction as jest.Mock).mockResolvedValue({
      data: { success: true, data: { code: "SAVE20", percentage: 20 } }
    });

    renderCouponSection();

    await user.type(
      screen.getByPlaceholderText("couponCodePlaceholder"),
      "save20"
    );
    await user.click(screen.getByRole("button", { name: "couponApply" }));

    await waitFor(() => {
      expect(screen.getByTestId("coupon-feedback")).toHaveTextContent(
        "couponApplied"
      );
    });
    expect(
      screen.getByRole("button", { name: "couponRemove" })
    ).toBeInTheDocument();
  });

  it("shows an invalid coupon error message", async () => {
    const user = userEvent.setup();
    (validateCouponAction as jest.Mock).mockResolvedValue({
      data: { success: true, data: { errorCode: "INVALID_CODE" } }
    });

    renderCouponSection();

    await user.type(
      screen.getByPlaceholderText("couponCodePlaceholder"),
      "NOPE"
    );
    await user.click(screen.getByRole("button", { name: "couponApply" }));

    await waitFor(() => {
      expect(screen.getByTestId("coupon-feedback")).toHaveTextContent(
        "couponErrorInvalid"
      );
    });
  });
});
