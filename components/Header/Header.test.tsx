import { render, screen } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import { ThemeProvider } from "next-themes";
import Header from "./Header";

// Mock next-themes
jest.mock("next-themes", () => ({
  useTheme: jest.fn(() => ({
    theme: "light",
    setTheme: jest.fn()
  })),
  ThemeProvider: ({ children }: { children: React.ReactNode }) => children
}));

// Mock matchMedia for theme testing
Object.defineProperty(window, "matchMedia", {
  writable: true,
  value: jest.fn().mockImplementation((query) => ({
    matches: false,
    media: query,
    onchange: null,
    addListener: jest.fn(),
    removeListener: jest.fn(),
    addEventListener: jest.fn(),
    removeEventListener: jest.fn(),
    dispatchEvent: jest.fn()
  }))
});

describe("Header component", () => {
  it("should toggle theme", async () => {
    const user = userEvent.setup();
    const mockSetTheme = jest.fn();

    // Mock useTheme for this test
    const { useTheme } = jest.requireMock("next-themes");
    useTheme.mockReturnValue({
      theme: "light",
      setTheme: mockSetTheme
    });

    render(
      <ThemeProvider attribute="class">
        <Header />
      </ThemeProvider>
    );

    // Find button by title since it doesn't have data-testid
    const button = screen.getByTitle("switchToDarkMode");
    expect(button).toBeInTheDocument();

    await user.click(button);
    expect(mockSetTheme).toHaveBeenCalledWith("dark");

    // Update mock to dark theme
    useTheme.mockReturnValue({
      theme: "dark",
      setTheme: mockSetTheme
    });

    // Re-render to reflect theme change
    render(
      <ThemeProvider attribute="class">
        <Header />
      </ThemeProvider>
    );

    const darkButton = screen.getByTitle("switchToLightMode");
    await user.click(darkButton);
    expect(mockSetTheme).toHaveBeenCalledWith("light");
  });

  it("should render logo as a link", () => {
    render(
      <ThemeProvider attribute="class">
        <Header />
      </ThemeProvider>
    );

    // Look for the logo image
    const logo = screen.getByAltText("logoAlt");
    expect(logo).toBeInTheDocument();
    // Next.js Image transforms the src, so we check that it contains the encoded path
    const src = logo.getAttribute("src");
    expect(src).toContain("logo.png");

    // The link is the parent element containing the logo
    const link = logo.closest("a");
    expect(link).toBeInTheDocument();
    expect(link).toHaveAttribute("href", "/en");
  });
});
