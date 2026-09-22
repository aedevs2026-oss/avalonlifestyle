/**
 * Renders JSON-LD for SEO / AEO (server component).
 * @param {{ data: object | object[] | null | undefined }} props
 */
export default function JsonLd({ data }) {
  if (!data) return null;
  const graphs = Array.isArray(data) ? data : [data];
  const flat = graphs.flat().filter(Boolean);
  if (!flat.length) return null;

  const payload =
    flat.length === 1
      ? flat[0]
      : {
          "@context": "https://schema.org",
          "@graph": flat.map((node) => {
            const { "@context": _c, ...rest } = node;
            return rest;
          }),
        };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(payload) }}
    />
  );
}
