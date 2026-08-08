
import Link from "next/link";
import { ArrowRight, Users, Layers } from "lucide-react";
import type { CategoryWithCounts } from "@/app/actions/categories";

interface CategoryCardProps {
  category: CategoryWithCounts;
}

export default function CategoryCard({ category }: CategoryCardProps) {
  const providerCount = category._count?.providers ?? 0;
  const serviceCount = category._count?.services ?? 0;

  return (
    <Link
      href={`/categories/${category.slug}`}
      className="group relative flex flex-col justify-between overflow-hidden rounded-3xl border border-border/50 bg-white p-6 transition-all duration-300 hover:-translate-y-1.5 hover:border-accent/40 hover:shadow-xl dark:border-zinc-800 dark:bg-zinc-900"
    >
      {/* Top Ambient Accent */}
      <div className="absolute inset-x-0 top-0 h-1 bg-gradient-to-r from-transparent via-accent/40 to-transparent opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      <div>
        {/* Card Header Tag & Arrow */}
        <div className="flex items-center justify-between gap-3">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-accent/10 px-3 py-1 text-xs font-semibold tracking-wide text-accent dark:bg-accent/20">
            <span className="h-1.5 w-1.5 rounded-full bg-accent" />
           {category.name}
          </span>

          <div className="flex h-9 w-9 items-center justify-center rounded-full bg-muted/10 text-foreground transition-all duration-300 group-hover:bg-accent group-hover:text-white dark:bg-zinc-800">
            <ArrowRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5" />
          </div>
        </div>

        {/* Title & Description */}
        <h3 className="mt-5 text-xl font-bold tracking-tight text-foreground transition-colors group-hover:text-accent">
          {category.name}
        </h3>

        <p className="mt-1 text-xs text-muted">
          Find verified specialists and book services in {category.name.toLowerCase()}.
        </p>
      </div>

      {/* Stats Footer */}
      <div className="mt-8 flex items-center justify-between border-t border-border/40 pt-4 dark:border-zinc-800/80">
        <div className="flex items-center gap-4">
          {/* Providers Count */}
          <div className="flex items-center gap-2">
            <Users className="size-4 text-muted" />
            <div>
              <span className="block text-sm font-bold text-foreground">
                {providerCount.toLocaleString()}
              </span>
              <span className="text-[10px] font-medium text-muted uppercase tracking-wider">
                {providerCount === 1 ? "Provider" : "Providers"}
              </span>
            </div>
          </div>

          <div className="h-6 w-px bg-border/60 dark:bg-zinc-800" />

          {/* Services Count */}
          <div className="flex items-center gap-2">
            <Layers className="size-4 text-muted" />
            <div>
              <span className="block text-sm font-bold text-foreground">
                {serviceCount.toLocaleString()}
              </span>
              <span className="text-[10px] font-medium text-muted uppercase tracking-wider">
                {serviceCount === 1 ? "Service" : "Services"}
              </span>
            </div>
          </div>
        </div>

        <span className="text-xs font-semibold text-accent group-hover:underline">
          Browse
        </span>
      </div>
    </Link>
  );
}
