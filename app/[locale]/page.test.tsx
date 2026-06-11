import * as i18nUtils from "@/utils/i18n";
import { render, screen } from "@/utils/test-utils";
import HomePage from "./page";

// Mock dependencies
jest.mock("@/services/productService", () => ({
  getAllProducts: jest.fn().mockResolvedValue([
    {
      id: "1",
      name: "Product 1",
      description: "Description 1",
      originalPrice: 100,
      discountPercent: null,
      imageUrl: "/images/product1.jpg",
      createdAt: new Date("2024-01-01"),
      updatedAt: new Date("2024-01-01")
    },
    {
      id: "2",
      name: "Product 2",
      description: "Description 2",
      originalPrice: 200,
      discountPercent: null,
      imageUrl: "/images/product2.jpg",
      createdAt: new Date("2024-01-02"),
      updatedAt: new Date("2024-01-02")
    }
  ])
}));

jest.mock("@/app/[locale]/_components/ProductCatalogContent", () => {
  return function ProductCatalogContent({
    products,
    catalogTitle,
    catalogTagline
  }: {
    products: Array<{ id: string; name: string }>;
    catalogTitle: string;
    catalogTagline: string;
  }) {
    return (
      <div data-testid="product-catalog-content">
        <h1>{catalogTitle}</h1>
        <p>{catalogTagline}</p>
        <div data-testid="products-list">
          {products.map((product) => (
            <div key={product.id} data-testid="product-item">
              {product.name}
            </div>
          ))}
        </div>
      </div>
    );
  };
});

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
          catalogTitle: "Test App Title",
          catalogTagline: "Test page introduction"
        }
      }
    },
    t: (key: string) => {
      const translations: Record<string, string> = {
        catalogTitle: "Test App Title",
        catalogTagline: "Test page introduction"
      };
      return translations[key] || key;
    }
  })
}));

describe("HomePage", () => {
  beforeEach(() => {
    jest.clearAllMocks();
  });

  it("renders ProductCatalogContent with products", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByTestId("product-catalog-content")).toBeInTheDocument();
    expect(screen.getByTestId("products-list")).toBeInTheDocument();

    const productItems = screen.getAllByTestId("product-item");
    expect(productItems).toHaveLength(2);
    expect(screen.getByText("Product 1")).toBeInTheDocument();
    expect(screen.getByText("Product 2")).toBeInTheDocument();
  });

  it("calls initTranslations with provided locale", async () => {
    const props = { params: Promise.resolve({ locale: "es" }) };

    await HomePage(props);

    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("es");
  });

  it("passes translated catalog title to ProductCatalogContent", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByText("Test App Title")).toBeInTheDocument();
  });

  it("passes translated catalog tagline to ProductCatalogContent", async () => {
    const props = { params: Promise.resolve({ locale: "en" }) };

    const PageElement = await HomePage(props);
    render(PageElement);

    expect(screen.getByText("Test page introduction")).toBeInTheDocument();
  });

  it("handles different locales correctly", async () => {
    const props = { params: Promise.resolve({ locale: "fr" }) };

    await HomePage(props);

    expect(i18nUtils.initTranslations).toHaveBeenCalledWith("fr");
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
});
