import { render, screen } from "@/utils/test-utils";
import DiscTag from "./DiscTag";

describe("DiscTag", () => {
  it("renders the product discount label when the product wins", () => {
    render(
      <DiscTag
        source="product"
        productDiscountPercentage={30}
        couponCode="SAVE20"
      />
    );

    expect(screen.getByTestId("disc-tag")).toHaveTextContent("discTagProduct");
  });

  it("renders the coupon code when the coupon wins", () => {
    render(
      <DiscTag
        source="coupon"
        productDiscountPercentage={20}
        couponCode="SAVE20"
      />
    );

    expect(screen.getByTestId("disc-tag")).toHaveTextContent("SAVE20");
  });

  it("renders nothing when there is no discount", () => {
    const { container } = render(
      <DiscTag source="none" productDiscountPercentage={0} />
    );

    expect(container).toBeEmptyDOMElement();
  });
});
