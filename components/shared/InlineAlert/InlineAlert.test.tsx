import { render, screen } from "@testing-library/react";
import InlineAlert from "./InlineAlert";

describe("InlineAlert", () => {
  const mockMessage = "This is an alert message";

  describe("Rendering", () => {
    it("should render message content", () => {
      render(<InlineAlert message={mockMessage} />);
      expect(screen.getByText(mockMessage)).toBeInTheDocument();
    });

    it("should render as paragraph element", () => {
      const { container } = render(<InlineAlert message={mockMessage} />);
      expect(container.querySelector("p")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("should apply error variant by default", () => {
      const { container } = render(<InlineAlert message={mockMessage} />);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("bg-red-50");
      expect(element.className).toContain("text-red-700");
      expect(element.className).toContain("dark:bg-red-900/20");
      expect(element.className).toContain("dark:text-red-400");
    });

    it("should apply error variant explicitly", () => {
      const { container } = render(
        <InlineAlert message={mockMessage} variant="error" />
      );
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("bg-red-50");
      expect(element.className).toContain("text-red-700");
    });

    it("should apply info variant", () => {
      const { container } = render(
        <InlineAlert message={mockMessage} variant="info" />
      );
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("bg-blue-50");
      expect(element.className).toContain("text-blue-700");
      expect(element.className).toContain("dark:bg-blue-900/20");
      expect(element.className).toContain("dark:text-blue-400");
    });

    it("should apply warning variant", () => {
      const { container } = render(
        <InlineAlert message={mockMessage} variant="warning" />
      );
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("bg-amber-50");
      expect(element.className).toContain("text-amber-900");
      expect(element.className).toContain("dark:bg-amber-900/20");
      expect(element.className).toContain("dark:text-amber-200");
    });
  });

  describe("Styling", () => {
    it("should apply base styles", () => {
      const { container } = render(<InlineAlert message={mockMessage} />);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("rounded-lg");
      expect(element.className).toContain("px-4");
      expect(element.className).toContain("py-3");
      expect(element.className).toContain("text-xs");
    });

    it("should apply custom className", () => {
      const { container } = render(
        <InlineAlert message={mockMessage} className="custom-class" />
      );
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("custom-class");
    });
  });

  describe("Accessibility", () => {
    it("should be readable by screen readers", () => {
      render(<InlineAlert message={mockMessage} />);
      const alert = screen.getByText(mockMessage);
      expect(alert).toBeVisible();
    });
  });
});
