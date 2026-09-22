import { Playfair_Display, DM_Sans } from "next/font/google";
import "./globals.css";
import "./mobile-tablet.css";
import SiteChrome from "@/components/layout/SiteChrome";
import JsonLd from "@/components/seo/JsonLd";
import { absoluteUrl, seoDefaults } from "@/lib/seo/config";
import { faqPageJsonLd, organizationJsonLd, webSiteJsonLd } from "@/lib/seo/jsonLd";

const playfair = Playfair_Display({
  variable: "--font-playfair",
  subsets: ["latin"],
  display: "swap",
});

const dmSans = DM_Sans({
  variable: "--font-dm-sans",
  subsets: ["latin"],
  display: "swap",
});

export const metadata = {
  metadataBase: new URL(absoluteUrl("/")),
  title: {
    default: `${seoDefaults.siteName} | ${seoDefaults.tagline}`,
    template: `%s | ${seoDefaults.siteName}`,
  },
  description:
    "Avalon Premium Mattress — pocket spring, memory foam and gel mattresses with up to 10-year warranty. Find authorized dealers across Tamil Nadu and India.",
  keywords: seoDefaults.defaultKeywords,
  applicationName: seoDefaults.siteName,
  authors: [{ name: seoDefaults.siteName }],
  creator: seoDefaults.siteName,
  formatDetection: { telephone: true, email: true },
  openGraph: {
    type: "website",
    locale: seoDefaults.locale,
    siteName: seoDefaults.siteName,
  },
  twitter: {
    card: "summary_large_image",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en-IN"
      data-scroll-behavior="smooth"
      className={`${playfair.variable} ${dmSans.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-white text-avalon-black">
        <JsonLd data={[organizationJsonLd(), webSiteJsonLd(), faqPageJsonLd()]} />
        <SiteChrome>{children}</SiteChrome>
      </body>
    </html>
  );
}
