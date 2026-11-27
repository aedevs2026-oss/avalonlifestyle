import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { getProductBySlugForSite, getProductsForSite } from "@/lib/cms/products";
import { products as staticProducts, sofaCatalog } from "@/lib/products";
import { breadcrumbJsonLd, productJsonLd } from "@/lib/seo/jsonLd";
import { productMetadata } from "@/lib/seo/pages";
import ProductDetailClient from "./ProductDetailClient";

export function generateStaticParams() {
  return [...staticProducts, ...sofaCatalog].map((product) => ({ slug: product.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const product = await getProductBySlugForSite(slug);
  return productMetadata(product);
}

export default async function ProductPage({ params }) {
  const { slug } = await params;
  const [product, catalog] = await Promise.all([
    getProductBySlugForSite(slug),
    getProductsForSite(),
  ]);
  if (!product) notFound();
  const schema = [
    productJsonLd(product),
    breadcrumbJsonLd([
      { name: "Home", path: "/" },
      { name: product.type === "Sofa" ? "Furniture" : "Mattresses", path: product.type === "Sofa" ? "/furniture" : "/mattresses" },
      { name: product.name, path: `/products/${slug}` },
    ]),
  ];

  return (
    <>
      <JsonLd data={schema} />
      <ProductDetailClient
        key={slug}
        slug={slug}
        initialProduct={product}
        catalogProducts={catalog}
      />
    </>
  );
}
