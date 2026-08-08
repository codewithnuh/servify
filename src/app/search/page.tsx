import type { Metadata } from "next";
import { getCategoriesWithCounts } from "@/app/actions/categories";
import { getCitiesWithAreas } from "@/app/actions/locations";
import { searchProviders } from "@/app/actions/providers";
import SearchHeader from "@/components/search/SearchHeader";
import FilterSidebar from "@/components/search/FilterSidebar";
import ResultsArea from "@/components/search/ResultsArea";
import MobileFilters from "@/components/search/MobileFilters";
import { parseSearchParams, activeFilterCount } from "@/components/search/types";

export const metadata: Metadata = {
  title: "Search Professionals | Servify",
  description:
    "Find and compare trusted local service professionals. Filter by category, location, rating and price.",
};

interface SearchPageProps {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const sp = await searchParams;
  const params = parseSearchParams(sp);

  const [result, categories, cities] = await Promise.all([
    searchProviders({
      q: params.q,
      categorySlug: params.category,
      citySlug: params.city,
      areaSlug: params.area,
      minRating: params.minRating || undefined,
      verified: params.verified || undefined,
      featured: params.featured || undefined,
      emergency: params.emergency || undefined,
      priceMin: params.priceMin ?? undefined,
      priceMax: params.priceMax ?? undefined,
      sort: params.sort,
      page: params.page,
      limit: 8,
    }),
    getCategoriesWithCounts(),
    getCitiesWithAreas(),
  ]);

  const filterCount = activeFilterCount(params);

  return (
    <div className="min-h-screen bg-background pb-16">
      <h1 className="sr-only">Search Professionals</h1>
      <SearchHeader
        current={params}
        categories={categories}
        cities={cities}
        totalResults={result.total}
      />

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {/* Mobile filter trigger */}
        <div className="mb-4 flex justify-end lg:hidden">
          <MobileFilters
            current={params}
            categories={categories}
            cities={cities}
            count={filterCount}
          />
        </div>

        <div className="flex items-start gap-8">
          {/* Desktop sidebar */}
          <aside className="hidden w-72 shrink-0 lg:block">
            <FilterSidebar
              current={params}
              categories={categories}
              cities={cities}
            />
          </aside>

          {/* Results */}
          <div className="min-w-0 flex-1">
            <ResultsArea
              result={result}
              params={params}
              categories={categories}
              cities={cities}
              filterCount={filterCount}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
