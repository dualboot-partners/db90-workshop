import i18nConfig from "@/i18nConfig";
import { redirect } from "next/navigation";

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
  });

  it("redirects to /en/ with trailing slash", async () => {
    const { default: RootPage } = await import("./page");
    await RootPage();
    expect(redirect).toHaveBeenCalledWith("/en/");
  });

  it("uses defaultLocale from i18nConfig", async () => {
    const { default: RootPage } = await import("./page");
    await RootPage();
    expect(redirect).toHaveBeenCalledWith(`/${i18nConfig.defaultLocale}/`);
  });
});
