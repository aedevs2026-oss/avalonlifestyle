import { createAdminClient } from "@/lib/supabase/admin";
import { resolveResourceDownloads } from "@/lib/resources/brochureDownloads";

export async function getResourceDownloads() {
  const admin = createAdminClient();
  if (!admin) {
    return resolveResourceDownloads(null);
  }

  const { data, error } = await admin
    .from("brochures")
    .select("*")
    .eq("is_published", true)
    .order("sort_order", { ascending: true });

  if (error) {
    console.error("[getResourceDownloads]", error);
    return resolveResourceDownloads(null);
  }

  return resolveResourceDownloads(data);
}
