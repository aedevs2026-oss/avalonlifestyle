import { createAdminClient } from "@/lib/supabase/admin";
import { dealers as staticDealers } from "@/lib/products";
import { findNearestDealers, formatDistance } from "@/lib/geo";
import { extractCityFromQuestion } from "@/lib/ai/dealerSearch";
import { filterDealersByPlace, isValidPlaceName, normalizePlaceName } from "@/lib/data/dealerPlaceMatch";

function mapDbDealer(row) {
  return {
    id: row.legacy_id ?? row.id,
    dbId: row.id,
    dealerCode: row.dealer_code,
    name: row.name,
    contactPerson: row.contact_person,
    address: row.address,
    city: row.city,
    district: row.district,
    state: row.state,
    pincode: row.pincode,
    lat: row.lat,
    lng: row.lng,
    phone: row.phone,
    whatsapp: row.whatsapp,
    email: row.email,
    hoursWeek: row.hours_week,
    hoursSun: row.hours_sun,
    mapsUrl: row.maps_url,
    dealerType: row.dealer_type,
  };
}

/** Dealers for maps, contact suggestions, and find-a-dealer (DB with static fallback). */
export async function getActiveDealers() {
  const admin = createAdminClient();
  if (!admin) {
    return staticDealers;
  }

  const { data, error } = await admin
    .from("dealers")
    .select("*")
    .eq("is_active", true)
    .order("city", { ascending: true });

  if (error || !data?.length) {
    return staticDealers;
  }

  return data.map(mapDbDealer);
}

export async function getEmailSettings() {
  const admin = createAdminClient();
  const fallback = {
    provider: process.env.EMAIL_PROVIDER || "smtp",
    main_email: process.env.MAIN_CONTACT_EMAIL || "theavalonlifestyle@gmail.com",
    sales_email: "",
    dealer_notification_enabled: true,
    customer_confirmation_enabled: true,
    dealer_search_radius_km: 25,
    dealer_suggestions_count: 3,
    dealer_lead_fallback_email: process.env.DEALER_LEAD_FALLBACK_EMAIL || "",
    smtp_host: process.env.SMTP_HOST || "smtp.gmail.com",
    smtp_port: Number(process.env.SMTP_PORT) || 587,
    smtp_secure: process.env.SMTP_SECURE === "true",
    smtp_user: process.env.SMTP_USER || "",
    from_name: process.env.SMTP_FROM_NAME || "Avalon Premium Mattress",
    from_email: process.env.SMTP_FROM || process.env.MAIN_CONTACT_EMAIL || "theavalonlifestyle@gmail.com",
  };

  if (!admin) return fallback;

  const { data: emailRow } = await admin
    .from("site_settings")
    .select("value")
    .eq("key", "email")
    .maybeSingle();

  const { data: legacyContact } = await admin
    .from("site_settings")
    .select("value")
    .eq("key", "contact")
    .maybeSingle();

  return {
    ...fallback,
    ...(legacyContact?.value || {}),
    ...(emailRow?.value || {}),
  };
}

/** @deprecated use getEmailSettings */
export async function getContactSettings() {
  return getEmailSettings();
}

function toDealerSuggestion(d, distanceLabel) {
  return {
    id: d.id,
    dbId: d.dbId,
    name: d.name,
    address: d.address,
    city: d.city,
    phone: d.phone,
    email: d.email,
    distanceKm: d.distanceKm ?? null,
    distanceLabel,
  };
}

export function dealersWithDistanceLabels(dealerList, lat, lng, limit, maxRadiusKm = null) {
  return findNearestDealers(dealerList, lat, lng, limit, maxRadiusKm).map((d) =>
    toDealerSuggestion(d, formatDistance(d.distanceKm)),
  );
}

function mergePreferredDealers(dealerList, matched, preferredDealerIds, limit) {
  if (!preferredDealerIds?.length) return matched.slice(0, limit);

  const idSet = new Set(preferredDealerIds.map((x) => String(x)));
  const preferred = dealerList.filter(
    (d) => idSet.has(String(d.id)) || (d.dbId != null && idSet.has(String(d.dbId))),
  );
  const seen = new Set();
  const merged = [];
  for (const d of [...preferred, ...matched]) {
    const key = d.dbId ?? d.id;
    if (seen.has(key)) continue;
    seen.add(key);
    merged.push(d);
  }
  return merged.slice(0, limit);
}

/**
 * Nearest dealers by GPS, or by city/pincode (and optional message city) when coords are missing.
 */
export function resolveDealersForEnquiry(
  dealerList,
  {
    lat,
    lng,
    city = "",
    pincode = "",
    message = "",
    limit = 3,
    radiusKm = 25,
    preferredDealerIds = [],
  } = {},
) {
  let matched = [];

  if (lat != null && lng != null && !Number.isNaN(lat) && !Number.isNaN(lng)) {
    matched = findNearestDealers(dealerList, lat, lng, limit, radiusKm);
    matched = mergePreferredDealers(dealerList, matched, preferredDealerIds, limit);
    return matched.map((d) => toDealerSuggestion(d, formatDistance(d.distanceKm)));
  }

  let placeCity = String(city || "").trim();
  if (!isValidPlaceName(placeCity) && message) {
    const fromMessage = extractCityFromQuestion(message);
    if (fromMessage) placeCity = fromMessage;
  }

  const pin = String(pincode || "").trim();
  const isPin = /^\d{6}$/.test(pin);
  if (isValidPlaceName(placeCity) || isPin) {
    matched = filterDealersByPlace(dealerList, {
      city: placeCity,
      pincode: isPin ? pin : "",
    });
    if (!matched.length && isPin) {
      matched = dealerList.filter((d) => String(d.pincode || "").trim() === pin);
    }
    if (!matched.length && isValidPlaceName(placeCity)) {
      const norm = normalizePlaceName(placeCity).toLowerCase();
      matched = dealerList.filter((d) => String(d.city || "").toLowerCase().includes(norm));
    }
  }

  matched = mergePreferredDealers(dealerList, matched, preferredDealerIds, limit);
  const label = isValidPlaceName(placeCity) || isPin ? "Your area" : "";
  return matched.map((d) => toDealerSuggestion(d, label));
}

export function resolveDealerNotificationEmail(dealer, settings) {
  const direct = String(dealer?.email || "").trim();
  if (direct) return direct;
  const fallback = String(settings?.dealer_lead_fallback_email || "").trim();
  return fallback || null;
}
