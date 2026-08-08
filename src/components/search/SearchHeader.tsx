"use client";

import { useEffect, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Button } from "@heroui/react";
import {
  buildSearchHref,
  type SearchParams,
} from "@/components/search/types";
import type { CategoryWithCounts } from "@/app/actions/categories";
import type { CityWithAreas } from "@/app/actions/locations";

// Keeps the latest URL params in a ref (updated in an effect) so the
// debounced query never wipes a just-applied filter.
function useLatestParams(params: SearchParams) {
  const ref = useRef(params);
  useEffect(() => {
    ref.current = params;
  }, [params]);
  return ref;
}

interface SearchHeaderProps {
  current: SearchParams;
  categories: CategoryWithCounts[];
  cities: CityWithAreas[];
  totalResults: number;
}

export default function SearchHeader({
  current,
  categories,
  cities,
  totalResults,
}: SearchHeaderProps) {
  const router = useRouter();
  const [query, setQuery] = useState(current.q);
  const latest = useLatestParams(current);
  const firstRender = useRef(true);

  // Debounced navigation as the user types. Reads the latest params via
  // ref so a filter change made mid-debounce is preserved.
  useEffect(() => {
    if (firstRender.current) {
      firstRender.current = false;
      return;
    }
    const timer = setTimeout(() => {
      const href = buildSearchHref(latest.current, { q: query.trim(), page: 1 });
      router.replace(href);
    }, 350);
    return () => clearTimeout(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  const currentCategory =
    categories.find((c) => c.slug === current.category)?.name ?? "All Services";
  const currentCity = cities.find((c) => c.slug === current.city)?.name ?? "All Locations";

  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Top row: brand + search + city */}
        <div className="flex h-16 items-center gap-3">
          <Link href="/" className="flex shrink-0 items-center gap-2">
            <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-accent text-white">
              <svg
                className="h-5 w-5"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
                aria-hidden="true"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
                />
              </svg>
            </div>
            <span className="hidden text-lg font-bold tracking-tight text-foreground sm:block">
              Servify
            </span>
          </Link>

          {/* Search input */}
          <div className="relative flex-1">
            <svg
              className="pointer-events-none absolute start-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-muted"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search professionals or services..."
              aria-label="Search professionals or services"
              className="h-10 w-full rounded-xl border border-border bg-white ps-10 pe-9 text-sm text-foreground shadow-sm outline-none transition-all placeholder:text-muted focus:border-accent focus:ring-2 focus:ring-accent/20"
            />
            {query && (
              <button
                onClick={() => {
                  setQuery("");
                  router.replace(buildSearchHref(current, { q: "", page: 1 }));
                }}
                className="absolute end-2 top-1/2 flex h-6 w-6 -translate-y-1/2 items-center justify-center rounded-md text-muted transition-colors hover:bg-default hover:text-foreground"
                aria-label="Clear search"
              >
                <svg className="h-3.5 w-3.5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              </button>
            )}
          </div>

          {/* Category select */}
          <select
            value={current.category}
            onChange={(e) =>
              router.push(buildSearchHref(current, { category: e.target.value, area: "", page: 1 }))
            }
            aria-label="Filter by category"
            className="hidden h-10 cursor-pointer rounded-xl border border-border bg-white px-3 text-sm font-medium text-foreground shadow-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20 md:block"
          >
            <option value="">All Services</option>
            {categories.map((cat) => (
              <option key={cat.id} value={cat.slug}>
                {cat.name}
              </option>
            ))}
          </select>

          {/* City select */}
          <select
            value={current.city}
            onChange={(e) =>
              router.push(buildSearchHref(current, { city: e.target.value, area: "", page: 1 }))
            }
            aria-label="Filter by city"
            className="hidden h-10 cursor-pointer rounded-xl border border-border bg-white px-3 text-sm font-medium text-foreground shadow-sm outline-none transition-all focus:border-accent focus:ring-2 focus:ring-accent/20 md:block"
          >
            <option value="">All Locations</option>
            {cities.map((city) => (
              <option key={city.id} value={city.slug}>
                {city.name}
              </option>
            ))}
          </select>

          <Button
            variant="ghost"
            size="sm"
            className="hidden md:inline-flex"
            onPress={() => router.push("/search")}
          >
            Clear
          </Button>
        </div>

        {/* Context line */}
        <div className="flex items-center gap-2 pb-3 text-xs text-muted">
          <Link href="/" className="transition-colors hover:text-accent">
            Home
          </Link>
          <span aria-hidden="true">/</span>
          <span className="text-foreground">
            {totalResults.toLocaleString()}{" "}
            {totalResults === 1 ? "professional" : "professionals"}
            {currentCategory !== "All Services" ? ` in ${currentCategory}` : ""}
            {currentCity !== "All Locations" ? ` in ${currentCity}` : ""}
          </span>
        </div>
      </div>
    </header>
  );
}
