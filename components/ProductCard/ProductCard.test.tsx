import { CartProvider } from "@/context/CartContext";
import { render, screen, waitFor } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import { toast } from "sonner";
import ProductCard, { type ProductCardProduct } from "./ProductCard";

jest.mock("sonner", () => ({
  toast: {
    success: jest.fn(),
    error: jest.fn()
  }
}));

const mockProduct: ProductCardProduct = {
  id: "product-1",
  name: "Test Sneakers",
  description: "A great pair of sneakers for testing.",
  price: 99.99,
  discount: 0,
  imageUrl: "/images/sneakers.jpg",
  category: "Footwear"
};

const discountedProduct: ProductCardProduct = {
  id: "product-2",
  name: "Discounted Headphones",
  description: "On sale right now.",
  price: 100,
  discount: 30,
  imageUrl: "/images/headphones.jpg",
  category: "Electronics"
};

const renderProductCard = (product: ProductCardProduct = mockProduct) =>
  render(
    <CartProvider>
      <ProductCard product={product} />
    </CartProvider>
  );

describe("ProductCard", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  it("renders product name, description and category", () => {
    renderProductCard();

    expect(screen.getByText(mockProduct.name)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.description)).toBeInTheDocument();
    expect(screen.getByText(mockProduct.category)).toBeInTheDocument();
  });

  it("renders product image with correct alt text", () => {
    renderProductCard();

    const image = screen.getByAltText(mockProduct.name);
    expect(image).toBeInTheDocument();
  });

  it("renders the add to cart button", () => {
    renderProductCard();

    expect(
      screen.getByRole("button", { name: "addToCart" })
    ).toBeInTheDocument();
  });

  it("calls toast.success with the addToCartSuccess key when add to cart is clicked", async () => {
    const user = userEvent.setup();
    renderProductCard();

    await user.click(screen.getByRole("button", { name: "addToCart" }));

    expect(toast.success).toHaveBeenCalledTimes(1);
    expect(toast.success).toHaveBeenCalledWith("addToCartSuccess");
  });

  it("calls toast.success each time the button is clicked", async () => {
    const user = userEvent.setup();
    renderProductCard();

    const button = screen.getByRole("button", { name: "addToCart" });
    await user.click(button);
    await user.click(button);

    expect(toast.success).toHaveBeenCalledTimes(2);
  });

  it("does not call toast.error on a successful add to cart", async () => {
    const user = userEvent.setup();
    renderProductCard();

    await user.click(screen.getByRole("button", { name: "addToCart" }));

    expect(toast.error).not.toHaveBeenCalled();
  });

  describe("discount display", () => {
    it("shows the discount badge and strikethrough price when discount > 0", () => {
      renderProductCard(discountedProduct);

      expect(screen.getByTestId("discount-badge")).toBeInTheDocument();

      const originalPrice = screen.getByText("$100.00");
      expect(originalPrice).toHaveClass("line-through");
      expect(screen.getByText("$70.00")).toBeInTheDocument();
    });

    it("does not show a badge or strikethrough when discount = 0", () => {
      renderProductCard();

      expect(screen.queryByTestId("discount-badge")).not.toBeInTheDocument();
      expect(screen.getByText("$99.99")).not.toHaveClass("line-through");
    });

    it("includes the discount when adding the product to the cart", async () => {
      const user = userEvent.setup();
      renderProductCard(discountedProduct);

      await user.click(screen.getByRole("button", { name: "addToCart" }));

      await waitFor(() => {
        const stored = JSON.parse(localStorage.getItem("cart") ?? "[]");
        expect(stored).toEqual([
          expect.objectContaining({
            productId: "product-2",
            discount: 30
          })
        ]);
      });
    });
  });
});
