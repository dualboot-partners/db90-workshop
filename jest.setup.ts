import "@testing-library/jest-dom";
import "whatwg-fetch";

if (!global.Request) {
  global.Request = class Request {
    constructor(url: string | Request, init?: RequestInit) {
      void init; // Intentionally unused
      this.url = typeof url === "string" ? url : url.url;
    }
    url: string;
  } as typeof Request;
}

if (!global.Response) {
  global.Response = class Response {
    constructor(body?: BodyInit, init?: ResponseInit) {
      void body; // Intentionally unused
      this.status = init?.status || 200;
    }
    status: number;
    json() {
      return Promise.resolve({});
    }
    text() {
      return Promise.resolve("");
    }
  } as typeof Response;
}

// Mock coupon server actions used by CartContext
jest.mock("@/server-actions/couponActions", () => ({
  applyCoupon: jest.fn().mockResolvedValue({
    data: { success: true, data: null }
  }),
  calculateCartPricingAction: jest.fn().mockResolvedValue({
    data: {
      success: true,
      data: {
        items: [],
        originalSubtotal: 0,
        productDiscountTotal: 0,
        couponDiscountTotal: 0,
        total: 0,
        totalSavings: 0,
        couponCode: null,
        hasProductDiscountWins: false
      }
    }
  })
}));

// Mock Next.js 15 App Router navigation
jest.mock("next/navigation", () => ({
  useRouter: jest.fn(() => ({
    push: jest.fn(),
    replace: jest.fn(),
    back: jest.fn(),
    forward: jest.fn(),
    refresh: jest.fn(),
    prefetch: jest.fn()
  })),
  useParams: jest.fn(() => ({
    locale: "en"
  })),
  useSearchParams: jest.fn(() => new URLSearchParams()),
  usePathname: jest.fn(() => "/"),
  useSelectedLayoutSegment: jest.fn(() => null),
  useSelectedLayoutSegments: jest.fn(() => []),
  redirect: jest.fn()
}));

// Mock react-i18next
jest.mock("react-i18next", () => ({
  useTranslation: () => ({
    t: (key: string) => key,
    i18n: { language: "en" }
  }),
  Trans: ({ children }: { children: React.ReactNode }) => children,
  I18nextProvider: ({ children }: { children: React.ReactNode }) => children,
  // Add additional exports that might be used
  withTranslation: () => (Component: React.ComponentType) => Component,
  useSSR: () => ({ language: "en" })
}));

// Mock next-themes
jest.mock("next-themes", () => ({
  ThemeProvider: ({
    children
  }: {
    children: React.ReactNode;
    [key: string]: unknown;
  }) => children,
  useTheme: () => ({ theme: "light", setTheme: jest.fn() })
}));

// Mock i18n.mjs module
const i18nMock = {
  __esModule: true,
  default: {
    changeLanguage: jest.fn().mockResolvedValue(undefined),
    addResourceBundle: jest.fn(),
    language: "en",
    use: jest.fn(),
    init: jest.fn().mockResolvedValue(undefined),
    t: jest.fn((key: string) => key),
    getResourceBundle: jest.fn(),
    getFixedT: jest.fn(),
    services: {
      resourceStore: {
        data: {}
      }
    }
  },
  initTranslations: jest.fn().mockResolvedValue({
    i18n: {
      language: "en",
      t: (key: string) => key
    },
    resources: {},
    t: (key: string) => key
  }),
  getCurrentLocale: jest.fn((pathname: string | null) => {
    const config = jest.requireMock<{ default: { defaultLocale: string; locales: string[] } }>("@/i18nConfig").default;
    if (!pathname) return config.defaultLocale;
    for (const locale of config.locales) {
      if (pathname.startsWith(`/${locale}/`) || pathname === `/${locale}`) {
        return locale;
      }
    }
    return config.defaultLocale;
  })
};

// Mock both paths that might be used
jest.mock("@/utils/i18n", () => i18nMock);
jest.mock("./utils/i18n", () => i18nMock);

// Mock i18nConfig
jest.mock("@/i18nConfig", () => ({
  __esModule: true,
  default: {
    defaultLocale: "en",
    singleLocale: false,
    prefixDefault: true,
    locales: ["en", "es"]
  }
}));

// Browser API mocks
const intersectionObserverMock = () => ({
  observe: jest.fn(),
  disconnect: jest.fn(),
  unobserve: jest.fn()
});

window.IntersectionObserver = jest
  .fn()
  .mockImplementation(intersectionObserverMock);

global.ResizeObserver = class {
  observe() {}
  unobserve() {}
  disconnect() {}
};

// File API mocks for uploads
global.File = class MockFile extends Blob {
  name: string;
  lastModified: number;
  webkitRelativePath = "";

  constructor(
    bits: BlobPart[],
    filename: string,
    options: FilePropertyBag = {}
  ) {
    super(bits, options);
    this.name = filename;
    this.lastModified = Date.now();
  }
} as unknown as typeof File;

/* import * as nextRouter from "next/router";
nextRouter.useRouter = jest.fn();

nextRouter.useRouter.mockImplementation(() => ({
  push: jest.fn(),
  pathname: "",
  asPath: "",
})); */

/* jest.mock("next-auth/jwt", () => {
  return {
    getToken: jest.fn(),
  };
}); */

// Mock console.error globally to prevent error logs in tests
const originalConsoleError = console.error;
beforeAll(() => {
  console.error = jest.fn();
});

afterAll(() => {
  console.error = originalConsoleError;
});
