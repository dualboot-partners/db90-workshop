import { render, screen } from "@/utils/test-utils";
import SavingsPill from "./SavingsPill";

describe("SavingsPill", () => {
  it("renders when total savings are greater than zero", () => {
    render(<SavingsPill totalSavings={25.5} />);

    expect(screen.getByTestId("savings-pill")).toHaveTextContent(
      "orderSavingsPill"
    );
  });

  it("does not render when there are no savings", () => {
    render(<SavingsPill totalSavings={0} />);

    expect(screen.queryByTestId("savings-pill")).not.toBeInTheDocument();
  });
});
