import * as i18nUtils from "@/utils/i18n";
import { render, screen } from "@/utils/test-utils";
import Layout, { generateMetadata } from "./layout";

// Mock all dependencies
jest.mock("@/components/Header/Header", () => {
  return function Header() {
    return <div data-testid="header">Header Component</div>;
  };
});

jest.mock("@/components/Sidebar/Sidebar", () => {
  return function Sidebar() {
    return <div data-testid="sidebar">Sidebar Component</div>;
  };
});

jest.mock("@/components/TranslationsProvider/TranslationsProvider", () => {
  return function TranslationsProvider({
    children,
    locale,
    namespaces
  }: {
    children: React.ReactNode;
    locale: string;
    namespaces: string[];
    resources?: Record<string, unknown>;
  }) {
    return (
      <div
        data-testid="translations-provider"
        data-locale={locale}
        data-namespaces={namespaces.join(",")}
      >
        {children}
      </div>
    );
  };
});

jest.mock("@/utils/i18n", () => ({
  initTranslations: jest.fn().mockResolvedValue({
    resources: {
      en: {
        translation: {
          metaTitle: "Test Meta Title",
          metaDescription: "Test Meta Description"
        }
      }
    },
    t: (key: string) => {
      const translations: Record<string, string> = {
        metaTitle: "Test Meta Title",
        metaDescription: "Test Meta Description"
      };
      return translations[key] || key;
    }
  })
}));

describe("Layout", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  describe("generateMetadata", () => {
    it("generates metadata with provided locale", async () => {
      const params = Promise.resolve({ locale: "es" });

      const metadata = await generateMetadata({
        children: <div />,
        params
      });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("es");
      expect(metadata).toEqual({
        title: "Test Meta Title",
        description: "Test Meta Description"
      });
    });

    it("generates metadata with default locale when locale is undefined", async () => {
      const params = Promise.resolve({
        locale: undefined
      }) as unknown as Promise<{ locale: string }>;

      const metadata = await generateMetadata({
        children: <div />,
        params
      });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
      expect(metadata).toEqual({
        title: "Test Meta Title",
        description: "Test Meta Description"
      });
    });

    it("generates metadata with default locale when locale is null", async () => {
      const params = Promise.resolve({ locale: null }) as unknown as Promise<{
        locale: string;
      }>;

      await generateMetadata({
        children: <div />,
        params
      });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
    });

    it("generates metadata with empty string when locale is empty string", async () => {
      const params = Promise.resolve({ locale: "" });

      await generateMetadata({
        children: <div />,
        params
      });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("");
    });
  });

  describe("Layout Component", () => {
    it("renders layout with all components and children", async () => {
      const params = Promise.resolve({ locale: "en" });
      const children = <div data-testid="children">Test Children</div>;

      const LayoutElement = await Layout({ children, params });
      render(LayoutElement);

      expect(screen.getByTestId("translations-provider")).toBeInTheDocument();
      expect(screen.getByTestId("header")).toBeInTheDocument();
      expect(screen.getByTestId("sidebar")).toBeInTheDocument();
      expect(screen.getByTestId("children")).toBeInTheDocument();
    });

    it("calls initTranslations with provided locale", async () => {
      const params = Promise.resolve({ locale: "es" });
      const children = <div>Test</div>;

      await Layout({ children, params });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("es");
    });

    it("uses default locale when locale is undefined", async () => {
      const params = Promise.resolve({
        locale: undefined
      }) as unknown as Promise<{ locale: string }>;
      const children = <div>Test</div>;

      await Layout({ children, params });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
    });

    it("uses default locale when locale is null", async () => {
      const params = Promise.resolve({ locale: null }) as unknown as Promise<{
        locale: string;
      }>;
      const children = <div>Test</div>;

      await Layout({ children, params });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
    });

    it("uses empty string when locale is empty string", async () => {
      const params = Promise.resolve({ locale: "" });
      const children = <div>Test</div>;

      await Layout({ children, params });

      expect(i18nUtils.initTranslations).toHaveBeenCalledWith("");
    });

    it("passes correct props to TranslationsProvider", async () => {
      const params = Promise.resolve({ locale: "fr" });
      const children = <div>Test</div>;

      const LayoutElement = await Layout({ children, params });
      render(LayoutElement);

      const provider = screen.getByTestId("translations-provider");
      expect(provider).toHaveAttribute("data-locale", "fr");
      expect(provider).toHaveAttribute("data-namespaces", "common");
    });

    it("renders layout structure with correct CSS classes", async () => {
      const params = Promise.resolve({ locale: "en" });
      const children = <div data-testid="children">Content</div>;

      const LayoutElement = await Layout({ children, params });
      render(LayoutElement);

      // Check the main layout structure
      const layoutContainer = screen.getByTestId(
        "translations-provider"
      ).firstChild;
      expect(layoutContainer).toHaveClass(
        "flex",
        "h-screen",
        "flex-col",
        "bg-gray-50",
        "dark:bg-gray-950"
      );

      // Check the content area structure
      expect(screen.getByTestId("children")).toBeInTheDocument();
    });

    it("renders without children", async () => {
      const params = Promise.resolve({ locale: "en" });

      const LayoutElement = await Layout({ children: null, params });
      render(LayoutElement);

      expect(screen.getByTestId("translations-provider")).toBeInTheDocument();
      expect(screen.getByTestId("header")).toBeInTheDocument();
      expect(screen.getByTestId("sidebar")).toBeInTheDocument();
    });

    it("renders with multiple children", async () => {
      const params = Promise.resolve({ locale: "en" });
      const children = (
        <>
          <div data-testid="child1">Child 1</div>
          <div data-testid="child2">Child 2</div>
        </>
      );

      const LayoutElement = await Layout({ children, params });
      render(LayoutElement);

      expect(screen.getByTestId("child1")).toBeInTheDocument();
      expect(screen.getByTestId("child2")).toBeInTheDocument();
    });

    it("handles initTranslations error gracefully", async () => {
      (i18nUtils.initTranslations as jest.Mock).mockRejectedValueOnce(
        new Error("Translation error")
      );

      const params = Promise.resolve({ locale: "en" });
      const children = <div>Test</div>;

      await expect(Layout({ children, params })).rejects.toThrow(
        "Translation error"
      );
    });
  });
});
