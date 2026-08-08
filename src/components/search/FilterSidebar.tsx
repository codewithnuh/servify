"use client";

import { useMemo, useState } from "react";
import { useRouter } from "next/navigation";
import { Button } from "@heroui/react";
import {
  buildSearchHref,
  activeFilterCount,
  type SearchParams,
} from "./types";
import type { CategoryWithCounts } from "@/app/actions/categories";
import type { CityWithAreas } from "@/app/actions/locations";

interface FilterSidebarProps {
  current: SearchParams;
  categories: CategoryWithCounts[];
  cities: CityWithAreas[];
  onNavigate?: () => void;
}

const RATINGS = [4.5, 4, 3.5, 3];

export default function FilterSidebar({
  current,
  categories,
  cities,
  onNavigate,
}: FilterSidebarProps) {
  const router = useRouter();
  const [openSections, setOpenSections] = useState<Set<string>>(
    () => new Set(["category", "location", "quick"]),
  );
  const [priceMin, setPriceMin] = useState(current.priceMin?.toString() ?? "");
  const [priceMax, setPriceMax] = useState(current.priceMax?.toString() ?? "");

  // Keep inputs in sync when the URL changes (e.g. after Reset All). The
  // "previous value" pattern is used instead of an effect so resetting the
  // URL also clears the local input state without a state-update-in-effect.
  const [prevPriceMin, setPrevPriceMin] = useState(current.priceMin);
  const [prevPriceMax, setPrevPriceMax] = useState(current.priceMax);
  if (prevPriceMin !== current.priceMin) {
    setPrevPriceMin(current.priceMin);
    setPriceMin(current.priceMin?.toString() ?? "");
  }
  if (prevPriceMax !== current.priceMax) {
    setPrevPriceMax(current.priceMax);
    setPriceMax(current.priceMax?.toString() ?? "");
  }

  const areas = useMemo(() => {
    const city = cities.find((c) => c.slug === current.city);
    return city?.areas ?? [];
  }, [cities, current.city]);

  const count = activeFilterCount(current);

  const navigate = (patch: Partial<SearchParams>, close = false) => {
    router.push(buildSearchHref(current, patch));
    if (close) onNavigate?.();
  };

  const toggleSection = (id: string) => {
    setOpenSections((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  const applyPrice = () => {
    const min = priceMin === "" ? null : Number(priceMin);
    const max = priceMax === "" ? null : Number(priceMax);
    navigate({
      priceMin: min !== null && Number.isFinite(min) ? min : null,
      priceMax: max !== null && Number.isFinite(max) ? max : null,
      page: 1,
    });
  };

  const reset = () => navigate({ q: "", category: "", city: "", area: "", minRating: 0, priceMin: null, priceMax: null, verified: false, featured: false, emergency: false, page: 1 });

  const section = (id: string, title: string, children: React.ReactNode) => {
    const open = openSections.has(id);
    return (
      <div className="border-b border-border/50 pb-4 last:border-b-0">
        <button
          onClick={() => toggleSection(id)}
          className="flex w-full items-center justify-between py-2 text-xs font-semibold uppercase tracking-widest text-foreground"
          aria-expanded={open}
        >
          <span>{title}</span>
          <svg
            className={`h-3 w-3 text-muted transition-transform ${open ? "rotate-180" : ""}`}
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
            strokeWidth={2}
            aria-hidden="true"
          >
            <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
          </svg>
        </button>
        {open && <div className="mt-1 space-y-1.5">{children}</div>}
      </div>
    );
  };

  return (
    <div className="flex h-full flex-col">
      {/* Header */}
      <div className="flex items-center justify-between border-b border-border/50 pb-4">
        <div>
          <h3 className="text-sm font-semibold text-foreground">Filters</h3>
          <p className="text-xs text-muted">{count} active</p>
        </div>
        {count > 0 && (
          <button
            onClick={reset}
            className="text-xs font-medium text-accent transition-colors hover:text-accent/80"
          >
            Reset All
          </button>
        )}
      </div>

      <div className="flex-1 space-y-4 py-4">
        {/* Category */}
        {section(
          "category",
          "Category",
          <>
            <button
              onClick={() => navigate({ category: "", page: 1 })}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                current.category === "" ? "font-medium text-accent" : "text-muted"
              }`}
            >
              All Categories
            </button>
            {categories.map((cat) => (
              <button
                key={cat.id}
                onClick={() => navigate({ category: cat.slug, page: 1 })}
                className={`flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                  current.category === cat.slug ? "font-medium text-accent" : "text-muted"
                }`}
              >
                {cat.name}
                <span className="text-xs text-muted">{cat._count.providers}</span>
              </button>
            ))}
          </>,
        )}

        {/* Location */}
        {section(
          "location",
          "Location",
          <>
            <button
              onClick={() => navigate({ city: "", area: "", page: 1 })}
              className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                current.city === "" ? "font-medium text-accent" : "text-muted"
              }`}
            >
              All Cities
            </button>
            {cities.map((city) => (
              <button
                key={city.id}
                onClick={() => navigate({ city: city.slug, area: "", page: 1 })}
                className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                  current.city === city.slug ? "font-medium text-accent" : "text-muted"
                }`}
              >
                {city.name}
              </button>
            ))}
            {current.city && areas.length > 0 && (
              <div className="ms-3 border-s border-border/60 ps-3 pt-1">
                <button
                  onClick={() => navigate({ area: "", page: 1 })}
                  className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                    current.area === "" ? "font-medium text-accent" : "text-muted"
                  }`}
                >
                  All areas
                </button>
                {areas.map((area) => (
                  <button
                    key={area.id}
                    onClick={() => navigate({ area: area.slug, page: 1 })}
                    className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                      current.area === area.slug ? "font-medium text-accent" : "text-muted"
                    }`}
                  >
                    {area.name}
                  </button>
                ))}
              </div>
            )}
          </>,
        )}

        {/* Price */}
        {section(
          "price",
          "Price Range",
          <>
            <div className="flex items-center gap-2">
              <div className="relative flex-1">
                <span className="absolute start-3 top-1/2 -translate-y-1/2 text-xs text-muted">Rs</span>
                <input
                  type="number"
                  inputMode="numeric"
                  value={priceMin}
                  onChange={(e) => setPriceMin(e.target.value)}
                  placeholder="Min"
                  aria-label="Minimum price"
                  className="w-full rounded-lg border border-border bg-white py-2 ps-8 pe-2 text-xs text-foreground outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent/20"
                />
              </div>
              <span className="text-xs text-muted">to</span>
              <div className="relative flex-1">
                <span className="absolute start-3 top-1/2 -translate-y-1/2 text-xs text-muted">Rs</span>
                <input
                  type="number"
                  inputMode="numeric"
                  value={priceMax}
                  onChange={(e) => setPriceMax(e.target.value)}
                  placeholder="Max"
                  aria-label="Maximum price"
                  className="w-full rounded-lg border border-border bg-white py-2 ps-8 pe-2 text-xs text-foreground outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-1 focus:ring-accent/20"
                />
              </div>
            </div>
            <Button size="sm" variant="secondary" fullWidth onPress={applyPrice}>
              Apply Price
            </Button>
          </>,
        )}

        {/* Rating */}
        {section(
          "rating",
          "Minimum Rating",
          <>
            {RATINGS.map((r) => (
              <button
                key={r}
                onClick={() =>
                  navigate({
                    minRating: current.minRating === r ? 0 : r,
                    page: 1,
                  })
                }
                className={`flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent/10 ${
                  current.minRating === r ? "font-medium text-accent" : "text-muted"
                }`}
              >
                <span className="flex items-center gap-0.5" aria-hidden="true">
                  {Array.from({ length: 5 }).map((_, i) => (
                    <svg
                      key={i}
                      className={`h-4 w-4 ${i < Math.floor(r) ? "fill-amber-400 text-amber-400" : "fill-none text-muted"}`}
                      viewBox="0 0 20 20"
                      stroke="currentColor"
                      strokeWidth={i < Math.floor(r) ? 0 : 1}
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                  ))}
                </span>
                <span className="text-xs">& up</span>
              </button>
            ))}
          </>,
        )}

        {/* Quick toggles */}
        {section(
          "quick",
          "Quick Filters",
          <>
            {[
              { key: "verified" as const, label: "Verified Only" },
              { key: "featured" as const, label: "Featured Pros" },
              { key: "emergency" as const, label: "24/7 Emergency" },
            ].map((item) => (
              <button
                key={item.key}
                onClick={() => navigate({ [item.key]: !current[item.key], page: 1 })}
                className={`flex w-full items-center gap-3 rounded-lg px-3 py-2 text-sm transition-colors hover:bg-accent/5 ${
                  current[item.key] ? "font-medium text-foreground" : "text-muted"
                }`}
                role="checkbox"
                aria-checked={current[item.key]}
              >
                <span
                  className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 transition-all ${
                    current[item.key] ? "border-accent bg-accent" : "border-border bg-white"
                  }`}
                  aria-hidden="true"
                >
                  {current[item.key] && (
                    <svg className="h-3 w-3 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={3}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
                    </svg>
                  )}
                </span>
                {item.label}
              </button>
            ))}
          </>,
        )}
      </div>
    </div>
  );
}
