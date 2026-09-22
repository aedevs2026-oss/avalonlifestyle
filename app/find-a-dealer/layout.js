import JsonLd from "@/components/seo/JsonLd";
import { getActiveDealers } from "@/lib/data/dealers";
import { absoluteUrl } from "@/lib/seo/config";
import { localBusinessJsonLd } from "@/lib/seo/jsonLd";

export default async function FindDealerLayout({ children }) {
  const dealers = await getActiveDealers();
  const itemList = {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Avalon authorized mattress dealers",
    url: absoluteUrl("/find-a-dealer"),
    itemListElement: dealers.map((d, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: `${d.name} — ${d.city}`,
      url: absoluteUrl(`/find-a-dealer/${d.city?.toLowerCase().replace(/\s+/g, "-")}`),
    })),
  };

  return (
    <>
      <JsonLd data={[itemList, ...dealers.slice(0, 12).map((d) => localBusinessJsonLd(d)).filter(Boolean)]} />
      {children}
    </>
  );
}
