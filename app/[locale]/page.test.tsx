import * as i18nUtils from "@/utils/i18n";
import { render, screen } from "@/utils/test-utils";
import HomePage from "./page";

// Mock dependencies
jest.mock("next/head", () => {
  return function Head({ children }: { children: React.ReactNode }) {
    return <div data-testid="head-mock">{children}</div>;
  };
});

jest.mock("@/components/shared", () => ({
  Link: ({
    href,
    className,
    children
  }: {
    href: string;
    className?: string;
    children: React.ReactNode;
  }) => (
    <a href={href} className={className} data-testid="custom-link">
      {children}
    </a>
  )
}));

jest.mock("@/utils/i18n", () => ({
  initTranslations: jest.fn().mockResolvedValue({
    resources: {
      en: {
        translation: {
          appTitle: "Test App Title",
          home: "Home",
          dashboard: "Dashboard",
          pageIntro: "Test page introduction",
          welcomeTo: "Welcome to",
          brandName: "Test Brand",
          appDescription: "Test app description",
          getStarted: "Get Started",
          learnMore: "Learn More",
          quickActions: "Quick Actions",
          viewProjects: "View Projects",
          teamMembers: "Team Members",
          viewAnalytics: "View Analytics",
          technologiesUsed: "Technologies Used",
          reactFramework: "React Framework",
          typeSafety: "Type Safety",
          styling: "Styling",
          internationalization: "i18n",
          externalResources: "External Resources",
          checkRepository: "Check Repository",
          github: "GitHub",
          checkCli: "Check CLI",
          npm: "NPM"
        }
      }
    },
    t: (key: string) => {
      const translations: Record<string, string> = {
        appTitle: "Test App Title",
        home: "Home",
        dashboard: "Dashboard",
        pageIntro: "Test page introduction",
        welcomeTo: "Welcome to",
        brandName: "Test Brand",
        appDescription: "Test app description",
        getStarted: "Get Started",
        learnMore: "Learn More",
        quickActions: "Quick Actions",
        viewProjects: "View Projects",
        teamMembers: "Team Members",
        viewAnalytics: "View Analytics",
        technologiesUsed: "Technologies Used",
        reactFramework: "React Framework",
        typeSafety: "Type Safety",
        styling: "Styling",
        internationalization: "i18n",
        externalResources: "External Resources",
        checkRepository: "Check Repository",
        github: "GitHub",
        checkCli: "Check CLI",
        npm: "NPM"
      };
      return translations[key] || key;
    }
  })
}));

describe("HomePage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders page with all main sections", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    // Check head section
    expect(screen.getByTestId("head-mock")).toBeInTheDocument();

    // Check main content sections
    expect(screen.getByText("Test App Title")).toBeInTheDocument();
    expect(screen.getByText("Test page introduction")).toBeInTheDocument();
    expect(screen.getByText(/Welcome to/)).toBeInTheDocument();
    expect(screen.getByText(/Test Brand/)).toBeInTheDocument();
    expect(screen.getByText("Quick Actions")).toBeInTheDocument();
    expect(screen.getByText("Technologies Used")).toBeInTheDocument();
    expect(screen.getByText("External Resources")).toBeInTheDocument();
  });

  it("calls initTranslations with provided locale", async () => {
    const props = { params: Promise.resolve({ locale: "es" }) };

    await HomePage(props);

    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("es");
  });

  it("renders breadcrumb navigation", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByText("Home")).toBeInTheDocument();
    expect(screen.getByText("Dashboard")).toBeInTheDocument();
  });

  it("renders welcome card with buttons", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByText("Test app description")).toBeInTheDocument();
    expect(screen.getByText("Get Started")).toBeInTheDocument();
    expect(screen.getByText("Learn More")).toBeInTheDocument();
  });

  it("renders quick actions links", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByText("View Projects")).toBeInTheDocument();
    expect(screen.getByText("Team Members")).toBeInTheDocument();
    expect(screen.getByText("View Analytics")).toBeInTheDocument();
  });

  it("renders technology cards", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByText("Next.js 15")).toBeInTheDocument();
    expect(screen.getByText("React Framework")).toBeInTheDocument();
    expect(screen.getByText("TypeScript")).toBeInTheDocument();
    expect(screen.getByText("Type Safety")).toBeInTheDocument();
    expect(screen.getByText("Tailwind CSS")).toBeInTheDocument();
    expect(screen.getByText("Styling")).toBeInTheDocument();
    expect(screen.getByText("i18next")).toBeInTheDocument();
    expect(screen.getByText("i18n")).toBeInTheDocument();
  });

  it("renders external links with correct attributes", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    const githubLink = screen.getByText("Check Repository").closest("a");
    expect(githubLink).toHaveAttribute(
      "href",
      "https://github.com/dualbootpartners/latam-nextjs-seed"
    );
    expect(githubLink).toHaveAttribute("target", "_blank");
    expect(githubLink).toHaveAttribute("rel", "noopener noreferrer");

    const npmLink = screen.getByText("Check CLI").closest("a");
    expect(npmLink).toHaveAttribute(
      "href",
      "https://www.npmjs.com/package/@dualbootpartners/latam-nextjs-cli"
    );
    expect(npmLink).toHaveAttribute("target", "_blank");
    expect(npmLink).toHaveAttribute("rel", "noopener noreferrer");

    expect(screen.getByText("GitHub")).toBeInTheDocument();
    expect(screen.getByText("NPM")).toBeInTheDocument();
  });

  it("renders all custom links with correct props", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    const customLinks = screen.getAllByTestId("custom-link");
    expect(customLinks).toHaveLength(4); // breadcrumb home + 3 quick action links

    // Check breadcrumb link
    expect(customLinks[0]).toHaveAttribute("href", "/");

    // Check quick action links
    expect(customLinks[1]).toHaveAttribute("href", "/projects");
    expect(customLinks[2]).toHaveAttribute("href", "/team");
    expect(customLinks[3]).toHaveAttribute("href", "/analytics");
  });

  it("applies correct CSS classes to main elements", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    // Check main content container
    const mainContent = screen
      .getByText("Test App Title")
      .closest(".loop-main-content");
    expect(mainContent).toBeInTheDocument();

    // Check grid layout
    const gridContainer = screen.getByText(/Welcome to/).closest(".grid");
    expect(gridContainer).toHaveClass(
      "grid",
      "grid-cols-1",
      "gap-8",
      "lg:grid-cols-2"
    );
  });

  it("renders colored indicators in quick actions", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    // Check for colored indicators (these would be the colored dots)
    const blueIndicator = document.querySelector(".bg-blue-500");
    const greenIndicator = document.querySelector(".bg-green-500");
    const yellowIndicator = document.querySelector(".bg-yellow-500");

    expect(blueIndicator).toBeInTheDocument();
    expect(greenIndicator).toBeInTheDocument();
    expect(yellowIndicator).toBeInTheDocument();
  });

  it("handles different locales correctly", async () => {
    const props = { params: Promise.resolve({ locale: "fr" }) };

    await HomePage(props);

    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("fr");
  });

  it("renders head section", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    const headSection = screen.getByTestId("head-mock");
    expect(headSection).toBeInTheDocument();
  });

  it("handles initTranslations error gracefully", async () => {
    (i18nUtils.initTranslations as jest.Mock).mockRejectedValueOnce(
      new Error("Translation error")
    );

    const props = { params: Promise.resolve({ locale: "en" }) };

    await expect(HomePage(props)).rejects.toThrow("Translation error");
  });

  it("renders with empty locale (edge case)", async () => {
    const props = { params: Promise.resolve({ locale: "" }) };

    await HomePage(props);

    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("");
  });

  it("renders tech cards with proper structure", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    // Check tech cards have the tech-card class
    const techCards = document.querySelectorAll(".tech-card");
    expect(techCards.length).toBeGreaterThan(0);
  });

  it("renders buttons with proper styling classes", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    const primaryButton = screen.getByText("Get Started");
    const secondaryButton = screen.getByText("Learn More");

    expect(primaryButton).toHaveClass("loop-button-primary");
    expect(secondaryButton).toHaveClass("loop-button-secondary");
  });
});
