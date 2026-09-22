import { assets } from "@/lib/assets";

/**
 * Public PDFs in `/public` — shown under Resources → Brochures & Catalogues
 * when DB brochures are missing or have no file URL.
 */
export const publicBrochureDownloads = [
  {
    title: "Avalon Product Catalogue",
    file_url: "/avalon-catalog.pdf",
    file_size_label: "12.6 MB",
    cover_image_url: assets.products.prince,
    kind: "catalogue",
    category_label: "Catalogue",
    version: "2026",
    description: "Full Avalon premium mattress catalogue with models, specs and collections.",
  },
  {
    title: "Premium Mattress Materials Guide",
    file_url: "/Avalon_Premium_Mattress_Material.pdf",
    file_size_label: "0.7 MB",
    cover_image_url: assets.mattresses.detail,
    kind: "brochure",
    category_label: "Materials",
    version: "2026",
    description: "Materials, foams and comfort layers used in Avalon mattresses.",
  },
  {
    title: "5 Year Mattress Warranty Guide",
    file_url: "/Avalon_5_Year_Mattress_Warranty_Guide.pdf",
    file_size_label: "0.7 MB",
    cover_image_url: assets.home.manufacturing,
    kind: "brochure",
    category_label: "Warranty",
    version: "2026",
    description: "Warranty coverage, terms and care for Avalon mattresses.",
  },
];

export function mapBrochureToDownloadCard(row) {
  return {
    id: row.id,
    title: row.title,
    size: row.file_size_label || row.size || "",
    image: row.cover_image_url || row.image || assets.products.prince,
    file_url: row.file_url,
    description: row.description,
    kind: row.kind,
  };
}

function hasValidFileUrl(url) {
  return Boolean(url && url !== "#" && (String(url).startsWith("/") || String(url).startsWith("http")));
}

/** Resources page download cards (DB when valid, else public PDFs). */
export function resolveResourceDownloads(dbRows) {
  if (dbRows?.length) {
    const mapped = dbRows.map((row) =>
      mapBrochureToDownloadCard({
        id: row.id,
        title: row.title,
        file_size_label: row.file_size_label,
        cover_image_url: row.cover_image_url,
        file_url: row.file_url,
        description: row.description,
        kind: row.kind,
      }),
    );
    if (mapped.every((d) => hasValidFileUrl(d.file_url))) {
      return mapped;
    }
  }
  return publicBrochureDownloads.map((b) => mapBrochureToDownloadCard(b));
}
