import * as i18nUtils from "@/utils/i18n";
import { render, screen } from "@/utils/test-utils";
import { headers } from "next/headers";
import LocalizedNotFound from "./not-found";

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

describe("LocalizedNotFound", () => {
  beforeEach(() => {
    (headers as jest.Mock).mockResolvedValue(new Map([["x-locale", "en"]]));
    jest.clearAllMocks();
  });

  it("renders TranslationsProvider with correct props and displays pageNotFound", async () => {
    render(await LocalizedNotFound());
    expect(screen.getByText("Not Found")).toBeInTheDocument();
  });

  it("uses locale from x-locale header", async () => {
    (headers as jest.Mock).mockResolvedValue(new Map([["x-locale", "es"]]));
    await LocalizedNotFound();
    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("es");
  });

  it("falls back to default locale when x-locale header is missing", async () => {
    (headers as jest.Mock).mockResolvedValue(new Map());
    await LocalizedNotFound();
    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("en");
  });

  it("renders fallback if translation missing (edge)", async () => {
    (i18nUtils.initTranslations as jest.Mock).mockResolvedValueOnce({
      resources: { en: { translation: {} } },
      t: (key: string) => key
    });
    render(await LocalizedNotFound());
    expect(screen.getByText("pageNotFound")).toBeInTheDocument();
  });
});
