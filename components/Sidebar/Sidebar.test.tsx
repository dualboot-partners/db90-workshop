import { render, screen } from "@/utils/test-utils";
import Sidebar from "./Sidebar";

jest.mock("react-i18next", () => ({
  useTranslation: () => ({ t: (key: string) => key })
}));

jest.mock("@/routes/appRoutes", () => ({
  __esModule: true,
  default: { rootPath: () => "/" }
}));

describe("Sidebar", () => {
  it("should render all navigation items with correct labels and icons", () => {
    render(<Sidebar />);

    expect(screen.getByText("dashboard")).toBeInTheDocument();
    expect(screen.getByText("documents")).toBeInTheDocument();
    expect(screen.getByText("team")).toBeInTheDocument();
    expect(screen.getByText("analytics")).toBeInTheDocument();
    expect(screen.getByText("settings")).toBeInTheDocument();
  });

  it("should render the active nav item with the active class", () => {
    render(<Sidebar />);

    const activeItem = screen.getByText("dashboard").closest("a");
    expect(activeItem).toHaveClass("active");
  });

  it("should render the bottom section with creator info", () => {
    render(<Sidebar />);

    expect(screen.getByText("seedCreator")).toBeInTheDocument();
    expect(screen.getByText("creatorEmail")).toBeInTheDocument();
    expect(screen.getByText("SC")).toBeInTheDocument();
  });

  it("should render navigation links with proper structure", () => {
    render(<Sidebar />);

    const navItems = screen.getAllByRole("link");
    expect(navItems.length).toBeGreaterThan(0);
  });
});
