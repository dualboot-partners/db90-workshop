import { render } from "@testing-library/react";
import LoadingPage from "./LoadingPage";

jest.mock("@/components/shared", () => ({
  Loading: () => <div data-testid="loading-spinner">Loading...</div>,
  PageContainer: ({
    children,
    className
  }: {
    children: React.ReactNode;
    className?: string;
  }) => (
    <div data-testid="page-container" className={className}>
      {children}
    </div>
  )
}));

describe("LoadingPage", () => {
  describe("Rendering", () => {
    it("should render PageContainer", () => {
      const { getByTestId } = render(<LoadingPage />);
      expect(getByTestId("page-container")).toBeInTheDocument();
    });

    it("should render Loading component", () => {
      const { getByTestId } = render(<LoadingPage />);
      expect(getByTestId("loading-spinner")).toBeInTheDocument();
    });
  });

  describe("Styling", () => {
    it("should apply centering styles to PageContainer", () => {
      const { getByTestId } = render(<LoadingPage />);
      const container = getByTestId("page-container");
      expect(container.className).toContain("flex");
      expect(container.className).toContain("min-h-[50vh]");
      expect(container.className).toContain("items-center");
      expect(container.className).toContain("justify-center");
    });
  });

  describe("Structure", () => {
    it("should have Loading as child of PageContainer", () => {
      const { getByTestId } = render(<LoadingPage />);
      const container = getByTestId("page-container");
      const loading = getByTestId("loading-spinner");
      expect(container).toContainElement(loading);
    });
  });
});
