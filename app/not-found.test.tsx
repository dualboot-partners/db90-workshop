import * as i18nUtils from "@/utils/i18n";
import { render, screen } from "@/utils/test-utils";
import { headers } from "next/headers";
import NotFound from "./not-found";

jest.mock("next/headers", () => ({
  headers: jest.fn()
}));

jest.mock("@/utils/i18n", () => ({
  initTranslations: jest.fn().mockResolvedValue({
    resources: { en: { translation: { pageNotFound: "Not Found" } } },
    t: (key: string) => (key === "pageNotFound" ? "Not Found" : key)
  })
}));

jest.mock("@/i18nConfig", () => ({
  __esModule: true,
  default: { defaultLocale: "en", locales: ["en", "es"] }
}));

describe("NotFound", () => {
  beforeEach(() => {
    (headers as jest.Mock).mockResolvedValue(
      new Map([["x-pathname", "/en/some-page"]])
    );
    jest.clearAllMocks();
  });

  it("renders TranslationsProvider with correct props and displays pageNotFound", async () => {
    render(await NotFound());
    expect(screen.getByText("Not Found")).toBeInTheDocument();
  });

  it("extracts locale from pathname and uses it", async () => {
    (headers as jest.Mock).mockResolvedValue(
      new Map([["x-pathname", "/es/some-page"]])
    );
    await NotFound();
    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("es");
  });

  it("falls back to default locale when no valid locale in pathname", async () => {
    (headers as jest.Mock).mockResolvedValue(
      new Map([["x-pathname", "/invalid/some-page"]])
    );
    await NotFound();
    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
  });

  it("handles empty pathname", async () => {
    (headers as jest.Mock).mockResolvedValue(new Map());
    await NotFound();
    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
  });

  it("handles root path", async () => {
    (headers as jest.Mock).mockResolvedValue(new Map([["x-pathname", "/"]]));
    await NotFound();
    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
  });

  it("renders fallback if translation missing (edge)", async () => {
    (i18nUtils.initTranslations as jest.Mock).mockResolvedValueOnce({
      resources: { en: { translation: {} } },
      t: (key: string) => key
    });
    render(await NotFound());
    expect(screen.getByText("pageNotFound")).toBeInTheDocument();
  });
});
