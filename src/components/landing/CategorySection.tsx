import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Category } from "@prisma/client";
import { getCategoryIcon, getCategoryTint } from "@/lib/category-icons";

type CategoryListProps = {
  categories: Category[];
};

export default function CategorySection({ categories }: CategoryListProps) {
  return (
    <section className="relative overflow-hidden py-24">
      {/* Top Divider */}
      <div className="absolute left-0 top-0 h-px w-full bg-gradient-to-r from-transparent via-accent/20 to-transparent" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-6">
        {/* Header */}
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-1.5 text-xs font-semibold tracking-wide text-white">
            <span className="h-1.5 w-1.5 rounded-full bg-white/70" aria-hidden="true" />
            Service Categories
          </span>
          <h2 className="mt-5 text-4xl font-bold tracking-tight text-foreground md:text-5xl">
            Find the right professional{" "}
            <span className="text-accent">for every job</span>
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted">
            Explore our network of trusted service providers across dozens of
            professional categories.
          </p>
        </div>

        {/* Categories Grid */}
        <div className="mt-14 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {categories.map((cat) => {
            const Icon = getCategoryIcon(cat.icon);
            const tint = getCategoryTint(cat.slug);

            return (
              <Link
                key={cat.slug}
                href={`/categories/${cat.slug}`}
                className="group relative flex flex-col gap-4 rounded-2xl border border-border/60 bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-accent/30 hover:shadow-[0_12px_40px_rgba(29,111,235,0.10)]"
              >
                {/* Left Accent */}
                <div className="absolute bottom-6 left-0 top-6 w-[3px] rounded-full bg-accent opacity-0 transition-opacity duration-300 group-hover:opacity-100" aria-hidden="true" />

                {/* Icon */}
                <div className={`flex h-14 w-14 items-center justify-center rounded-xl ${tint} transition-all duration-300 group-hover:scale-105`}>
                  <Icon className="h-7 w-7" aria-hidden="true" />
                </div>

                {/* Content */}
                <div className="flex-1">
                  <h3 className="text-base font-semibold tracking-tight text-foreground">
                    {cat.name}
                  </h3>
                </div>

                {/* Footer */}
                <div className="flex items-center justify-between border-t border-border/60 pt-4">
                  <span className="text-sm font-semibold text-muted transition-colors duration-200 group-hover:text-accent">
                    Browse pros
                  </span>
                  <div className="flex h-7 w-7 items-center justify-center rounded-full border border-border bg-muted/10 transition-all duration-300 group-hover:border-accent group-hover:bg-accent">
                    <ArrowRight className="h-3.5 w-3.5 text-muted transition-colors duration-300 group-hover:text-white" aria-hidden="true" />
                  </div>
                </div>
              </Link>
            );
          })}
        </div>

        {/* Footer Button */}
        <div className="mt-12 text-center">
          <Link
            href="/categories"
            className="inline-flex items-center gap-2 rounded-full border border-accent px-6 py-2.5 text-sm font-semibold text-accent transition-all duration-200 hover:bg-accent hover:text-white"
          >
            View all categories
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
