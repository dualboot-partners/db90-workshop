import i18nConfig from "@/i18nConfig";
import { render, screen } from "@/utils/test-utils";
import Link from "./Link";

// Mock Next.js Link
jest.mock("next/link", () => ({
  __esModule: true,
  default: ({
    href,
    children,
    ...props
  }: {
    href: string;
    children: React.ReactNode;
    [key: string]: unknown;
  }) => (
    <a href={href} {...props}>
      {children}
    </a>
  )
}));

// Mock Next.js navigation
const mockUsePathname = jest.fn();
jest.mock("next/navigation", () => ({
  usePathname: () => mockUsePathname()
}));

describe("Link", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset config to known state
    i18nConfig.defaultLocale = "en";
    i18nConfig.locales = ["en", "es"];
    i18nConfig.prefixDefault = true;
    i18nConfig.singleLocale = false;
    // Reset pathname mock
    mockUsePathname.mockReturnValue("/en/about");
  });

  it("should render with locale prefix when prefixDefault is true", () => {
    mockUsePathname.mockReturnValue("/en/about");

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/en/about");
  });

  it("should render without locale prefix for default locale when prefixDefault is false", () => {
    mockUsePathname.mockReturnValue("/en/about");
    i18nConfig.prefixDefault = false;

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/about");
  });

  it("should render with locale prefix for non-default locale when prefixDefault is false", () => {
    mockUsePathname.mockReturnValue("/es/about");
    i18nConfig.prefixDefault = false;

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/es/about");
  });

  it("should render href as-is in singleLocale mode", () => {
    mockUsePathname.mockReturnValue("/en/about");
    i18nConfig.singleLocale = true;

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/about");
  });

  it("should pass className, target, rel props correctly", () => {
    mockUsePathname.mockReturnValue("/en/about");

    render(
      <Link href="/about" className="test-class" target="_blank" rel="noopener">
        About
      </Link>
    );

    const link = screen.getByText("About");
    expect(link).toHaveClass("test-class");
    expect(link).toHaveAttribute("target", "_blank");
    expect(link).toHaveAttribute("rel", "noopener");
  });

  it("should handle edge case with empty pathname", () => {
    mockUsePathname.mockReturnValue("");

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/en/about");
  });

  it("should handle external URLs", () => {
    mockUsePathname.mockReturnValue("/en/about");

    render(<Link href="https://example.com">External</Link>);

    const link = screen.getByText("External");
    expect(link).toHaveAttribute("href", "https://example.com");
  });

  it("should handle root path", () => {
    mockUsePathname.mockReturnValue("/en/about");

    render(<Link href="/">Home</Link>);

    const link = screen.getByText("Home");
    expect(link).toHaveAttribute("href", "/en");
  });

  it("should handle root path for default locale when prefixDefault is false", () => {
    mockUsePathname.mockReturnValue("/en/about");
    i18nConfig.prefixDefault = false;

    render(<Link href="/">Home</Link>);

    const link = screen.getByText("Home");
    expect(link).toHaveAttribute("href", "/");
  });

  it("should handle root path for non-default locale when prefixDefault is false", () => {
    mockUsePathname.mockReturnValue("/es/about");
    i18nConfig.prefixDefault = false;

    render(<Link href="/">Home</Link>);

    const link = screen.getByText("Home");
    expect(link).toHaveAttribute("href", "/es");
  });

  it("should use default locale when no locale is found in pathname", () => {
    // Test when pathname doesn't start with any known locale
    mockUsePathname.mockReturnValue("/unknown/path");

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/en/about");
  });

  it("should handle external http URLs", () => {
    mockUsePathname.mockReturnValue("/en/about");

    render(<Link href="http://example.com">External HTTP</Link>);

    const link = screen.getByText("External HTTP");
    expect(link).toHaveAttribute("href", "http://example.com");
  });

  it("should handle pathname that is exactly a locale", () => {
    // Test the pathname === `/${locale}` condition
    mockUsePathname.mockReturnValue("/es");

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/es/about");
  });

  it("should handle pathname with trailing slash after locale", () => {
    mockUsePathname.mockReturnValue("/es/");

    render(<Link href="/about">About</Link>);

    const link = screen.getByText("About");
    expect(link).toHaveAttribute("href", "/es/about");
  });
});
