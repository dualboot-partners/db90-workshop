import { render, screen } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import Button from "./Button";

describe("Button", () => {
  it("should render successfully", () => {
    const { baseElement } = render(<Button label="test" />);
    expect(baseElement).toBeTruthy();
  });

  it("renders primary variant", () => {
    render(<Button label="Primary" variant="primary" />);
    expect(screen.getByText("Primary")).toBeInTheDocument();
  });

  it("renders secondary variant by default", () => {
    render(<Button label="Secondary" />);
    expect(screen.getByText("Secondary")).toBeInTheDocument();
  });

  it("renders link variant as anchor", () => {
    render(<Button label="Link" variant="link" href="/test" />);
    const link = screen.getByText("Link");
    expect(link.closest("a")).toBeInTheDocument();
  });

  it("should call onClick when clicked", async () => {
    const user = userEvent.setup();
    const handleClick = jest.fn();

    render(<Button label="Click me" onClick={handleClick} />);

    await user.click(screen.getByText("Click me"));

    expect(handleClick).toHaveBeenCalledTimes(1);
  });

  it("renders children inside button", () => {
    render(
      <Button label="With child">
        <span data-testid="child">Child</span>
      </Button>
    );
    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("should apply custom className", () => {
    render(<Button label="Styled" className="custom-class" />);
    const button = screen.getByText("Styled");
    expect(button).toHaveClass("custom-class");
  });

  it("should render button type correctly", () => {
    render(<Button label="Submit" type="submit" />);
    const button = screen.getByText("Submit");
    expect(button).toHaveAttribute("type", "submit");
  });
});
