import Link from "next/link";
import { Search, X, ChevronRight, SearchX, Grid } from "lucide-react";
import { getCategoriesWithCounts } from "@/app/actions/categories";
import CategoryCard from "@/components/category/CategoryCard";

interface PageProps {
  searchParams: Promise<{ q?: string }>;
}

export const metadata = {
  title: "Browse Service Categories | Servify",
  description:
    "Explore every service category — from plumbing and electrical work to tutoring and home cleaning.",
};

export default async function CategoriesPage({ searchParams }: PageProps) {
  const params = await searchParams;
  const q = (params.q ?? "").trim().toLowerCase();

  const categories = await getCategoriesWithCounts({ limit: 100 });

  const filtered = q
    ? categories.filter((cat) => cat.name.toLowerCase().includes(q))
    : categories;

  const totalProviders = categories.reduce(
    (acc, cat) => acc + cat._count.providers,
    0,
  );

  return (
    <div className="min-h-screen bg-background pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="size-3 text-muted" aria-hidden="true" />
          <span className="font-semibold text-foreground">Categories</span>
        </nav>

        {/* Hero */}
        <div className="relative overflow-hidden rounded-3xl border border-border/60 bg-gradient-to-br from-accent/10 via-background to-background p-8 sm:p-12">
          <div className="relative z-10 max-w-2xl">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-accent">
              <Grid className="size-3.5" aria-hidden="true" />
              Service Directory
            </span>
            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Explore Categories
            </h1>
            <p className="mt-3 text-base text-muted sm:text-lg">
              Find verified local professionals across{" "}
              <strong className="text-foreground">{categories.length} categories</strong> and
              over <strong className="text-foreground">{totalProviders.toLocaleString()}</strong>{" "}
              listings.
            </p>
          </div>
          <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-accent/20 blur-3xl" aria-hidden="true" />
        </div>

        {/* Search */}
        <form action="/categories" className="relative mt-8 max-w-md" role="search">
          <div className="pointer-events-none absolute inset-y-0 start-0 flex items-center ps-3.5">
            <Search className="size-4 text-muted" aria-hidden="true" />
          </div>
          <input
            type="text"
            name="q"
            defaultValue={q}
            placeholder="Search category name..."
            className="w-full rounded-2xl border border-border/60 bg-white py-2.5 ps-10 pe-10 text-sm text-foreground shadow-xs transition-all placeholder:text-muted focus:border-accent focus:outline-hidden focus:ring-2 focus:ring-accent/20"
          />
          {q && (
            <Link
              href="/categories"
              className="absolute inset-y-0 end-0 flex items-center pe-3 text-muted transition-colors hover:text-foreground"
              aria-label="Clear search"
            >
              <X className="size-4" />
            </Link>
          )}
        </form>

        {/* Grid */}
        {filtered.length > 0 ? (
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {filtered.map((category) => (
              <CategoryCard key={category.id} category={category} />
            ))}
          </div>
        ) : (
          <div className="mt-12 flex flex-col items-center justify-center rounded-3xl border border-dashed border-border/80 p-12 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-muted/10 text-muted">
              <SearchX className="size-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-base font-bold text-foreground">
              No Categories Found
            </h3>
            <p className="mt-1 max-w-sm text-xs text-muted">
              We couldn&apos;t find any service categories matching &ldquo;{q}&rdquo;.
            </p>
            <Link
              href="/categories"
              className="mt-5 inline-block rounded-xl bg-accent px-4 py-2 text-xs font-semibold text-white transition-opacity hover:opacity-90"
            >
              Reset Search
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
