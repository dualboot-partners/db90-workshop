import { render, screen } from "@/utils/test-utils";
import Loading from "./Loading";

describe("Loading", () => {
  it("should render successfully", () => {
    const { baseElement } = render(<Loading />);
    expect(baseElement).toBeTruthy();
  });

  it("should render three animated balls", () => {
    render(<Loading />);
    const container = screen.getByTestId("loading-component");
    const balls = container.querySelectorAll("div");
    // querySelectorAll on the container returns only child divs (3 balls)
    expect(balls.length).toBe(3);
  });

  it("should apply custom color class", () => {
    render(<Loading color="bg-red-500" />);
    const container = screen.getByTestId("loading-component");
    const balls = container.querySelectorAll("div");
    expect(balls[0]).toHaveClass("bg-red-500");
    expect(balls[1]).toHaveClass("bg-red-500");
    expect(balls[2]).toHaveClass("bg-red-500");
  });

  it("should apply default color when no color provided", () => {
    render(<Loading />);
    const container = screen.getByTestId("loading-component");
    const balls = container.querySelectorAll("div");
    expect(balls[0]).toHaveClass("bg-slate-200");
  });
});
