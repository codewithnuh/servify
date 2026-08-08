import Link from "next/link";
import { Search, Home, Wrench } from "lucide-react";

export default function NotFound() {
  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-20">
      <div className="w-full max-w-lg text-center">
        {/* Illustration */}
        <div className="relative mx-auto flex h-28 w-28 items-center justify-center">
          <div className="absolute inset-0 rounded-3xl bg-accent/10" />
          <div className="absolute -inset-3 rounded-[2rem] border border-dashed border-accent/20" />
          <span className="text-6xl font-black tracking-tight text-accent">
            404
          </span>
        </div>

        <h1 className="mt-8 text-3xl font-bold tracking-tight text-foreground">
          This page took a day off
        </h1>
        <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted sm:text-base">
          We couldn&apos;t find the page you were looking for. It may have been
          moved, renamed, or never existed in the first place.
        </p>

        {/* Quick links */}
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-accent px-6 py-3 text-sm font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.96]"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            Back to Home
          </Link>
          <Link
            href="/search"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-border bg-white px-6 py-3 text-sm font-semibold text-foreground transition-colors hover:border-accent/30 hover:text-accent"
          >
            <Search className="h-4 w-4" aria-hidden="true" />
            Find a professional
          </Link>
        </div>

        {/* Popular categories */}
        <div className="mt-10">
          <p className="text-xs font-semibold uppercase tracking-widest text-muted">
            Popular services
          </p>
          <div className="mt-3 flex flex-wrap items-center justify-center gap-2">
            {[
              { name: "Plumbing", href: "/categories/plumber" },
              { name: "Electrical", href: "/categories/electrician" },
              { name: "Cleaning", href: "/categories/cleaner" },
              { name: "Painting", href: "/categories/painter" },
            ].map((cat) => (
              <Link
                key={cat.href}
                href={cat.href}
                className="inline-flex items-center gap-1.5 rounded-full border border-border bg-white px-4 py-1.5 text-xs font-medium text-muted transition-colors hover:border-accent/30 hover:text-accent"
              >
                <Wrench className="h-3 w-3" aria-hidden="true" />
                {cat.name}
              </Link>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
