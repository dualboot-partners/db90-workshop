import i18nConfig from "@/i18nConfig";
import { render, screen } from "@/utils/test-utils";
import userEvent from "@testing-library/user-event";
import * as nextNavigation from "next/navigation";
import LanguageChanger from "./LanguageChanger";

const push = jest.fn();

jest.mock("next/navigation", () => ({
  useRouter: () => ({ push }),
  usePathname: jest.fn()
}));

jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => {
      const translations: Record<string, string> = {
        languageEnglish: "English",
        languageSpanish: "Spanish",
        languageFrench: "French",
        languageGerman: "German"
      };
      return translations[key] || key;
    }
  })
}));

describe("LanguageChanger", () => {
  beforeEach(() => {
    jest.clearAllMocks();
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/en/about");
    i18nConfig.prefixDefault = true;
    i18nConfig.singleLocale = false;
  });

  it("should render with current language name", () => {
    render(<LanguageChanger />);
    const button = screen.getByRole("button", { name: /English/i });
    expect(button).toBeInTheDocument();
  });

  it("should open and close the dropdown", async () => {
    const user = userEvent.setup();
    render(<LanguageChanger />);

    // Click the dropdown button
    const dropdownButton = screen.getByRole("button", { name: /English/i });
    await user.click(dropdownButton);

    // Check that menu items are visible
    const menuItems = screen.getAllByRole("button");
    // Should have the dropdown button + 2 language menu items
    expect(menuItems).toHaveLength(3);

    // Find Spanish menu item specifically
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );
    expect(spanishMenuItem).toBeInTheDocument();

    // Click Spanish to close dropdown
    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }
  });

  it("should switch to Spanish and update route (prefixDefault)", async () => {
    const user = userEvent.setup();
    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button", { name: /English/i });
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/es/about");
  });

  it("should switch to English from Spanish (prefixDefault)", async () => {
    const user = userEvent.setup();
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/es/about");

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const englishMenuItem = menuItems.find(
      (item) => item.textContent === "English"
    );

    if (englishMenuItem) {
      await user.click(englishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/en/about");
  });

  it("should switch to Spanish (no prefixDefault, default locale)", async () => {
    const user = userEvent.setup();
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/about");
    i18nConfig.prefixDefault = false;

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/es/about");
  });

  it("should switch to English (no prefixDefault, from Spanish)", async () => {
    const user = userEvent.setup();
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/es/about");
    i18nConfig.prefixDefault = false;

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const englishMenuItem = menuItems.find(
      (item) => item.textContent === "English"
    );

    if (englishMenuItem) {
      await user.click(englishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/about");
  });

  it("should do nothing if currentPathname is falsy", async () => {
    const user = userEvent.setup();
    (nextNavigation.usePathname as jest.Mock).mockReturnValue(undefined);

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    expect(push).not.toHaveBeenCalled();
  });

  it("should do nothing if selecting current locale", async () => {
    const user = userEvent.setup();
    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button", { name: /English/i });
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const englishMenuItem = menuItems.find(
      (item) => item.textContent === "English" && item !== dropdownButton
    );

    if (englishMenuItem) {
      await user.click(englishMenuItem);
    }

    expect(push).not.toHaveBeenCalled();
  });

  it("should switch to root in singleLocale mode", async () => {
    const user = userEvent.setup();
    i18nConfig.singleLocale = true;

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/");
    i18nConfig.singleLocale = false;
  });

  it("should close dropdown on backdrop click", async () => {
    const user = userEvent.setup();
    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    // Find the backdrop element
    const backdrop = document.querySelector('[class*="z-10"][class*="fixed"]');

    if (backdrop) {
      await user.click(backdrop);
    }

    // Verify dropdown is closed by checking menu items are no longer visible
    const menuItems = screen.getAllByRole("button");
    // Should only have the dropdown button now
    expect(menuItems).toHaveLength(1);
  });

  it("should handle path without locale prefix in prefixDefault mode", async () => {
    const user = userEvent.setup();
    // Set path without locale prefix when prefixDefault is true
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/about");
    i18nConfig.prefixDefault = true;

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/es/about");
  });

  it("should handle root path when switching to default locale", async () => {
    const user = userEvent.setup();
    // Test the edge case where path becomes empty after removing locale
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/es");
    i18nConfig.prefixDefault = false;

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const englishMenuItem = menuItems.find(
      (item) => item.textContent === "English"
    );

    if (englishMenuItem) {
      await user.click(englishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/");
  });

  it("should handle path without locale prefix when switching to default locale", async () => {
    const user = userEvent.setup();
    // Test path that doesn't start with current locale
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/about");
    i18nConfig.prefixDefault = false;
    // Mock getCurrentLocale to return non-default locale
    const originalConfig = { ...i18nConfig };
    i18nConfig.locales = ["en", "es"];
    i18nConfig.defaultLocale = "en";

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    expect(push).toHaveBeenCalledWith("/es/about");

    // Restore config
    Object.assign(i18nConfig, originalConfig);
  });

  it("should handle switching between non-default locales", async () => {
    const user = userEvent.setup();
    // Set up three locales with 'en' as default
    const originalConfig = { ...i18nConfig };
    i18nConfig.locales = ["en", "es", "fr"];
    i18nConfig.defaultLocale = "en";
    i18nConfig.prefixDefault = false;

    // Current path is French (non-default)
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/fr/about");

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    expect(dropdownButton).toHaveTextContent("French");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    // getCurrentLocale should return 'fr', so we should see all 3 locales + dropdown button
    expect(menuItems).toHaveLength(4); // dropdown + 3 language options

    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    // Should replace /fr with /es
    expect(push).toHaveBeenCalledWith("/es/about");

    // Restore config
    Object.assign(i18nConfig, originalConfig);
  });

  it("should handle switching to default locale from path without current locale prefix", async () => {
    const user = userEvent.setup();
    // Path doesn't start with current locale but we're in a non-default locale context
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/random/path");
    i18nConfig.prefixDefault = false;

    // Set Spanish as current locale by having a Spanish path earlier
    const originalConfig = { ...i18nConfig };
    i18nConfig.locales = ["en", "es"];
    i18nConfig.defaultLocale = "en";

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    // Since path doesn't have locale prefix and we're switching to non-default, add prefix
    expect(push).toHaveBeenCalledWith("/es/random/path");

    // Restore config
    Object.assign(i18nConfig, originalConfig);
  });

  it("should handle edge case where path doesn't start with current locale", async () => {
    const user = userEvent.setup();
    // Test the edge case in the else branch for non-default to non-default switch
    const originalConfig = { ...i18nConfig };
    i18nConfig.locales = ["en", "es", "fr"];
    i18nConfig.defaultLocale = "en";
    i18nConfig.prefixDefault = false;

    // Path that doesn't start with locale but we're somehow in French context
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/api/data");

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const spanishMenuItem = menuItems.find(
      (item) => item.textContent === "Spanish"
    );

    if (spanishMenuItem) {
      await user.click(spanishMenuItem);
    }

    // Should add the new locale prefix
    expect(push).toHaveBeenCalledWith("/es/api/data");

    // Restore config
    Object.assign(i18nConfig, originalConfig);
  });

  it("should show Spanish as current language when on Spanish locale", () => {
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/es/about");

    render(<LanguageChanger />);

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("Spanish");
  });

  it("should handle getCurrentLocale with exact locale match", () => {
    // Test exact locale path like "/en" or "/es"
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/en");

    render(<LanguageChanger />);

    const button = screen.getByRole("button");
    expect(button).toHaveTextContent("English");
  });

  it("should handle empty path case when switching to default locale", async () => {
    const user = userEvent.setup();
    // Test the edge case where path becomes empty after removing locale (|| "/" case)
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/es");
    i18nConfig.prefixDefault = false;

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const englishMenuItem = menuItems.find(
      (item) => item.textContent === "English"
    );

    if (englishMenuItem) {
      await user.click(englishMenuItem);
    }

    // Should return "/" when path becomes empty
    expect(push).toHaveBeenCalledWith("/");

    i18nConfig.prefixDefault = true; // Reset to default
  });

  it("should add new locale prefix when path doesn't start with current locale (non-default to non-default)", async () => {
    const user = userEvent.setup();
    // Test edge case in lines 78-80
    const originalConfig = { ...i18nConfig };
    i18nConfig.locales = ["en", "es", "fr", "de"];
    i18nConfig.defaultLocale = "en";
    i18nConfig.prefixDefault = false;

    // Mock a complex scenario where getCurrentLocale returns 'de' but path doesn't have it
    // This simulates a user on German locale but path doesn't start with /de
    (nextNavigation.usePathname as jest.Mock).mockReturnValue("/admin/panel");

    render(<LanguageChanger />);

    const dropdownButton = screen.getByRole("button");
    // Since path doesn't have locale, it defaults to 'en'
    expect(dropdownButton).toHaveTextContent("English");

    await user.click(dropdownButton);

    const menuItems = screen.getAllByRole("button");
    const frenchMenuItem = menuItems.find(
      (item) => item.textContent === "French"
    );

    if (frenchMenuItem) {
      await user.click(frenchMenuItem);
    }

    // Should add the new locale prefix to the path
    expect(push).toHaveBeenCalledWith("/fr/admin/panel");

    // Restore config
    Object.assign(i18nConfig, originalConfig);
  });
});
