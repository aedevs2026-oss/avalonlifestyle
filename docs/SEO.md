# SEO, AEO & local (GEO) — Avalon site

## What is implemented

- **Central metadata** (`lib/seo/metadata.js`, `lib/seo/pages.js`): titles, descriptions, keywords, canonical URLs, Open Graph, Twitter cards on all main pages.
- **JSON-LD** (`lib/seo/jsonLd.js`, `components/seo/JsonLd.js`):
  - Organization + WebSite + FAQ (global, in root layout)
  - Product + BreadcrumbList (each `/products/[slug]`)
  - LocalBusiness + ItemList (find-a-dealer + city pages)
- **Sitemap** (`app/sitemap.js`): static pages, all products, each dealer city URL.
- **Robots** (`app/robots.js`): allows public site; blocks `/admin` and `/api`.
- **City landing pages** (`/find-a-dealer/[citySlug]`): local SEO for Chennai, Dharmapuri, Coimbatore, etc.

## Environment

```env
NEXT_PUBLIC_SITE_URL=https://avalonmattress.in
```

Use your production domain (also set on Vercel). `metadataBase` and canonicals depend on this.

## Per-product SEO (Admin)

Edit **SEO title** and **SEO description** on each product in Admin → Products. These override defaults on product pages.

## Per-dealer GEO

Dealers come from Supabase `dealers` (or static fallback). Each active city gets a sitemap entry and a landing page when you add dealers in Admin → Dealers.

## Ask Avalon (AEO)

The chat bot uses the same product/dealer knowledge. City pages and FAQ schema help answer engines cite consistent facts.

## Checklist after deploy

1. Submit `https://your-domain/sitemap.xml` in Google Search Console.
2. Validate rich results: [Google Rich Results Test](https://search.google.com/test/rich-results).
3. Confirm `NEXT_PUBLIC_SITE_URL` matches the live domain.
4. Add a dedicated **1200×630** `public/og-default.jpg` optional (fallback uses home hero path).
