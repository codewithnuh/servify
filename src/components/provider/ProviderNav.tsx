"use client";

import Link from "next/link";

interface ProviderNavProps {
  providerName: string;
  categoryName: string;
}

export default function ProviderNav({
  providerName,
  categoryName,
}: ProviderNavProps) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/60 bg-background/95 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <div className="flex items-center gap-3">
          <Link
            href="/search"
            className="flex h-9 w-9 items-center justify-center rounded-xl border border-border text-muted transition-colors hover:border-accent/30 hover:text-accent"
            aria-label="Back to search"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
          </Link>

          <Link href="/" className="flex items-center gap-2">
            <div className="flex h-7 w-7 items-center justify-center rounded-lg bg-accent text-white">
              <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M21 21l-5.197-5.197m0 0A7.5 7.5 0 105.196 5.196a7.5 7.5 0 0010.607 10.607z" />
              </svg>
            </div>
            <span className="hidden text-base font-bold tracking-tight text-foreground sm:block">
              Servify
            </span>
          </Link>
        </div>

        <div className="flex min-w-0 items-center gap-2 text-sm">
          <span className="truncate font-medium text-foreground">
            {providerName}
          </span>
          <span className="hidden text-muted sm:inline">·</span>
          <span className="hidden truncate text-muted sm:inline">
            {categoryName}
          </span>
        </div>
      </div>
    </header>
  );
}
