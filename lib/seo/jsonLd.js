import { absoluteUrl, seoDefaults } from "@/lib/seo/config";
import { siteConfig } from "@/lib/site";
import { faqItems } from "@/lib/site";

export function organizationJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: seoDefaults.siteName,
    url: absoluteUrl("/"),
    logo: absoluteUrl("/favicon.ico"),
    slogan: seoDefaults.tagline,
    email: seoDefaults.email,
    telephone: seoDefaults.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: seoDefaults.address,
      addressLocality: "Chennai",
      addressRegion: "Tamil Nadu",
      addressCountry: "IN",
    },
    sameAs: [],
    areaServed: {
      "@type": "Country",
      name: "India",
    },
  };
}

export function webSiteJsonLd() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: seoDefaults.siteName,
    url: absoluteUrl("/"),
    description: siteConfig.tagline,
    publisher: { "@type": "Organization", name: seoDefaults.siteName },
    potentialAction: {
      "@type": "SearchAction",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${absoluteUrl("/find-a-dealer")}?q={search_term_string}`,
      },
      "query-input": "required name=search_term_string",
    },
  };
}

export function faqPageJsonLd(items = faqItems) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}

export function productJsonLd(product) {
  if (!product) return null;
  const image = product.image?.startsWith("http") ? product.image : absoluteUrl(product.image || "/og-default.jpg");
  const price = product.price ?? product.sizes?.[0]?.price;
  const offer =
    price != null
      ? {
          "@type": "Offer",
          priceCurrency: "INR",
          price: String(price),
          availability: "https://schema.org/InStock",
          url: absoluteUrl(`/products/${product.slug}`),
          seller: { "@type": "Organization", name: seoDefaults.siteName },
        }
      : undefined;

  return {
    "@context": "https://schema.org",
    "@type": "Product",
    name: product.name,
    description: product.description || product.tagline,
    image: [image],
    brand: { "@type": "Brand", name: "Avalon" },
    category: product.type || "Mattress",
    sku: product.slug,
    url: absoluteUrl(`/products/${product.slug}`),
    ...(offer ? { offers: offer } : {}),
    ...(product.rating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: String(product.rating),
            reviewCount: String(product.reviews || 1),
          },
        }
      : {}),
  };
}

export function breadcrumbJsonLd(items) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: item.name,
      item: absoluteUrl(item.path),
    })),
  };
}

export function localBusinessJsonLd(dealer) {
  if (!dealer) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FurnitureStore",
    name: dealer.name,
    description: `Authorized Avalon Premium Mattress dealer in ${dealer.city}.`,
    telephone: dealer.phone,
    address: {
      "@type": "PostalAddress",
      streetAddress: dealer.address,
      addressLocality: dealer.city,
      addressRegion: dealer.state || "Tamil Nadu",
      postalCode: dealer.pincode,
      addressCountry: "IN",
    },
    ...(dealer.lat && dealer.lng
      ? {
          geo: {
            "@type": "GeoCoordinates",
            latitude: dealer.lat,
            longitude: dealer.lng,
          },
        }
      : {}),
    url: absoluteUrl(`/find-a-dealer/${cityToSlug(dealer.city)}`),
    parentOrganization: { "@type": "Organization", name: seoDefaults.siteName },
  };
}

export function dealerCityItemListJsonLd(cityName, dealers) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: `Avalon mattress dealers in ${cityName}`,
    itemListElement: dealers.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: d.name,
      url: d.mapsUrl || absoluteUrl(`/find-a-dealer/${cityToSlug(cityName)}`),
    })),
  };
}

export function cityLandingJsonLd(cityName, dealers) {
  return [
    {
      "@context": "https://schema.org",
      "@type": "WebPage",
      name: `Avalon Mattress Dealers in ${cityName}`,
      description: `Find authorized Avalon Premium Mattress showrooms and dealers in ${cityName}. Try mattresses in person with expert guidance.`,
      url: absoluteUrl(`/find-a-dealer/${cityToSlug(cityName)}`),
      isPartOf: { "@type": "WebSite", name: seoDefaults.siteName, url: absoluteUrl("/") },
    },
    dealerCityItemListJsonLd(cityName, dealers),
    ...dealers.slice(0, 8).map((d) => localBusinessJsonLd(d)).filter(Boolean),
  ];
}

export function cityToSlug(city) {
  return String(city || "")
    .toLowerCase()
    .trim()
    .replace(/\s+/g, "-")
    .replace(/[^a-z0-9-]/g, "");
}

export function resolveCityFromSlug(slug, cityNames) {
  const s = String(slug || "").toLowerCase();
  return cityNames.find((c) => cityToSlug(c) === s) || null;
}
