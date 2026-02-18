import { render, screen } from "@testing-library/react";
import DescriptionList from "./DescriptionList";
import type { DescriptionListItem } from "./DescriptionList";

describe("DescriptionList", () => {
  const mockItems: DescriptionListItem[] = [
    { label: "Order ID", value: "ORD-12345" },
    { label: "Total", value: "$99.99" },
    { label: "Date", value: "Jan 15, 2024" }
  ];

  describe("Rendering", () => {
    it("should render all items", () => {
      render(<DescriptionList items={mockItems} />);

      expect(screen.getByText("Order ID")).toBeInTheDocument();
      expect(screen.getByText("ORD-12345")).toBeInTheDocument();
      expect(screen.getByText("Total")).toBeInTheDocument();
      expect(screen.getByText("$99.99")).toBeInTheDocument();
      expect(screen.getByText("Date")).toBeInTheDocument();
      expect(screen.getByText("Jan 15, 2024")).toBeInTheDocument();
    });

    it("should render as definition list", () => {
      const { container } = render(<DescriptionList items={mockItems} />);
      expect(container.querySelector("dl")).toBeInTheDocument();
    });

    it("should render labels as dt elements", () => {
      const { container } = render(<DescriptionList items={mockItems} />);
      const dtElements = container.querySelectorAll("dt");
      expect(dtElements).toHaveLength(3);
    });

    it("should render values as dd elements", () => {
      const { container } = render(<DescriptionList items={mockItems} />);
      const ddElements = container.querySelectorAll("dd");
      expect(ddElements).toHaveLength(3);
    });
  });

  describe("Styling", () => {
    it("should apply default spacing", () => {
      const { container } = render(<DescriptionList items={mockItems} />);
      const dl = container.querySelector("dl");
      expect(dl?.className).toContain("space-y-3");
    });

    it("should apply custom className", () => {
      const { container } = render(
        <DescriptionList items={mockItems} className="custom-class" />
      );
      const dl = container.querySelector("dl");
      expect(dl?.className).toContain("custom-class");
    });

    it("should apply flex layout to items", () => {
      const { container } = render(<DescriptionList items={mockItems} />);
      const divs = container.querySelectorAll("dl > div");
      divs.forEach((div) => {
        expect(div.className).toContain("flex");
        expect(div.className).toContain("justify-between");
      });
    });
  });

  describe("Custom Values", () => {
    it("should render React node values", () => {
      const itemsWithNodes: DescriptionListItem[] = [
        {
          label: "Status",
          value: <span className="text-green-600">Active</span>
        }
      ];

      const { container } = render(<DescriptionList items={itemsWithNodes} />);
      const statusValue = container.querySelector(".text-green-600");
      expect(statusValue).toBeInTheDocument();
      expect(statusValue).toHaveTextContent("Active");
    });

    it("should apply custom valueClassName", () => {
      const itemsWithClassName: DescriptionListItem[] = [
        {
          label: "Total",
          value: "$99.99",
          valueClassName: "font-bold text-lg"
        }
      ];

      const { container } = render(
        <DescriptionList items={itemsWithClassName} />
      );
      const dd = container.querySelector("dd");
      expect(dd?.className).toContain("font-bold");
      expect(dd?.className).toContain("text-lg");
    });
  });

  describe("Empty State", () => {
    it("should render empty list when items array is empty", () => {
      const { container } = render(<DescriptionList items={[]} />);
      const dl = container.querySelector("dl");
      expect(dl).toBeInTheDocument();
      expect(dl?.children).toHaveLength(0);
    });
  });
});
