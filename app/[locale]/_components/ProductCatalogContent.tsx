import ProductCard from "@/components/ProductCard/ProductCard";
import { PageContainer, PageHeader } from "@/components/shared";
import type { Product } from "@prisma/client";

interface ProductCatalogContentProps {
  products: Product[];
  catalogTitle: string;
  catalogTagline: string;
}

const ProductCatalogContent = ({
  products,
  catalogTitle,
  catalogTagline
}: Readonly<ProductCatalogContentProps>): React.ReactElement => {
  return (
    <PageContainer>
      <PageHeader title={catalogTitle} subtitle={catalogTagline} size="large" />
      <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </PageContainer>
  );
};

export default ProductCatalogContent;
