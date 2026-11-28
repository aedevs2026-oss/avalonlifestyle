import { buildPageMetadata, pageTitle } from "@/lib/seo/metadata";
import { cityToSlug } from "@/lib/seo/jsonLd";

const mattressKw = [
  "buy mattress online India",
  "mattress showroom",
  "Prince mattress",
  "King mattress",
  "orthopedic mattress",
];

const localKw = [
  "mattress dealer Tamil Nadu",
  "Avalon dealer locator",
  "mattress shop near me",
];

export const homeMetadata = buildPageMetadata({
  title: pageTitle("Premium Mattresses, Sofas & Furniture in Chennai"),
  description:
    "Discover Avalon Lifestyle in Chennai: premium mattresses, sofas and thoughtfully designed furniture. Explore pocket spring, memory foam and gel mattresses, sofa collections and authorized dealer locations across Tamil Nadu.",
  path: "/",
  keywords: [...mattressKw, ...localKw, "premium sofa Chennai", "sofa showroom Chennai", "mattress showroom Chennai", "Avalon lifestyle furniture", "mattress Velapanchavadi", "sofa shop near Poonamallee", "king size mattress Chennai", "orthopedic mattress Chennai"],
});

export const mattressesMetadata = buildPageMetadata({
  title: pageTitle("Mattresses"),
  description:
    "Explore Avalon mattresses: Prince, King, Celeste and more. Pocket spring, memory foam, gel foam and Euro Top models with expert support and 10-year warranty.",
  path: "/mattresses",
  keywords: mattressKw,
});

export const findDealerMetadata = buildPageMetadata({
  title: pageTitle("Find a Dealer"),
  description:
    "Locate authorized Avalon Premium Mattress dealers and showrooms in Chennai, Coimbatore, Dharmapuri, Salem, Erode, Kanchipuram and across Tamil Nadu. Experience mattresses in person.",
  path: "/find-a-dealer",
  keywords: [...localKw, "Chennai mattress store", "Dharmapuri mattress dealer", "Coimbatore mattress shop"],
});

export function dealerCityMetadata(cityName, dealerCount) {
  return buildPageMetadata({
    title: pageTitle(`Mattress Dealers in ${cityName}`),
    description: `Find ${dealerCount || "authorized"} Avalon Premium Mattress dealer${dealerCount === 1 ? "" : "s"} in ${cityName}. Visit a showroom to try Prince, King and our full range with local expert guidance.`,
    path: `/find-a-dealer/${cityToSlug(cityName)}`,
    keywords: [
      `Avalon mattress ${cityName}`,
      `mattress dealer ${cityName}`,
      `mattress shop ${cityName}`,
      `premium mattress ${cityName}`,
    ],
  });
}

export const aboutMetadata = buildPageMetadata({
  title: pageTitle("About Avalon"),
  description:
    "Learn about Avalon Premium Mattress — Indian craftsmanship, sleep science, and thoughtfully designed mattresses for deeper rest.",
  path: "/about",
});

export const contactMetadata = buildPageMetadata({
  title: pageTitle("Contact Us"),
  description: `Contact Avalon Premium Mattress. Call ${"99406 58449"} or visit our Chennai office. Support for product questions, warranty and dealer enquiries.`,
  path: "/contact",
});

export const resourcesMetadata = buildPageMetadata({
  title: pageTitle("Resources & FAQ"),
  description:
    "Mattress care, warranty information, FAQs and downloads for Avalon Premium Mattress owners and shoppers.",
  path: "/resources",
});

export const whyAvalonMetadata = buildPageMetadata({
  title: pageTitle("Why Avalon"),
  description:
    "Why choose Avalon? Premium materials, pocket spring technology, warranty protection, and a trusted dealer network across South India.",
  path: "/why-avalon",
});

export const catalogMetadata = buildPageMetadata({
  title: pageTitle("Product Catalogue"),
  description: "Browse the full Avalon Premium Mattress product catalogue with specifications, prices and collections.",
  path: "/product-catalog",
});

export const furnitureMetadata = buildPageMetadata({
  title: pageTitle("Furniture"),
  description: "Avalon lifestyle furniture — beds and sofas designed to complement premium sleep solutions.",
  path: "/furniture",
});

export const becomeDealerMetadata = buildPageMetadata({
  title: pageTitle("Become a Dealer"),
  description: "Partner with Avalon Premium Mattress. Apply to become an authorized dealer in your city.",
  path: "/become-a-dealer",
});

export const tryBeforeMetadata = buildPageMetadata({
  title: pageTitle("Try Before You Buy"),
  description: "Book an in-store trial of Avalon mattresses at a dealer near you.",
  path: "/try-before-you-buy",
});

export function productMetadata(product) {
  if (!product) {
    return buildPageMetadata({
      title: pageTitle("Product Not Found"),
      description: "This product could not be found.",
      path: "/mattresses",
      noIndex: true,
    });
  }
  return buildPageMetadata({
    title: pageTitle(product._seoTitle || `${product.name} Mattress`),
    description:
      product._seoDescription ||
      `${product.name} — ${product.tagline || product.description}`.slice(0, 160),
    path: `/products/${product.slug}`,
    keywords: [
      `${product.name} mattress`,
      `${product.name} Avalon`,
      product.type,
      "Avalon mattress price",
    ],
    imagePath: product.image || "/og-default.jpg",
    type: "website",
  });
}
