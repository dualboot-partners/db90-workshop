import { CartProvider } from "@/context/CartContext";
import { render, screen } from "@/utils/test-utils";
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
  originalPrice: 99.99,
  discountPercent: null,
  imageUrl: "/images/sneakers.jpg",
  category: "Footwear"
};

const discountedProduct: ProductCardProduct = {
  ...mockProduct,
  id: "product-2",
  originalPrice: 149.99,
  discountPercent: 30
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

  it("shows discount badge when discountPercent is greater than zero", () => {
    renderProductCard(discountedProduct);

    expect(screen.getByTestId("discount-badge")).toBeInTheDocument();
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
});
