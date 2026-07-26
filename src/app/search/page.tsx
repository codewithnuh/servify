"use client";

import { useState, useMemo, useCallback, useEffect } from "react";
import type { SearchFilters, SortOption } from "@/components/search/types";
import { DEFAULT_FILTERS } from "@/components/search/types";
import { mockProviders } from "@/components/search/data";
import SearchHeader from "@/components/search/SearchHeader";
import FilterSidebar from "@/components/search/FilterSidebar";
import ResultsArea from "@/components/search/ResultsArea";
import MobileFilterDrawer from "@/components/search/MobileFilterDrawer";
import { FilterSkeleton } from "@/components/search/LoadingSkeleton";

function filterProviders(
  providers: typeof mockProviders,
  filters: SearchFilters,
  query: string,
  sort: SortOption,
): { data: typeof mockProviders; total: number } {
  let filtered = [...providers];

  // Search query
  if (query.trim()) {
    const q = query.toLowerCase();
    filtered = filtered.filter(
      (p) =>
        p.businessName.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q) ||
        p.services.some((s) => s.toLowerCase().includes(q)) ||
        p.description.toLowerCase().includes(q) ||
        p.location.toLowerCase().includes(q),
    );
  }

  // Category
  if (filters.category) {
    filtered = filtered.filter((p) => p.categorySlug === filters.category);
  }

  // Location
  if (filters.location) {
    filtered = filtered.filter((p) => p.city === filters.location);
  }

  // Area
  if (filters.area) {
    filtered = filtered.filter((p) => p.area === filters.area);
  }

  // Price range
  filtered = filtered.filter(
    (p) => p.priceMin >= filters.priceMin && p.priceMax <= filters.priceMax,
  );

  // Rating
  if (filters.rating > 0) {
    filtered = filtered.filter((p) => p.rating >= filters.rating);
  }

  // Experience
  if (filters.experience) {
    filtered = filtered.filter((p) => {
      const exp = p.yearsExperience;
      switch (filters.experience) {
        case "0-2":
          return exp >= 0 && exp <= 2;
        case "3-5":
          return exp >= 3 && exp <= 5;
        case "6-10":
          return exp >= 6 && exp <= 10;
        case "10+":
          return exp >= 10;
        default:
          return true;
      }
    });
  }

  // Verified
  if (filters.verifiedOnly) {
    filtered = filtered.filter((p) => p.verified);
  }

  // Featured
  if (filters.featuredOnly) {
    filtered = filtered.filter((p) => p.featured);
  }

  // Emergency
  if (filters.emergencyService) {
    filtered = filtered.filter((p) => p.emergencyService);
  }

  // Sort
  filtered.sort((a, b) => {
    switch (sort) {
      case "rating":
        return b.rating - a.rating;
      case "reviews":
        return b.reviewCount - a.reviewCount;
      case "price_low":
        return a.priceMin - b.priceMin;
      case "price_high":
        return b.priceMax - a.priceMax;
      case "experience":
        return b.yearsExperience - a.yearsExperience;
      default:
        return 0;
    }
  });

  return { data: filtered, total: filtered.length };
}

export default function SearchPage() {
  // Force loading state on first render to show skeletons
  const [isFirstLoad, setIsFirstLoad] = useState(true);

  useEffect(() => {
    const timer = setTimeout(() => setIsFirstLoad(false), 800);
    return () => clearTimeout(timer);
  }, []);

  const [query, setQuery] = useState("");
  const [filters, setFilters] = useState<SearchFilters>({ ...DEFAULT_FILTERS });
  const [appliedFilters, setAppliedFilters] = useState<SearchFilters>({
    ...DEFAULT_FILTERS,
  });
  const [sort, setSort] = useState<SortOption>("rating");
  const [page, setPage] = useState(1);
  const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);
  const RESULTS_PER_PAGE = 5;

  const handleApplyFilters = useCallback(() => {
    setAppliedFilters({ ...filters });
    setPage(1);
  }, [filters]);

  const handleResetFilters = useCallback(() => {
    setFilters({ ...DEFAULT_FILTERS });
    setAppliedFilters({ ...DEFAULT_FILTERS });
    setPage(1);
  }, []);

  const handleFilterChange = useCallback((newFilters: SearchFilters) => {
    setFilters(newFilters);
  }, []);

  // Compute results using applied filters
  const { data: filtered, total } = useMemo(
    () => filterProviders(mockProviders, appliedFilters, query, sort),
    [appliedFilters, query, sort],
  );

  // Paginate
  const totalPages = Math.max(1, Math.ceil(total / RESULTS_PER_PAGE));
  const paginatedProviders = filtered.slice(
    (page - 1) * RESULTS_PER_PAGE,
    page * RESULTS_PER_PAGE,
  );

  const activeFilterCount = useMemo(() => {
    let count = 0;
    if (appliedFilters.category) count++;
    if (appliedFilters.location) count++;
    if (appliedFilters.area) count++;
    if (appliedFilters.rating > 0) count++;
    if (appliedFilters.experience) count++;
    if (appliedFilters.availability) count++;
    if (appliedFilters.verifiedOnly) count++;
    if (appliedFilters.featuredOnly) count++;
    if (appliedFilters.emergencyService) count++;
    if (
      appliedFilters.priceMin !== DEFAULT_FILTERS.priceMin ||
      appliedFilters.priceMax !== DEFAULT_FILTERS.priceMax
    )
      count++;
    return count;
  }, [appliedFilters]);

  return (
    <div className="min-h-screen bg-accent/[0.02]">
      <SearchHeader
        query={query}
        onQueryChange={(q) => {
          setQuery(q);
          setPage(1);
        }}
        selectedCategory={appliedFilters.category}
        onCategoryChange={(c) => {
          setFilters((prev) => ({ ...prev, category: c }));
          setAppliedFilters((prev) => ({ ...prev, category: c }));
          setPage(1);
        }}
        selectedLocation={appliedFilters.location}
        onLocationChange={(l) => {
          setFilters((prev) => ({ ...prev, location: l, area: "" }));
          setAppliedFilters((prev) => ({ ...prev, location: l, area: "" }));
          setPage(1);
        }}
        totalResults={total}
      />

      {/* Main layout */}
      <div className="mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        <div className="flex gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden w-72 shrink-0 lg:block">
            {isFirstLoad ? (
              <div className="rounded-2xl border border-border/60 bg-white p-5">
                <FilterSkeleton />
              </div>
            ) : (
              <div className="rounded-2xl border border-border/60 bg-white p-5">
                <FilterSidebar
                  filters={filters}
                  onChange={handleFilterChange}
                  onReset={handleResetFilters}
                  onApply={handleApplyFilters}
                />
              </div>
            )}
          </aside>

          {/* Results */}
          <div className="min-w-0 flex-1">
            <ResultsArea
              providers={paginatedProviders}
              total={total}
              searchQuery={query}
              isLoading={isFirstLoad}
              page={page}
              totalPages={totalPages}
              onPageChange={setPage}
              onSortChange={(s) => {
                setSort(s);
                setPage(1);
              }}
              activeSort={sort}
              onOpenMobileFilters={() => setMobileFiltersOpen(true)}
              activeFilterCount={activeFilterCount}
            />
          </div>
        </div>
      </div>

      {/* Mobile filter drawer */}
      <MobileFilterDrawer
        open={mobileFiltersOpen}
        onClose={() => setMobileFiltersOpen(false)}
        filters={filters}
        onChange={handleFilterChange}
        onReset={handleResetFilters}
        onApply={handleApplyFilters}
      />
    </div>
  );
}
