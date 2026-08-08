import Link from "next/link";
import type { SearchProvidersResult } from "@/app/actions/providers";
import type { CategoryWithCounts } from "@/app/actions/categories";
import type { CityWithAreas } from "@/app/actions/locations";
import { getCategoryIcon, getCategoryTint } from "@/lib/category-icons";
import ProviderCard from "./ProviderCard";
import SortSelect from "./SortSelect";
import { buildSearchHref, type SearchParams } from "./types";

interface ResultsAreaProps {
  result: SearchProvidersResult;
  params: SearchParams;
  categories: CategoryWithCounts[];
  cities: CityWithAreas[];
  filterCount: number;
}

function Pagination({
  result,
  params,
}: {
  result: SearchProvidersResult;
  params: SearchParams;
}) {
  const { page, totalPages } = result;
  if (totalPages <= 1) return null;

  const pages = Array.from({ length: totalPages }, (_, i) => i + 1).filter((p) => {
    if (totalPages <= 7) return true;
    if (p === 1 || p === totalPages) return true;
    return Math.abs(p - page) <= 1;
  });

  const items: (number | "ellipsis")[] = [];
  pages.forEach((p, idx) => {
    if (idx > 0 && p - (pages[idx - 1] as number) > 1) items.push("ellipsis");
    items.push(p);
  });

  return (
    <nav className="mt-8 flex items-center justify-center gap-1.5" aria-label="Pagination">
      <Link
        href={page > 1 ? buildSearchHref(params, { page: page - 1 }) : "#"}
        aria-disabled={page <= 1}
        aria-label="Previous page"
        className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/30 hover:text-accent ${
          page <= 1 ? "pointer-events-none opacity-40" : ""
        }`}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M15.75 19.5L8.25 12l7.5-7.5" />
        </svg>
      </Link>

      {items.map((item, i) =>
        item === "ellipsis" ? (
          <span key={`e-${i}`} className="px-1 text-xs text-muted">
            ...
          </span>
        ) : (
          <Link
            key={item}
            href={buildSearchHref(params, { page: item })}
            aria-current={item === page ? "page" : undefined}
            className={`flex h-9 w-9 items-center justify-center rounded-lg text-sm font-medium transition-colors ${
              item === page
                ? "bg-accent text-white shadow-sm"
                : "border border-border text-muted hover:border-accent/30 hover:text-accent"
            }`}
          >
            {item}
          </Link>
        ),
      )}

      <Link
        href={page < totalPages ? buildSearchHref(params, { page: page + 1 }) : "#"}
        aria-disabled={page >= totalPages}
        aria-label="Next page"
        className={`flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted transition-colors hover:border-accent/30 hover:text-accent ${
          page >= totalPages ? "pointer-events-none opacity-40" : ""
        }`}
      >
        <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
          <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
        </svg>
      </Link>
    </nav>
  );
}

export default function ResultsArea({
  result,
  params,
  categories,
  cities,
  filterCount,
}: ResultsAreaProps) {
  const { providers, total } = result;

  return (
    <div>
      {/* Header */}
      <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2 className="text-lg font-semibold text-foreground">
            {total.toLocaleString()}{" "}
            {total === 1 ? "professional" : "professionals"} found
          </h2>
          <p className="text-xs text-muted">
            {params.q ? (
              <>
                Results for &ldquo;<span className="font-medium text-foreground">{params.q}</span>
                &rdquo;
              </>
            ) : (
              "Browse verified local professionals"
            )}
            {filterCount > 0 && (
              <span className="ms-1">
                &bull; {filterCount} filter{filterCount > 1 ? "s" : ""} active
              </span>
            )}
          </p>
        </div>

        <SortSelect current={params} />
      </div>

      {/* Active filter chips */}
      {filterCount > 0 && (
        <div className="mb-4 flex flex-wrap items-center gap-2">
          <span className="text-xs text-muted">Filters:</span>
          {params.category && (
            <FilterChip
              label={categories.find((c) => c.slug === params.category)?.name ?? params.category}
              tint={getCategoryTint(params.category)}
              href={buildSearchHref(params, { category: "", page: 1 })}
            >
              {(() => {
                const Icon = getCategoryIcon(
                  categories.find((c) => c.slug === params.category)?.icon,
                );
                return <Icon className="h-3 w-3" aria-hidden="true" />;
              })()}
            </FilterChip>
          )}
          {params.city && (
            <FilterChip
              label={cities.find((c) => c.slug === params.city)?.name ?? params.city}
              href={buildSearchHref(params, { city: "", area: "", page: 1 })}
            />
          )}
          {params.area && <FilterChip label={params.area} href={buildSearchHref(params, { area: "", page: 1 })} />}
          {params.minRating > 0 && (
            <FilterChip label={`${params.minRating}★ & up`} href={buildSearchHref(params, { minRating: 0, page: 1 })} />
          )}
          {params.verified && (
            <FilterChip label="Verified" href={buildSearchHref(params, { verified: false, page: 1 })} />
          )}
          {params.featured && (
            <FilterChip label="Featured" href={buildSearchHref(params, { featured: false, page: 1 })} />
          )}
          {params.emergency && (
            <FilterChip label="Emergency" href={buildSearchHref(params, { emergency: false, page: 1 })} />
          )}
          <Link
            href="/search"
            className="inline-flex items-center rounded-full bg-accent px-3 py-1 text-xs font-medium text-white transition-opacity hover:opacity-90"
          >
            Clear all
          </Link>
        </div>
      )}

      {/* Empty state */}
      {providers.length === 0 ? (
        <div className="flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-white px-6 py-16 text-center">
          <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-accent/10">
            <svg className="h-8 w-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
            </svg>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-foreground">
            No professionals found
          </h3>
          <p className="mt-2 max-w-md text-sm text-muted">
            We couldn&apos;t find anyone matching your criteria. Try removing a
            filter or searching for a different service.
          </p>
          <Link
            href="/search"
            className="mt-6 inline-flex items-center rounded-xl bg-accent px-4 py-2 text-sm font-semibold text-white transition-opacity hover:opacity-90"
          >
            Clear all filters
          </Link>
        </div>
      ) : (
        <>
          <div className="space-y-4">
            {providers.map((provider) => (
              <ProviderCard key={provider.id} provider={provider} />
            ))}
          </div>
          <Pagination result={result} params={params} />
        </>
      )}
    </div>
  );
}

function FilterChip({
  label,
  href,
  children,
  tint,
}: {
  label: string;
  href: string;
  children?: React.ReactNode;
  tint?: string;
}) {
  return (
    <Link
      href={href}
      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-medium transition-colors hover:opacity-80 ${
        tint ?? "bg-accent/10 text-accent"
      }`}
    >
      {children}
      {label}
      <svg className="h-3 w-3" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
      </svg>
    </Link>
  );
}
