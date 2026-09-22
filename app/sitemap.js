import { getProductsForSite } from "@/lib/cms/products";
import { getActiveDealers } from "@/lib/data/dealers";
import { absoluteUrl } from "@/lib/seo/config";
import { cityToSlug } from "@/lib/seo/jsonLd";

const staticRoutes = [
  "/",
  "/about",
  "/mattresses",
  "/furniture",
  "/why-avalon",
  "/resources",
  "/contact",
  "/find-a-dealer",
  "/product-catalog",
  "/become-a-dealer",
  "/try-before-you-buy",
];

export default async function sitemap() {
  const [products, dealers] = await Promise.all([getProductsForSite(), getActiveDealers()]);
  const now = new Date();

  const citySlugs = [
    ...new Set((dealers || []).map((d) => d.city).filter(Boolean).map((c) => cityToSlug(c))),
  ];

  const entries = [
    ...staticRoutes.map((path) => ({
      url: absoluteUrl(path),
      lastModified: now,
      changeFrequency: path === "/" ? "weekly" : "monthly",
      priority: path === "/" ? 1 : 0.8,
    })),
    ...(products || []).map((p) => ({
      url: absoluteUrl(`/products/${p.slug}`),
      lastModified: now,
      changeFrequency: "weekly",
      priority: 0.9,
    })),
    ...citySlugs.map((slug) => ({
      url: absoluteUrl(`/find-a-dealer/${slug}`),
      lastModified: now,
      changeFrequency: "monthly",
      priority: 0.75,
    })),
  ];

  return entries;
}
