import { getCategoryImageMap } from "@/lib/cms/categories";
import { getMattressCategoriesForSite, getProductsForSite } from "@/lib/cms/products";
import MattressesClient from "./MattressesClient";

export { mattressesMetadata as metadata } from "@/lib/seo/pages";

export default async function MattressesPage() {
  const [products, categories, categoryImages] = await Promise.all([
    getProductsForSite(),
    getMattressCategoriesForSite(),
    getCategoryImageMap(),
  ]);
  return (
    <MattressesClient
      products={products}
      mattressCategories={categories}
      categoryImages={categoryImages}
    />
  );
}
