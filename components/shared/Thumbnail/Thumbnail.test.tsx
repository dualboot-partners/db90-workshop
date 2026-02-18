import { render } from "@testing-library/react";
import Thumbnail from "./Thumbnail";

describe("Thumbnail", () => {
  const mockSrc = "/test-image.jpg";
  const mockAlt = "Test image";

  describe("Rendering", () => {
    it("should render image with correct src and alt", () => {
      const { container } = render(<Thumbnail src={mockSrc} alt={mockAlt} />);
      const img = container.querySelector("img");
      expect(img).toBeInTheDocument();
      expect(img).toHaveAttribute("alt", mockAlt);
    });

    it("should apply default medium size", () => {
      const { container } = render(<Thumbnail src={mockSrc} alt={mockAlt} />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("h-16");
      expect(wrapper.className).toContain("w-16");
    });
  });

  describe("Size Variants", () => {
    it("should apply small size", () => {
      const { container } = render(
        <Thumbnail src={mockSrc} alt={mockAlt} size="sm" />
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("h-12");
      expect(wrapper.className).toContain("w-12");
    });

    it("should apply medium size", () => {
      const { container } = render(
        <Thumbnail src={mockSrc} alt={mockAlt} size="md" />
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("h-16");
      expect(wrapper.className).toContain("w-16");
    });

    it("should apply large size", () => {
      const { container } = render(
        <Thumbnail src={mockSrc} alt={mockAlt} size="lg" />
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("h-20");
      expect(wrapper.className).toContain("w-20");
    });
  });

  describe("Styling", () => {
    it("should apply base container styles", () => {
      const { container } = render(<Thumbnail src={mockSrc} alt={mockAlt} />);
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("relative");
      expect(wrapper.className).toContain("shrink-0");
      expect(wrapper.className).toContain("overflow-hidden");
      expect(wrapper.className).toContain("rounded-md");
      expect(wrapper.className).toContain("bg-gray-100");
      expect(wrapper.className).toContain("dark:bg-gray-700");
    });

    it("should apply custom className", () => {
      const { container } = render(
        <Thumbnail src={mockSrc} alt={mockAlt} className="custom-class" />
      );
      const wrapper = container.firstChild as HTMLElement;
      expect(wrapper.className).toContain("custom-class");
    });

    it("should apply object-cover to image", () => {
      const { container } = render(<Thumbnail src={mockSrc} alt={mockAlt} />);
      const img = container.querySelector("img");
      expect(img?.className).toContain("object-cover");
    });
  });
});
