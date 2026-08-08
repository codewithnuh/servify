export default function SearchLoading() {
  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header skeleton */}
      <div className="border-b border-border/60 bg-background/95">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <div className="h-8 w-32 animate-pulse rounded-lg bg-default" />
          <div className="h-10 flex-1 animate-pulse rounded-xl bg-default" />
          <div className="hidden h-10 w-36 animate-pulse rounded-xl bg-default md:block" />
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-start gap-8">
          <aside className="hidden w-72 shrink-0 lg:block">
            <div className="space-y-5">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="space-y-2">
                  <div className="h-3.5 w-24 animate-pulse rounded bg-default" />
                  {Array.from({ length: 4 }).map((_, j) => (
                    <div key={j} className="h-8 w-full animate-pulse rounded-lg bg-default" />
                  ))}
                </div>
              ))}
            </div>
          </aside>

          <div className="min-w-0 flex-1 space-y-4">
            <div className="h-5 w-64 animate-pulse rounded bg-default" />
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-44 animate-pulse rounded-2xl border border-border/60 bg-white" />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
