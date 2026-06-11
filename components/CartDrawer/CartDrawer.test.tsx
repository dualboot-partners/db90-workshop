import { CartProvider } from "@/context/CartContext";
import { render, screen, waitFor } from "@/utils/test-utils";
import CartDrawer from "./CartDrawer";

const DISCOUNTED_ITEMS = [
  {
    productId: "product-1",
    name: "Discounted Headphones",
    price: 100,
    discount: 30,
    imageUrl: "/headphones.jpg",
    quantity: 1
  },
  {
    productId: "product-2",
    name: "Plain Keyboard",
    price: 50,
    discount: 0,
    imageUrl: "/keyboard.jpg",
    quantity: 1
  }
];

const PLAIN_ITEMS = [
  {
    productId: "product-2",
    name: "Plain Keyboard",
    price: 50,
    discount: 0,
    imageUrl: "/keyboard.jpg",
    quantity: 1
  }
];

const renderDrawer = (
  cartItems: unknown[] = DISCOUNTED_ITEMS,
  coupon?: string
) => {
  localStorage.setItem("cart", JSON.stringify(cartItems));
  if (coupon) localStorage.setItem("coupon", coupon);
  return render(
    <CartProvider>
      <CartDrawer isOpen onClose={jest.fn()} />
    </CartProvider>
  );
};

describe("CartDrawer", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("never renders a coupon input", async () => {
    renderDrawer();

    await waitFor(() => {
      expect(screen.getByText("Discounted Headphones")).toBeInTheDocument();
    });

    expect(
      screen.queryByPlaceholderText("couponPlaceholder")
    ).not.toBeInTheDocument();
    expect(
      screen.queryByRole("button", { name: "applyCoupon" })
    ).not.toBeInTheDocument();
  });

  it("shows a strikethrough subtotal and savings line when there are discounts", async () => {
    renderDrawer();

    await waitFor(() => {
      expect(screen.getByText("youSave")).toBeInTheDocument();
    });

    const original = screen.getByText("$150.00");
    expect(original).toHaveClass("line-through");
  });

  it("shows only a subtotal (no savings line) when there are no discounts", async () => {
    renderDrawer(PLAIN_ITEMS);

    await waitFor(() => {
      expect(screen.getByText("subtotal")).toBeInTheDocument();
    });

    expect(screen.queryByText("youSave")).not.toBeInTheDocument();
  });

  it("shows the coupon hint when no coupon is applied and an item has no product discount", async () => {
    renderDrawer(PLAIN_ITEMS);

    await waitFor(() => {
      expect(screen.getByText("haveCouponHint")).toBeInTheDocument();
    });
  });

  it("hides the coupon hint when a coupon is already applied", async () => {
    renderDrawer(DISCOUNTED_ITEMS, "SAVE20");

    await waitFor(() => {
      expect(screen.getByText("youSave")).toBeInTheDocument();
    });

    expect(screen.queryByText("haveCouponHint")).not.toBeInTheDocument();
  });
});
