import { render, screen } from "@/utils/test-utils";
import DiscountBadge from "./DiscountBadge";

describe("DiscountBadge", () => {
  it("renders default label with percent", () => {
    render(<DiscountBadge percent={30} />);

    expect(screen.getByText("30% off")).toBeInTheDocument();
  });

  it("renders custom label when provided", () => {
    render(<DiscountBadge percent={30} label="Save 30%" />);

    expect(screen.getByText("Save 30%")).toBeInTheDocument();
  });
});
