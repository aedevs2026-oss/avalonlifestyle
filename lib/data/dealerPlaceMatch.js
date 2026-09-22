const PLACE_ALIASES = {
  dharampuri: "dharmapuri",
  dharmpuri: "dharmapuri",
  dharampur: "dharmapuri",
  dharampuir: "dharmapuri",
};

const PLACE_STOP_WORDS = new Set([
  "find",
  "show",
  "get",
  "search",
  "locate",
  "list",
  "nearest",
  "buy",
  "where",
  "a",
  "an",
  "the",
  "my",
]);

export function normalizePlaceName(place) {
  const raw = String(place || "").replace(/\s+/g, " ").trim();
  if (!raw) return "";
  const key = raw.toLowerCase().replace(/[^a-z]/g, "");
  if (PLACE_ALIASES[key]) return PLACE_ALIASES[key];
  const first = raw.split(/\s+/)[0]?.toLowerCase();
  if (PLACE_STOP_WORDS.has(first) && raw.split(/\s+/).length <= 2) return "";
  return raw;
}

export function isValidPlaceName(place) {
  const n = normalizePlaceName(place);
  if (!n || n.length < 3) return false;
  const first = n.toLowerCase().split(/\s+/)[0];
  if (PLACE_STOP_WORDS.has(first)) return false;
  return true;
}

/** Filter in-memory dealer list by pincode and/or city/district/address/name. */
export function filterDealersByPlace(dealerList, { city, pincode } = {}) {
  if (!Array.isArray(dealerList)) return [];

  const pin = String(pincode || "").trim();
  let list = dealerList;
  if (pin) {
    list = list.filter((d) => String(d.pincode || "").trim() === pin);
  }

  const place = normalizePlaceName(city || "");
  if (!isValidPlaceName(place)) {
    return pin ? list : [];
  }

  const norm = place.toLowerCase();
  return list.filter((d) => {
    const hay = [d.city, d.district, d.address, d.name].map((x) =>
      String(x || "").toLowerCase(),
    );
    return hay.some((h) => h.includes(norm));
  });
}
