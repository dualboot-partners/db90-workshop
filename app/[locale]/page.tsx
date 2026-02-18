import ProductCatalogContent from "@/app/[locale]/_components/ProductCatalogContent";
import { getAllProducts } from "@/services/productService";
import { initTranslations } from "@/utils/i18n";

interface HomePageProps {
  params: Promise<{ locale: string }>;
}

const HomePage = async (props: HomePageProps): Promise<React.ReactElement> => {
  const { locale } = await props.params;
  const { t } = await initTranslations(locale);
  const products = await getAllProducts();

  return (
    <ProductCatalogContent
      products={products}
      catalogTitle={t("catalogTitle")}
      catalogTagline={t("catalogTagline")}
    />
  );
};

export default HomePage;
