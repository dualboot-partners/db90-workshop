import { CartProvider } from "@/context/CartContext";
import { render, screen, waitFor } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import CheckoutContent from "./CheckoutContent";

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

jest.mock("@/server-actions/orderActions", () => ({
  placeOrder: jest.fn()
}));

import { placeOrder } from "@/server-actions/orderActions";

const MOCK_CART_ITEMS = [
  {
    productId: "product-1",
    name: "Test Sneakers",
    originalUnitPrice: 99.99,
    productDiscountPercentage: null,
    imageUrl: "/images/sneakers.jpg",
    quantity: 1
  }
];

/** Renders CheckoutContent with CartProvider pre-loaded with items via localStorage. */
const renderCheckout = (cartItems = MOCK_CART_ITEMS) => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
  return render(
    <CartProvider>
      <CheckoutContent />
    </CartProvider>
  );
};

describe("CheckoutContent", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  describe("Empty cart", () => {
    it("shows empty state when cart has no items", () => {
      render(
        <CartProvider>
          <CheckoutContent />
        </CartProvider>
      );

      expect(screen.getByText("cartEmptyTitle")).toBeInTheDocument();
      expect(screen.getByText("cartEmptyDescription")).toBeInTheDocument();
    });

    it("does not show the place order button when cart is empty", () => {
      render(
        <CartProvider>
          <CheckoutContent />
        </CartProvider>
      );

      expect(
        screen.queryByRole("button", { name: "placeOrderWithTotal" })
      ).not.toBeInTheDocument();
    });
  });

  describe("Cart with items", () => {
    it("renders cart items and the place order button", async () => {
      renderCheckout();

      await waitFor(() => {
        expect(screen.getByText("Test Sneakers")).toBeInTheDocument();
      });

      expect(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      ).toBeInTheDocument();
    });

    it("renders the checkout page title", async () => {
      renderCheckout();

      await waitFor(() => {
        expect(screen.getByText("checkoutPageTitle")).toBeInTheDocument();
      });
    });
  });

  describe("Successful order placement", () => {
    it("clears cart and redirects to order confirmation on success", async () => {
      const user = userEvent.setup();
      const mockPush = jest.fn();
      jest
        .requireMock("next/navigation")
        .useRouter.mockReturnValue({ push: mockPush });

      (placeOrder as jest.Mock).mockResolvedValue({
        data: { success: true, data: { orderId: "order-123" } }
      });

      renderCheckout();

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placeOrderWithTotal" })
        ).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      );

      await waitFor(() => {
        expect(mockPush).toHaveBeenCalledWith(
          expect.stringContaining("order-123")
        );
      });

      expect(toast.error).not.toHaveBeenCalled();
    });
  });

  describe("Failed order placement", () => {
    it("calls toast.error with the payload error message on failure", async () => {
      const user = userEvent.setup();

      (placeOrder as jest.Mock).mockResolvedValue({
        data: { success: false, error: "Payment declined" }
      });

      renderCheckout();

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placeOrderWithTotal" })
        ).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      );

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith("Payment declined");
      });
    });

    it("calls toast.error with placeOrderError key when no specific error is returned", async () => {
      const user = userEvent.setup();

      (placeOrder as jest.Mock).mockResolvedValue({
        data: undefined,
        serverError: undefined
      });

      renderCheckout();

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placeOrderWithTotal" })
        ).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      );

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith("placeOrderError");
      });
    });

    it("calls toast.error with serverError message when serverError is present", async () => {
      const user = userEvent.setup();

      (placeOrder as jest.Mock).mockResolvedValue({
        data: undefined,
        serverError: "Internal server error"
      });

      renderCheckout();

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placeOrderWithTotal" })
        ).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      );

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledWith("Internal server error");
      });
    });

    it("does not call toast.success on failure", async () => {
      const user = userEvent.setup();

      (placeOrder as jest.Mock).mockResolvedValue({
        data: { success: false, error: "Something went wrong" }
      });

      renderCheckout();

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placeOrderWithTotal" })
        ).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      );

      await waitFor(() => {
        expect(toast.error).toHaveBeenCalledTimes(1);
      });

      expect(toast.success).not.toHaveBeenCalled();
    });
  });

  describe("Submitting state", () => {
    it("disables the place order button while submitting", async () => {
      const user = userEvent.setup();

      // Never resolves so we can catch the loading state
      (placeOrder as jest.Mock).mockReturnValue(new Promise(() => {}));

      renderCheckout();

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placeOrderWithTotal" })
        ).toBeInTheDocument();
      });

      await user.click(
        screen.getByRole("button", { name: "placeOrderWithTotal" })
      );

      await waitFor(() => {
        expect(
          screen.getByRole("button", { name: "placingOrder" })
        ).toBeDisabled();
      });
    });
  });
});
