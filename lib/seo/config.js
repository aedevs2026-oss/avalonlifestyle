import { siteConfig } from "@/lib/site";

/** Canonical site origin (no trailing slash). */
export function getSiteUrl() {
  const fromEnv = process.env.NEXT_PUBLIC_SITE_URL || process.env.SITE_URL;
  if (fromEnv) return fromEnv.replace(/\/$/, "");
  return "https://avalonmattress.in";
}

export const seoDefaults = {
  siteName: siteConfig.name,
  tagline: siteConfig.tagline,
  locale: "en_IN",
  defaultImagePath: "/assets/home/hero.webp",
  twitterHandle: "@avalonmattress",
  phone: siteConfig.phone,
  email: siteConfig.email,
  address: siteConfig.address,
  /** Core topics for mattresses + local intent (AEO / GEO). */
  defaultKeywords: [
    "Avalon Premium Mattress",
    "Avalon mattress",
    "premium mattress India",
    "pocket spring mattress",
    "memory foam mattress",
    "gel memory foam mattress",
    "mattress Tamil Nadu",
    "mattress Chennai",
    "mattress dealer near me",
    "authorized Avalon dealer",
    "10 year warranty mattress",
    "Euro Top mattress",
    "sofa and mattress store Chennai",
    "premium sofa Chennai",
    "luxury sofa Tamil Nadu",
    "Avalon lifestyle furniture",
    "mattress showroom Velapanchavadi",
    "mattress shop Chennai",
    "mattress showroom near Poonamallee",
    "sofa showroom Chennai",
    "orthopedic mattress Chennai",
    "best mattress for back support India",
    "king size mattress Chennai",
    "queen size mattress Chennai",
    "mattress with warranty India",
    "premium bedroom furniture Chennai",
    "authorized mattress dealer Chennai",
    "Avalon mattress dealer Tamil Nadu",
  ],
};

export function absoluteUrl(path = "/") {
  const base = getSiteUrl();
  if (!path || path === "/") return base;
  return `${base}${path.startsWith("/") ? path : `/${path}`}`;
}
