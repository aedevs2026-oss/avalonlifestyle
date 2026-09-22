import { getProductsForSite } from "@/lib/cms/products";
import ProductCatalogClient from "./ProductCatalogClient";

export { catalogMetadata as metadata } from "@/lib/seo/pages";

export default async function ProductCatalogPage() {
  const products = await getProductsForSite();
  return <ProductCatalogClient products={products} />;
}
