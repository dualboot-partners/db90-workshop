import { render, screen } from "@testing-library/react";
import Text from "./Text";

describe("Text", () => {
  describe("Rendering", () => {
    it("should render children content", () => {
      render(<Text>Hello World</Text>);
      expect(screen.getByText("Hello World")).toBeInTheDocument();
    });

    it("should render as span by default", () => {
      const { container } = render(<Text>Content</Text>);
      expect(container.querySelector("span")).toBeInTheDocument();
    });

    it("should render as specified element", () => {
      const { container } = render(<Text as="p">Content</Text>);
      expect(container.querySelector("p")).toBeInTheDocument();
    });
  });

  describe("Variants", () => {
    it("should apply primary variant by default", () => {
      const { container } = render(<Text>Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("text-gray-900");
      expect(element.className).toContain("dark:text-white");
    });

    it("should apply secondary variant", () => {
      const { container } = render(<Text variant="secondary">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("text-gray-700");
      expect(element.className).toContain("dark:text-gray-300");
    });

    it("should apply muted variant", () => {
      const { container } = render(<Text variant="muted">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("text-gray-600");
      expect(element.className).toContain("dark:text-gray-400");
    });

    it("should apply error variant", () => {
      const { container } = render(<Text variant="error">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("text-red-700");
      expect(element.className).toContain("dark:text-red-400");
    });
  });

  describe("Sizes", () => {
    it("should not apply size class for base size", () => {
      const { container } = render(<Text>Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).not.toContain("text-xs");
      expect(element.className).not.toContain("text-sm");
      expect(element.className).not.toContain("text-lg");
    });

    it("should apply small size", () => {
      const { container } = render(<Text size="sm">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("text-sm");
    });

    it("should apply large size", () => {
      const { container } = render(<Text size="lg">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("text-lg");
    });
  });

  describe("Weights", () => {
    it("should apply normal weight by default", () => {
      const { container } = render(<Text>Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).not.toContain("font-");
    });

    it("should apply medium weight", () => {
      const { container } = render(<Text weight="medium">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("font-medium");
    });

    it("should apply bold weight", () => {
      const { container } = render(<Text weight="bold">Content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("font-bold");
    });
  });

  describe("Additional Props", () => {
    it("should apply truncate class when truncate is true", () => {
      const { container } = render(<Text truncate>Long content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("truncate");
    });

    it("should apply mono class when mono is true", () => {
      const { container } = render(<Text mono>Code content</Text>);
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("font-mono");
    });

    it("should apply custom className", () => {
      const { container } = render(
        <Text className="custom-class">Content</Text>
      );
      const element = container.firstChild as HTMLElement;
      expect(element.className).toContain("custom-class");
    });
  });

  describe("Semantic Elements", () => {
    it("should render as heading", () => {
      render(<Text as="h1">Heading</Text>);
      expect(screen.getByRole("heading", { level: 1 })).toBeInTheDocument();
    });

    it("should render as paragraph", () => {
      const { container } = render(<Text as="p">Paragraph</Text>);
      expect(container.querySelector("p")).toBeInTheDocument();
    });

    it("should render as dt/dd for definition lists", () => {
      const { container } = render(
        <>
          <Text as="dt">Term</Text>
          <Text as="dd">Definition</Text>
        </>
      );
      expect(container.querySelector("dt")).toBeInTheDocument();
      expect(container.querySelector("dd")).toBeInTheDocument();
    });
  });
});
