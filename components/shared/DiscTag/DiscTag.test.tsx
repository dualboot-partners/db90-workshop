import { render, screen } from "@/utils/test-utils";
import DiscTag from "./DiscTag";

describe("DiscTag", () => {
  it("renders product variant label", () => {
    render(<DiscTag label="30% product" variant="product" />);

    expect(screen.getByText("30% product")).toBeInTheDocument();
  });

  it("renders coupon variant label", () => {
    render(<DiscTag label="SAVE20" variant="coupon" />);

    expect(screen.getByText("SAVE20")).toBeInTheDocument();
  });
});
