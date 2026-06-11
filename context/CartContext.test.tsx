import { CartProvider, useCart } from "@/context/CartContext";
import { validateCouponAction } from "@/server-actions/couponActions";
import type { CartItem } from "@/types/cart";
import { act, renderHook, waitFor } from "@testing-library/react";
import type { ReactNode } from "react";

jest.mock("@/server-actions/couponActions", () => ({
  validateCouponAction: jest.fn()
}));

const keyboard: Omit<CartItem, "quantity"> = {
  productId: "k1",
  name: "Mechanical Keyboard",
  imageUrl: "/keyboard.png",
  originalUnitPrice: 129,
  productDiscountPercentage: 20
};

const headphones: Omit<CartItem, "quantity"> = {
  productId: "h1",
  name: "Wireless Headphones",
  imageUrl: "/headphones.png",
  originalUnitPrice: 149.99,
  productDiscountPercentage: 30
};

const wrapper = ({ children }: { children: ReactNode }) => (
  <CartProvider>{children}</CartProvider>
);

describe("CartContext coupon lifecycle", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    localStorage.clear();
  });

  async function mountWithCoupon(): Promise<ReturnType<typeof renderHook>> {
    const hook = renderHook(() => useCart(), { wrapper });

    await waitFor(() => {
      expect(hook.result.current.items).toEqual([]);
    });

    act(() => {
      hook.result.current.addItem(keyboard, 1);
    });

    (validateCouponAction as jest.Mock).mockResolvedValue({
      data: { success: true, data: { code: "SAVE20", percentage: 20 } }
    });

    await act(async () => {
      await hook.result.current.applyCoupon("SAVE20");
    });

    expect(hook.result.current.appliedCoupon).toEqual({
      code: "SAVE20",
      percentage: 20
    });

    return hook;
  }

  it("recalculates the order summary when quantity increases", async () => {
    const { result } = await mountWithCoupon();
    const totalBefore = result.current.getOrderSummary().total;

    act(() => {
      result.current.updateQuantity(keyboard.productId, 3);
    });

    expect(result.current.appliedCoupon?.code).toBe("SAVE20");
    expect(result.current.couponFeedbackKey).toBe("couponApplied");
    expect(result.current.getOrderSummary().total).toBeGreaterThan(totalBefore);
  });

  it("recalculates the order summary when quantity decreases to 1", async () => {
    const { result } = await mountWithCoupon();

    act(() => {
      result.current.updateQuantity(keyboard.productId, 3);
    });
    const totalAtThree = result.current.getOrderSummary().total;

    act(() => {
      result.current.updateQuantity(keyboard.productId, 1);
    });

    expect(result.current.appliedCoupon?.code).toBe("SAVE20");
    expect(result.current.getOrderSummary().total).toBeLessThan(totalAtThree);
  });

  it("keeps the coupon when one item is removed from a multi-item cart", async () => {
    const { result } = await mountWithCoupon();

    act(() => {
      result.current.addItem(headphones, 1);
    });

    act(() => {
      result.current.removeItem(headphones.productId);
    });

    expect(result.current.appliedCoupon?.code).toBe("SAVE20");
    expect(result.current.items).toHaveLength(1);
    expect(result.current.couponFeedbackKey).toBe("couponApplied");
  });

  it("silently clears the coupon when the last item is removed", async () => {
    const { result } = await mountWithCoupon();

    act(() => {
      result.current.removeItem(keyboard.productId);
    });

    await waitFor(() => {
      expect(result.current.appliedCoupon).toBeNull();
    });

    expect(result.current.couponFeedbackKey).toBeNull();
    expect(result.current.items).toHaveLength(0);
    expect(localStorage.getItem("coupon")).toBeNull();
  });

  it("silently clears the coupon when quantity drops below 1", async () => {
    const { result } = await mountWithCoupon();

    act(() => {
      result.current.updateQuantity(keyboard.productId, 0);
    });

    await waitFor(() => {
      expect(result.current.appliedCoupon).toBeNull();
    });

    expect(result.current.items).toHaveLength(0);
  });

  it("clears coupon state when removeCoupon is called manually", async () => {
    const { result } = await mountWithCoupon();

    act(() => {
      result.current.removeCoupon();
    });

    expect(result.current.appliedCoupon).toBeNull();
    expect(result.current.couponFeedbackKey).toBeNull();
    expect(localStorage.getItem("coupon")).toBeNull();
  });

  it("supports apply, remove, and apply a different coupon", async () => {
    const { result } = await mountWithCoupon();

    act(() => {
      result.current.removeCoupon();
    });

    (validateCouponAction as jest.Mock).mockResolvedValue({
      data: { success: true, data: { code: "SAVE10", percentage: 10 } }
    });

    await act(async () => {
      await result.current.applyCoupon("SAVE10");
    });

    expect(result.current.appliedCoupon).toEqual({
      code: "SAVE10",
      percentage: 10
    });
    expect(result.current.couponFeedbackKey).toBe("couponApplied");
  });
});
