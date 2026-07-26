"use client";

import { useState } from "react";
import { Button } from "@heroui/react";
import type { ProviderResult, SortOption } from "./types";
import ProviderCard from "./ProviderCard";
import { ProviderCardSkeleton, ResultsHeaderSkeleton } from "./LoadingSkeleton";

interface ResultsAreaProps {
  providers: ProviderResult[];
  total: number;
  searchQuery: string;
  isLoading: boolean;
  page: number;
  totalPages: number;
  onPageChange: (page: number) => void;
  onSortChange: (sort: SortOption) => void;
  activeSort: SortOption;
  onOpenMobileFilters: () => void;
  activeFilterCount: number;
}

const SORT_OPTIONS: { value: SortOption; label: string }[] = [
  { value: "rating", label: "Highest Rated" },
  { value: "reviews", label: "Most Reviews" },
  { value: "price_low", label: "Price: Low to High" },
  { value: "price_high", label: "Price: High to Low" },
  { value: "experience", label: "Most Experienced" },
];

export default function ResultsArea({
  providers,
  total,
  searchQuery,
  isLoading,
  page,
  totalPages,
  onPageChange,
  onSortChange,
  activeSort,
  onOpenMobileFilters,
  activeFilterCount,
}: ResultsAreaProps) {
  const [sortOpen, setSortOpen] = useState(false);
  const [compared, setCompared] = useState<Set<string>>(new Set());

  const handleCompare = (id: string, checked: boolean) => {
    setCompared((prev) => {
      const next = new Set(prev);
      if (checked) next.add(id);
      else next.delete(id);
      return next;
    });
  };

  const activeSortLabel = SORT_OPTIONS.find((o) => o.value === activeSort)?.label ?? "Sort";

  // Loading state
  if (isLoading) {
    return (
      <div>
        <ResultsHeaderSkeleton />
        <div className="space-y-4">
          {Array.from({ length: 4 }).map((_, i) => (
            <ProviderCardSkeleton key={i} />
          ))}
        </div>
      </div>
    );
  }

  // Empty state
  if (total === 0) {
    return (
      <div>
        <ResultsHeaderSkeleton />
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-white px-6 py-16 text-center">
          <div className="mb-4 flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
            <svg
              className="h-8 w-8 text-accent"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.5}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z"
              />
            </svg>
          </div>
          <h3 className="text-lg font-semibold text-foreground">No professionals found</h3>
          <p className="mt-2 max-w-md text-sm text-muted">
            We couldn&apos;t find any professionals matching your criteria. Try adjusting your
            filters or search term.
          </p>
          <div className="mt-6 flex gap-3">
            <Button variant="primary" onPress={() => onPageChange(1)}>
              Clear Filters
            </Button>
            <Button variant="ghost" onPress={onOpenMobileFilters}>
              Adjust Filters
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {total.toLocaleString()} {total === 1 ? "professional" : "professionals"} found
          </h2>
          <p className="text-xs text-muted">
            {searchQuery && (
              <>
                Results for &ldquo;<span className="font-medium text-foreground">{searchQuery}</span>
                &rdquo;
              </>
            )}
            {activeFilterCount > 0 && (
              <span className="ml-1">
                &bull; {activeFilterCount} filter{activeFilterCount > 1 ? "s" : ""} active
              </span>
            )}
          </p>
        </div>

        <div className="flex items-center gap-2">
          {/* Mobile filter button */}
          <Button
            variant="ghost"
            size="sm"
            className="lg:hidden"
            onPress={onOpenMobileFilters}
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 6h9.75M10.5 6a1.5 1.5 0 11-3 0m3 0a1.5 1.5 0 10-3 0M3.75 6H7.5m3 12h9.75m-9.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-3.75 0H7.5m9-6h3.75m-3.75 0a1.5 1.5 0 01-3 0m3 0a1.5 1.5 0 00-3 0m-9.75 0h9.75" />
            </svg>
            Filters{activeFilterCount > 0 && ` (${activeFilterCount})`}
          </Button>

          {/* Sort */}
          <div className="relative">
            <button
              onClick={() => setSortOpen(!sortOpen)}
              className="flex h-9 items-center gap-1.5 rounded-xl border border-border bg-white px-3 text-xs font-medium text-foreground shadow-sm transition-all hover:border-accent/30"
            >
              <svg className="h-3.5 w-3.5 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M3 7.5L7.5 3m0 0L12 7.5M7.5 3v13.5m13.5 0L16.5 21m0 0L12 16.5m4.5 4.5V7.5" />
              </svg>
              {activeSortLabel}
              <svg
                className={`h-3 w-3 text-muted transition-transform ${sortOpen ? "rotate-180" : ""}`}
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
                strokeWidth={2}
              >
                <path strokeLinecap="round" strokeLinejoin="round" d="M19.5 8.25l-7.5 7.5-7.5-7.5" />
              </svg>
            </button>
            {sortOpen && (
              <>
                <div className="fixed inset-0 z-10" onClick={() => setSortOpen(false)} />
                <div className="absolute right-0 top-full z-20 mt-1 w-44 rounded-xl border border-border bg-white p-1.5 shadow-xl">
                  {SORT_OPTIONS.map((opt) => (
                    <button
                      key={opt.value}
                      onClick={() => {
                        onSortChange(opt.value);
                        setSortOpen(false);
                      }}
                      className={`w-full rounded-lg px-3 py-2 text-left text-sm transition-colors hover:bg-accent/10 ${
                        activeSort === opt.value ? "font-medium text-accent" : "text-muted"
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </>
            )}
          </div>
        </div>
      </div>

      {/* Active filter chips */}
      {activeFilterCount > 0 && (
        <div className="mb-4 flex flex-wrap gap-2">
          {[
            { key: "verified", label: "Verified Only", active: () => false },
          ].map(
            (chip) =>
              chip.active() && (
                <span
                  key={chip.key}
                  className="inline-flex items-center gap-1 rounded-full bg-accent/10 px-3 py-1 text-xs font-medium text-accent"
                >
                  {chip.label}
                  <button className="ml-0.5 hover:text-accent/70">
                    <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                </span>
              ),
          )}
        </div>
      )}

      {/* Provider cards */}
      <div className="space-y-4">
        {providers.map((provider) => (
          <ProviderCard
            key={provider.id}
            provider={provider}
            searchQuery={searchQuery}
            onCompare={handleCompare}
            isCompared={compared.has(provider.id)}
          />
        ))}
      </div>

      {/* Pagination */}
      {totalPages > 1 && (
        <div className="mt-8 flex items-center justify-center gap-1.5">
          <button
            onClick={() => onPageChange(page - 1)}
            disabled={page <= 1}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/30 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Previous page"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
            </svg>
          </button>

          {Array.from({ length: totalPages }, (_, i) => i + 1)
            .filter((p) => {
              if (totalPages <= 7) return true;
              if (p === 1 || p === totalPages) return true;
              if (Math.abs(p - page) <= 1) return true;
              return false;
            })
            .reduce<(number | "ellipsis")[]>((acc, p, idx, arr) => {
              if (idx > 0) {
                const prev = arr[idx - 1]!;
                if (p - prev > 1) acc.push("ellipsis");
              }
              acc.push(p);
              return acc;
            }, [])
            .map((item, i) =>
              item === "ellipsis" ? (
                <span key={`e-${i}`} className="px-1 text-xs text-muted">
                  ...
                </span>
              ) : (
                <button
                  key={item}
                  onClick={() => onPageChange(item)}
                  className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
                    page === item
                      ? "bg-accent text-white shadow-sm"
                      : "border border-border text-muted hover:border-accent/30 hover:text-accent"
                  }`}
                >
                  {item}
                </button>
              ),
            )}

          <button
            onClick={() => onPageChange(page + 1)}
            disabled={page >= totalPages}
            className="flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/30 hover:text-accent disabled:cursor-not-allowed disabled:opacity-40"
            aria-label="Next page"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
            </svg>
          </button>
        </div>
      )}
    </div>
  );
}
