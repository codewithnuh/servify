import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronRight } from "lucide-react";
import { getCategoryBySlug } from "@/app/actions/categories";
import { getProvidersByCategory } from "@/app/actions/providers";
import { getCategoryTint } from "@/lib/category-icons";
import ProviderCard from "@/components/search/ProviderCard";
import CategoryIcon from "@/components/ui/CategoryIcon";

interface CategoryPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: CategoryPageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  return {
    title: category ? `${category.name} Services | Servify` : "Category not found | Servify",
    description: category
      ? `Book trusted ${category.name.toLowerCase()} professionals near you.`
      : undefined,
  };
}

export default async function CategoryPage({ params }: CategoryPageProps) {
  const { slug } = await params;
  const [category, providers] = await Promise.all([
    getCategoryBySlug(slug),
    getProvidersByCategory(slug),
  ]);

  if (!category) {
    notFound();
  }

  const tint = getCategoryTint(category.slug);

  return (
    <div className="min-h-screen bg-background pb-20 pt-8">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Breadcrumb */}
        <nav className="mb-6 flex items-center gap-2 text-xs font-medium text-muted" aria-label="Breadcrumb">
          <Link href="/" className="transition-colors hover:text-foreground">
            Home
          </Link>
          <ChevronRight className="size-3 text-muted" aria-hidden="true" />
          <Link href="/categories" className="transition-colors hover:text-foreground">
            Categories
          </Link>
          <ChevronRight className="size-3 text-muted" aria-hidden="true" />
          <span className="font-semibold text-foreground">{category.name}</span>
        </nav>

        {/* Header */}
        <div className="flex flex-col gap-5 rounded-3xl border border-border/60 bg-white p-8 sm:flex-row sm:items-center sm:p-10">
          <div className={`flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl ${tint}`}>
            <CategoryIcon icon={category.icon} slug={category.slug} className="h-8 w-8" />
          </div>
          <div className="flex-1">
            <h1 className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl">
              {category.name} Services
            </h1>
            <p className="mt-2 text-sm text-muted sm:text-base">
              {category._count.providers.toLocaleString()} professionals ·{" "}
              {category._count.services.toLocaleString()} services
            </p>
          </div>
          <Link
            href={`/search?category=${category.slug}`}
            className="inline-flex shrink-0 items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.96]"
          >
            Browse all {category.name.toLowerCase()} pros
          </Link>
        </div>

        {/* Services list */}
        <section className="mt-10">
          <h2 className="text-lg font-semibold text-foreground">Popular services</h2>
          <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {category.services.map((service) => (
              <Link
                key={service.id}
                href={`/search?category=${category.slug}&q=${encodeURIComponent(service.name)}`}
                className="group flex items-center justify-between gap-3 rounded-2xl border border-border/60 bg-white px-5 py-4 transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md"
              >
                <span className="text-sm font-medium text-foreground">
                  {service.name}
                </span>
                <svg
                  className="size-4 shrink-0 text-muted transition-all group-hover:translate-x-0.5 group-hover:text-accent"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M8.25 4.5l7.5 7.5-7.5 7.5" />
                </svg>
              </Link>
            ))}
          </div>
        </section>

        {/* Providers */}
        <section className="mt-12">
          <h2 className="text-lg font-semibold text-foreground">
            Top {category.name.toLowerCase()} professionals
          </h2>
          <p className="mt-1 text-sm text-muted">
            Verified and highly rated pros near you.
          </p>

          {providers.length > 0 ? (
            <div className="mt-5 space-y-4">
              {providers.map((provider) => (
                <ProviderCard key={provider.id} provider={provider} />
              ))}
            </div>
          ) : (
            <div className="mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border/80 bg-white px-6 py-14 text-center">
              <h3 className="text-base font-semibold text-foreground">
                No professionals yet
              </h3>
              <p className="mt-1 max-w-sm text-sm text-muted">
                We&apos;re onboarding {category.name.toLowerCase()} pros in your
                area. Check back soon.
              </p>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}
