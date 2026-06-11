import { CartProvider } from "@/context/CartContext";
import { validateCouponAction } from "@/server-actions/couponActions";
import { render, screen, waitFor } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import CouponSection from "./CouponSection";

jest.mock("@/server-actions/couponActions", () => ({
  validateCouponAction: jest.fn()
}));

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

const cartItem = {
  productId: "k1",
  name: "Mechanical Keyboard",
  imageUrl: "/keyboard.png",
  quantity: 1,
  originalUnitPrice: 129,
  productDiscountPercentage: 20
};

function seedCartInStorage(): void {
  localStorage.setItem("cart", JSON.stringify([cartItem]));
}

const renderCouponSection = (withCartItem = false) => {
  if (withCartItem) {
    seedCartInStorage();
  }

  return render(
    <CartProvider>
      <CouponSection />
    </CartProvider>
  );
};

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

    renderCouponSection(true);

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

  it("clears coupon UI and shows a confirmation toast when Remove is clicked", async () => {
    const user = userEvent.setup();
    (validateCouponAction as jest.Mock).mockResolvedValue({
      data: { success: true, data: { code: "SAVE20", percentage: 20 } }
    });

    renderCouponSection(true);

    await user.type(
      screen.getByPlaceholderText("couponCodePlaceholder"),
      "SAVE20"
    );
    await user.click(screen.getByRole("button", { name: "couponApply" }));

    await waitFor(() => {
      expect(screen.getByTestId("coupon-feedback")).toBeInTheDocument();
    });

    await user.click(screen.getByRole("button", { name: "couponRemove" }));

    expect(screen.getByPlaceholderText("couponCodePlaceholder")).toHaveValue(
      ""
    );
    expect(screen.queryByTestId("coupon-feedback")).not.toBeInTheDocument();
    expect(
      screen.getByRole("button", { name: "couponApply" })
    ).toBeInTheDocument();
    expect(toast.success).toHaveBeenCalledWith("couponRemoved", {
      duration: 3000
    });
  });

  it("transitions cleanly when applying, removing, and applying another coupon", async () => {
    const user = userEvent.setup();
    (validateCouponAction as jest.Mock)
      .mockResolvedValueOnce({
        data: { success: true, data: { code: "SAVE20", percentage: 20 } }
      })
      .mockResolvedValueOnce({
        data: { success: true, data: { code: "SAVE10", percentage: 10 } }
      });

    renderCouponSection(true);

    const input = screen.getByPlaceholderText("couponCodePlaceholder");

    await user.type(input, "SAVE20");
    await user.click(screen.getByRole("button", { name: "couponApply" }));

    await waitFor(() => {
      expect(input).toHaveValue("SAVE20");
    });

    await user.click(screen.getByRole("button", { name: "couponRemove" }));

    expect(input).toHaveValue("");
    expect(toast.success).toHaveBeenCalledTimes(1);

    await user.type(input, "SAVE10");
    await user.click(screen.getByRole("button", { name: "couponApply" }));

    await waitFor(() => {
      expect(input).toHaveValue("SAVE10");
      expect(screen.getByTestId("coupon-feedback")).toHaveTextContent(
        "couponApplied"
      );
    });
  });
});
