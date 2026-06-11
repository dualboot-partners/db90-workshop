import { CartProvider } from "@/context/CartContext";
import type { CartItem } from "@/types/cart";
import { render, screen } from "@/utils/test-utils";
import HighestAppliesNote from "./HighestAppliesNote";

const headphones: CartItem = {
  productId: "h1",
  name: "Wireless Headphones",
  imageUrl: "/img.png",
  quantity: 1,
  originalUnitPrice: 149.99,
  productDiscountPercentage: 30
};

const renderWithCart = (items: CartItem[]) => {
  localStorage.setItem("cart", JSON.stringify(items));
  localStorage.setItem(
    "coupon",
    JSON.stringify({ code: "SAVE20", percentage: 20 })
  );

  return render(
    <CartProvider>
      <HighestAppliesNote />
    </CartProvider>
  );
};

describe("HighestAppliesNote", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("renders when a product discount beats the coupon", async () => {
    renderWithCart([headphones]);

    expect(await screen.findByTestId("highest-applies-note")).toHaveTextContent(
      "highestAppliesNote"
    );
  });

  it("does not render when the coupon wins on every line", () => {
    const keyboard: CartItem = {
      productId: "k1",
      name: "Mechanical Keyboard",
      imageUrl: "/img.png",
      quantity: 1,
      originalUnitPrice: 129,
      productDiscountPercentage: 10
    };

    renderWithCart([keyboard]);

    expect(
      screen.queryByTestId("highest-applies-note")
    ).not.toBeInTheDocument();
  });
});
