import { absoluteUrl, seoDefaults } from "@/lib/seo/config";

/**
 * Next.js Metadata for public marketing pages.
 */
export function buildPageMetadata({
  title,
  description,
  path = "/",
  keywords = [],
  imagePath = seoDefaults.defaultImagePath,
  noIndex = false,
  type = "website",
}) {
  const url = absoluteUrl(path);
  const image = absoluteUrl(imagePath);
  const fullTitle = title.includes(seoDefaults.siteName) ? title : title;
  const keywordList = [...new Set([...seoDefaults.defaultKeywords, ...keywords])].slice(0, 24);

  return {
    title: fullTitle,
    description,
    keywords: keywordList,
    alternates: { canonical: url },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true, googleBot: { index: true, follow: true } },
    openGraph: {
      type,
      locale: seoDefaults.locale,
      url,
      siteName: seoDefaults.siteName,
      title: fullTitle,
      description,
      images: [{ url: image, width: 1200, height: 630, alt: seoDefaults.siteName }],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [image],
    },
  };
}

/** Fix double site name when using root template. */
export function pageTitle(shortTitle) {
  return shortTitle;
}
