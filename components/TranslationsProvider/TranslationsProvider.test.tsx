import { render, screen } from "@/utils/test-utils";
import TranslationsProvider from "./TranslationsProvider";

// Get reference to the mocked module for easier access
import mockI18nInstance from "@/utils/i18n";

describe("TranslationsProvider", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    mockI18nInstance.language = "en";
  });

  it("renders children correctly", () => {
    render(
      <TranslationsProvider locale="en">
        <div data-testid="child">Test Child</div>
      </TranslationsProvider>
    );

    expect(screen.getByTestId("child")).toBeInTheDocument();
  });

  it("handles locale changes when locale differs from current language", () => {
    mockI18nInstance.language = "es";

    render(
      <TranslationsProvider locale="en">
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.changeLanguage).toHaveBeenCalledWith("en");
  });

  it("does not change language when locale matches current language", () => {
    mockI18nInstance.language = "en";

    render(
      <TranslationsProvider locale="en">
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.changeLanguage).not.toHaveBeenCalled();
  });

  it("adds resource bundles when provided", () => {
    const resources = {
      en: { common: { hello: "Hello" } },
      es: { common: { hello: "Hola" } }
    };

    render(
      <TranslationsProvider
        locale="en"
        namespaces={["common"]}
        resources={resources}
      >
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.addResourceBundle).toHaveBeenCalledWith(
      "en",
      "common",
      { hello: "Hello" },
      true,
      true
    );
    expect(mockI18nInstance.addResourceBundle).toHaveBeenCalledWith(
      "es",
      "common",
      { hello: "Hola" },
      true,
      true
    );
  });

  it("handles multiple namespaces", () => {
    const resources = {
      en: {
        common: { hello: "Hello" },
        navigation: { home: "Home" }
      },
      es: {
        common: { hello: "Hola" },
        navigation: { home: "Inicio" }
      }
    };

    render(
      <TranslationsProvider
        locale="en"
        namespaces={["common", "navigation"]}
        resources={resources}
      >
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.addResourceBundle).toHaveBeenCalledTimes(4);
  });

  it("handles missing resources gracefully", () => {
    render(
      <TranslationsProvider locale="en" namespaces={["common"]}>
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.addResourceBundle).not.toHaveBeenCalled();
  });

  it("handles missing namespaces gracefully", () => {
    const resources = {
      en: { common: { hello: "Hello" } }
    };

    render(
      <TranslationsProvider locale="en" resources={resources}>
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.addResourceBundle).not.toHaveBeenCalled();
  });

  it("updates language on locale prop change", () => {
    const { rerender } = render(
      <TranslationsProvider locale="en">
        <div>Content</div>
      </TranslationsProvider>
    );

    mockI18nInstance.language = "en";

    rerender(
      <TranslationsProvider locale="es">
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.changeLanguage).toHaveBeenCalledWith("es");
  });

  it("handles null or empty locale", () => {
    render(
      <TranslationsProvider locale="">
        <div>Content</div>
      </TranslationsProvider>
    );

    expect(mockI18nInstance.changeLanguage).not.toHaveBeenCalled();
  });

  it("handles errors in changeLanguage gracefully", () => {
    (mockI18nInstance.changeLanguage as jest.Mock).mockImplementationOnce(
      () => {
        throw new Error("Language change failed");
      }
    );

    expect(() => {
      render(
        <TranslationsProvider locale="es">
          <div>Test</div>
        </TranslationsProvider>
      );
    }).not.toThrow();

    expect(screen.getByText("Test")).toBeInTheDocument();
    expect(console.error).toHaveBeenCalledWith(
      "Failed to change language:",
      expect.any(Error)
    );
  });

  it("handles errors in addResourceBundle gracefully", () => {
    (mockI18nInstance.addResourceBundle as jest.Mock).mockImplementationOnce(
      () => {
        throw new Error("Resource bundle failed");
      }
    );

    const resources = {
      en: { common: { hello: "Hello" } }
    };

    expect(() => {
      render(
        <TranslationsProvider
          locale="en"
          namespaces={["common"]}
          resources={resources}
        >
          <div>Test</div>
        </TranslationsProvider>
      );
    }).not.toThrow();

    expect(screen.getByText("Test")).toBeInTheDocument();
    expect(console.error).toHaveBeenCalledWith(
      "Failed to add resource bundle for en/common:",
      expect.any(Error)
    );
  });
});
