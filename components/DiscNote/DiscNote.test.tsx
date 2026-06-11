import { render, screen } from "@/utils/test-utils";
import DiscNote from "./DiscNote";

describe("DiscNote", () => {
  it("renders the higher product discount message", () => {
    render(<DiscNote productDiscountPercentage={30} />);

    expect(screen.getByTestId("disc-note")).toHaveTextContent(
      "discNoteHigherProductDiscount"
    );
  });
});
