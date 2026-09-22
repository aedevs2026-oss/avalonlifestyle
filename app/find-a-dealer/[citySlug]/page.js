import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { getActiveDealers } from "@/lib/data/dealers";
import { cityLandingJsonLd, cityToSlug, resolveCityFromSlug } from "@/lib/seo/jsonLd";
import { dealerCityMetadata } from "@/lib/seo/pages";

export async function generateStaticParams() {
  const dealers = await getActiveDealers();
  const cities = [...new Set(dealers.map((d) => d.city).filter(Boolean))];
  return cities.map((city) => ({ citySlug: cityToSlug(city) }));
}

export async function generateMetadata({ params }) {
  const { citySlug } = await params;
  const dealers = await getActiveDealers();
  const cities = [...new Set(dealers.map((d) => d.city).filter(Boolean))];
  const cityName = resolveCityFromSlug(citySlug, cities);
  if (!cityName) return { title: "Dealers" };
  const inCity = dealers.filter((d) => d.city === cityName);
  return dealerCityMetadata(cityName, inCity.length);
}

export default async function DealerCityPage({ params }) {
  const { citySlug } = await params;
  const dealers = await getActiveDealers();
  const cities = [...new Set(dealers.map((d) => d.city).filter(Boolean))];
  const cityName = resolveCityFromSlug(citySlug, cities);
  if (!cityName) notFound();

  const inCity = dealers.filter((d) => d.city === cityName);

  return (
    <main className="section-padding bg-white">
      <JsonLd data={cityLandingJsonLd(cityName, inCity)} />
      <div className="container-avalon max-w-3xl">
        <nav className="mb-6 text-sm text-gray-500">
          <Link href="/" className="hover:text-avalon-red">Home</Link>
          <span className="mx-2">/</span>
          <Link href="/find-a-dealer" className="hover:text-avalon-red">Find a Dealer</Link>
          <span className="mx-2">/</span>
          <span className="text-avalon-black">{cityName}</span>
        </nav>

        <h1 className="font-display text-3xl font-semibold text-avalon-navy md:text-4xl">
          Avalon Mattress Dealers in {cityName}
        </h1>
        <p className="mt-4 text-lg text-gray-600 leading-relaxed">
          Shop authorized Avalon Premium Mattress showrooms in {cityName}. Try Prince, King, Celeste and our full
          catalogue in person — pocket spring, memory foam and gel comfort with up to 10-year warranty and expert
          guidance from local dealers.
        </p>

        {inCity.length ? (
          <ul className="mt-10 space-y-6">
            {inCity.map((d) => (
              <li
                key={d.id}
                className="rounded-xl border border-avalon-border bg-avalon-soft p-6"
                itemScope
                itemType="https://schema.org/FurnitureStore"
              >
                <h2 className="text-xl font-semibold text-avalon-black" itemProp="name">{d.name}</h2>
                <p className="mt-2 text-gray-600" itemProp="address">
                  {d.address}
                </p>
                {d.phone ? (
                  <p className="mt-2">
                    <a href={`tel:${d.phone.replace(/\s/g, "")}`} className="font-medium text-avalon-red" itemProp="telephone">
                      {d.phone}
                    </a>
                  </p>
                ) : null}
                {d.mapsUrl ? (
                  <p className="mt-3">
                    <a
                      href={d.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-sm font-semibold text-avalon-navy underline"
                    >
                      Get directions
                    </a>
                  </p>
                ) : null}
              </li>
            ))}
          </ul>
        ) : (
          <p className="mt-8 text-gray-600">
            We are expanding our dealer network in {cityName}. Please check back soon or{" "}
            <Link href="/contact" className="text-avalon-red font-medium">contact us</Link> for assistance.
          </p>
        )}

        <p className="mt-10">
          <Link href="/find-a-dealer" className="btn-primary inline-flex">
            View all dealers on map
          </Link>
        </p>

        <section className="mt-12 border-t border-avalon-border pt-8 text-sm text-gray-500">
          <h2 className="font-semibold text-avalon-black">Also explore</h2>
          <ul className="mt-3 list-disc pl-5 space-y-1">
            <li>
              <Link href="/mattresses" className="text-avalon-red hover:underline">Avalon mattresses</Link>
            </li>
            <li>
              <Link href="/product-catalog" className="text-avalon-red hover:underline">Product catalogue</Link>
            </li>
            <li>
              <Link href="/try-before-you-buy" className="text-avalon-red hover:underline">Try before you buy</Link>
            </li>
          </ul>
        </section>
      </div>
    </main>
  );
}
