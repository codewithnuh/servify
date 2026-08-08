export type SortOption =
  | "rating"
  | "reviews"
  | "price_asc"
  | "price_desc"
  | "experience"
  | "newest";

/** Mirrors the URL search params of /search so filters round-trip cleanly. */
export interface SearchParams {
  q: string;
  category: string;
  city: string;
  area: string;
  minRating: number;
  priceMin: number | null;
  priceMax: number | null;
  verified: boolean;
  featured: boolean;
  emergency: boolean;
  sort: SortOption;
  page: number;
}

export const DEFAULT_SEARCH_PARAMS: SearchParams = {
  q: "",
  category: "",
  city: "",
  area: "",
  minRating: 0,
  priceMin: null,
  priceMax: null,
  verified: false,
  featured: false,
  emergency: false,
  sort: "rating",
  page: 1,
};

const SORT_VALUES: SortOption[] = [
  "rating",
  "reviews",
  "price_asc",
  "price_desc",
  "experience",
  "newest",
];

/**
 * Parse raw URLSearchParams into a typed, validated SearchParams object.
 * Unknown values fall back to defaults so the URL can never crash the page.
 */
export function parseSearchParams(
  sp: URLSearchParams | Record<string, string | string[] | undefined>,
): SearchParams {
  const get = (key: string) => {
    if (sp instanceof URLSearchParams) return sp.get(key) ?? "";
    const v = sp[key];
    return Array.isArray(v) ? (v[0] ?? "") : (v ?? "");
  };

  const sort = get("sort") as SortOption;
  const page = Number.parseInt(get("page"), 10);

  return {
    q: get("q").trim(),
    category: get("category").trim(),
    city: get("city").trim(),
    area: get("area").trim(),
    minRating: Math.min(5, Math.max(0, Number.parseFloat(get("minRating")) || 0)),
    priceMin: get("priceMin") ? Number(get("priceMin")) : null,
    priceMax: get("priceMax") ? Number(get("priceMax")) : null,
    verified: get("verified") === "1",
    featured: get("featured") === "1",
    emergency: get("emergency") === "1",
    sort: SORT_VALUES.includes(sort) ? sort : "rating",
    page: Number.isFinite(page) && page > 0 ? page : 1,
  };
}

/**
 * Build a query string from the current params, applying an optional patch.
 * Omits default values so URLs stay short and shareable.
 */
export function buildSearchHref(
  current: SearchParams,
  patch: Partial<SearchParams> = {},
): string {
  const merged: SearchParams = { ...current, ...patch };
  const params = new URLSearchParams();

  if (merged.q) params.set("q", merged.q);
  if (merged.category) params.set("category", merged.category);
  if (merged.city) params.set("city", merged.city);
  if (merged.area) params.set("area", merged.area);
  if (merged.minRating > 0) params.set("minRating", String(merged.minRating));
  if (merged.priceMin !== null) params.set("priceMin", String(merged.priceMin));
  if (merged.priceMax !== null) params.set("priceMax", String(merged.priceMax));
  if (merged.verified) params.set("verified", "1");
  if (merged.featured) params.set("featured", "1");
  if (merged.emergency) params.set("emergency", "1");
  if (merged.sort !== "rating") params.set("sort", merged.sort);
  if (merged.page > 1) params.set("page", String(merged.page));

  const qs = params.toString();
  return qs ? `/search?${qs}` : "/search";
}

export function activeFilterCount(params: SearchParams): number {
  let count = 0;
  if (params.category) count++;
  if (params.city) count++;
  if (params.area) count++;
  if (params.minRating > 0) count++;
  if (params.priceMin !== null || params.priceMax !== null) count++;
  if (params.verified) count++;
  if (params.featured) count++;
  if (params.emergency) count++;
  return count;
}

export const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "rating", label: "Highest Rated" },
  { value: "reviews", label: "Most Reviews" },
  { value: "price_asc", label: "Price: Low to High" },
  { value: "price_desc", label: "Price: High to Low" },
  { value: "experience", label: "Most Experienced" },
  { value: "newest", label: "Newest" },
];
