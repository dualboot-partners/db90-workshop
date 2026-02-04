import i18nConfig from "@/i18nConfig";
import * as i18nUtils from "@/utils/i18n";
import { render, screen } from "@/utils/test-utils";
import { redirect } from "next/navigation";

type I18nConfigType = {
  defaultLocale: string;
  singleLocale: boolean;
  prefixDefault: boolean;
  locales: string[];
};

// Mock all dependencies
jest.mock("next/navigation", () => ({
  redirect: jest.fn()
}));

jest.mock("next/head", () => {
  return function Head({ children }: { children: React.ReactNode }) {
    return <div data-testid="head-mock">{children}</div>;
  };
});

jest.mock("next/image", () => {
  return function Image({
    src,
    alt,
    width,
    height,
    className
  }: {
    src: string;
    alt: string;
    width: number;
    height: number;
    className?: string;
  }) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={src}
        alt={alt}
        width={width}
        height={height}
        className={className}
        data-testid="next-image"
      />
    );
  };
});

jest.mock("@/components/shared", () => ({
  Button: ({
    href,
    variant,
    label,
    target
  }: {
    href: string;
    variant?: string;
    label: string;
    target?: string;
  }) => (
    <a
      href={href}
      className={`btn-${variant || "default"}`}
      target={target}
      data-testid="button"
    >
      {label}
    </a>
  )
}));

jest.mock("@/components/shared/Divider/Divider", () => {
  return function Divider() {
    return <hr data-testid="divider" />;
  };
});

jest.mock("@/components/TranslationsProvider/TranslationsProvider", () => {
  return function TranslationsProvider({
    children
  }: {
    children: React.ReactNode;
  }) {
    return <div data-testid="translations-provider">{children}</div>;
  };
});

jest.mock("@/routes/externalRoutes", () => ({
  __esModule: true,
  default: {
    nextJsPage: () => "https://nextjs.org",
    tailwindPage: () => "https://tailwindcss.com",
    conventionalCommitsPage: () => "https://conventionalcommits.org",
    seedGithubRepository: () => "https://github.com/seed",
    cliGithubRepository: () => "https://github.com/cli"
  }
}));

jest.mock("@/i18nConfig", () => ({
  __esModule: true,
  default: {
    defaultLocale: "en",
    singleLocale: false,
    prefixDefault: true,
    locales: ["en", "es"]
  }
}));

jest.mock("@/utils/i18n", () => ({
  initTranslations: jest.fn().mockResolvedValue({
    resources: {
      en: {
        translation: {
          welcome: "Welcome",
          appTitle: "App Title",
          pageIntro: "Page Introduction",
          checkRepository: "Check Repository",
          checkCli: "Check CLI",
          technologiesUsed: "Technologies Used",
          docs: "Documentation",
          logoAlt: "Logo Alt Text"
        }
      }
    },
    t: (key: string) => {
      const translations: Record<string, string> = {
        welcome: "Welcome",
        appTitle: "App Title",
        pageIntro: "Page Introduction",
        checkRepository: "Check Repository",
        checkCli: "Check CLI",
        technologiesUsed: "Technologies Used",
        docs: "Documentation",
        logoAlt: "Logo Alt Text"
      };
      return translations[key] || key;
    }
  })
}));

describe("RootPage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    // Reset config to default state
    (i18nConfig as I18nConfigType).singleLocale = false;
    (i18nConfig as I18nConfigType).prefixDefault = true;
  });

  it("redirects to /en/ when not singleLocale and prefixDefault true", async () => {
    const { default: RootPage } = await import("./page");
    await RootPage();
    expect(redirect).toHaveBeenCalledWith("/en/");
  });

  it("redirects to /en/ when not singleLocale and prefixDefault false", async () => {
    (i18nConfig as I18nConfigType).prefixDefault = false;
    const { default: RootPage } = await import("./page");
    await RootPage();
    expect(redirect).toHaveBeenCalledWith("/en/");
  });

  it("renders full page content when singleLocale is true", async () => {
    (i18nConfig as I18nConfigType).singleLocale = true;
    const { default: RootPage } = await import("./page");

    const PageElement = await RootPage();
    render(PageElement);

    // Check main content is rendered
    expect(screen.getByText("Welcome")).toBeInTheDocument();
    expect(screen.getByText("Page Introduction")).toBeInTheDocument();
    expect(screen.getByText("Technologies Used")).toBeInTheDocument();

    // Check buttons are rendered
    const buttons = screen.getAllByTestId("button");
    expect(buttons).toHaveLength(5); // 2 main buttons + 3 tech docs buttons

    // Check dividers
    const dividers = screen.getAllByTestId("divider");
    expect(dividers).toHaveLength(2);

    // Check image
    const logo = screen.getByTestId("next-image");
    expect(logo).toHaveAttribute("src", "/assets/images/logo.png");
    expect(logo).toHaveAttribute("alt", "Logo Alt Text");
  });

  it("calls initTranslations with defaultLocale when singleLocale true", async () => {
    (i18nConfig as I18nConfigType).singleLocale = true;
    const { default: RootPage } = await import("./page");
    await RootPage();

    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
  });

  it("renders TranslationsProvider with correct props when singleLocale true", async () => {
    (i18nConfig as I18nConfigType).singleLocale = true;
    const { default: RootPage } = await import("./page");

    const PageElement = await RootPage();
    render(PageElement);

    expect(screen.getByTestId("translations-provider")).toBeInTheDocument();
  });

  it("renders head with title when singleLocale true", async () => {
    (i18nConfig as I18nConfigType).singleLocale = true;
    const { default: RootPage } = await import("./page");

    const PageElement = await RootPage();
    render(PageElement);

    expect(screen.getByTestId("head-mock")).toBeInTheDocument();
  });

  it("renders tech items list when singleLocale true", async () => {
    (i18nConfig as I18nConfigType).singleLocale = true;
    const { default: RootPage } = await import("./page");

    const PageElement = await RootPage();
    render(PageElement);

    expect(screen.getByText(/Nextjs/)).toBeInTheDocument();
    expect(screen.getByText(/Tailwind CSS/)).toBeInTheDocument();
    expect(screen.getByText(/Conventional Commits/)).toBeInTheDocument();
  });

  it("renders responsive image with correct classes when singleLocale true", async () => {
    (i18nConfig as I18nConfigType).singleLocale = true;
    const { default: RootPage } = await import("./page");

    const PageElement = await RootPage();
    render(PageElement);

    const logo = screen.getByTestId("next-image");
    expect(logo).toHaveAttribute("class", "sm:hidden");
    expect(logo).toHaveAttribute("width", "197");
    expect(logo).toHaveAttribute("height", "56");
  });
});
