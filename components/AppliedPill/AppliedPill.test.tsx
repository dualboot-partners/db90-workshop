import { CartProvider } from "@/context/CartContext";
import type { CartItem } from "@/types/cart";
import { render, screen } from "@/utils/test-utils";
import AppliedPill from "./AppliedPill";

const headphones: CartItem = {
  productId: "h1",
  name: "Wireless Headphones",
  imageUrl: "/img.png",
  quantity: 1,
  originalUnitPrice: 149.99,
  productDiscountPercentage: 30,
};

const keyboard: CartItem = {
  productId: "k1",
  name: "Mechanical Keyboard",
  imageUrl: "/img.png",
  quantity: 1,
  originalUnitPrice: 129,
  productDiscountPercentage: 20,
};

const renderWithCart = (items: CartItem[]) => {
  localStorage.setItem("cart", JSON.stringify(items));
  localStorage.setItem(
    "coupon",
    JSON.stringify({ code: "SAVE20", percentage: 20 })
  );

  return render(
    <CartProvider>
      <AppliedPill />
    </CartProvider>
  );
};

describe("AppliedPill", () => {
  beforeEach(() => {
    localStorage.clear();
  });

  it("shows the all-items message when every line uses the coupon", async () => {
    renderWithCart([keyboard]);

    expect(await screen.findByTestId("applied-pill")).toHaveTextContent(
      "appliedPillAllItems"
    );
  });

  it("shows the best-deal message when a product discount wins", async () => {
    renderWithCart([headphones, keyboard]);

    expect(await screen.findByTestId("applied-pill")).toHaveTextContent(
      "appliedPillBestDeal"
    );
  });
});
