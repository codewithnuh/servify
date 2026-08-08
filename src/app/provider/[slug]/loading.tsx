export default function ProviderLoading() {
  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Nav skeleton */}
      <div className="border-b border-border/60">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6 lg:px-8">
          <div className="h-9 w-9 animate-pulse rounded-xl bg-default" />
          <div className="h-5 w-44 animate-pulse rounded bg-default" />
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="h-56 animate-pulse bg-default sm:h-72 lg:h-80" />
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-14 rounded-2xl border border-border/60 bg-white p-7 shadow-sm lg:-mt-16">
          <div className="h-8 w-3/4 animate-pulse rounded bg-default" />
          <div className="mt-3 h-4 w-1/2 animate-pulse rounded bg-default" />
          <div className="mt-6 flex gap-4">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="h-4 w-28 animate-pulse rounded bg-default" />
            ))}
          </div>
        </div>
      </div>

      {/* Content skeleton */}
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="flex items-start gap-8">
          <div className="min-w-0 flex-1 space-y-6">
            {Array.from({ length: 3 }).map((_, i) => (
              <div key={i} className="h-48 animate-pulse rounded-2xl border border-border/60 bg-white" />
            ))}
          </div>
          <div className="hidden w-80 shrink-0 lg:block">
            <div className="sticky top-24 h-96 animate-pulse rounded-2xl border border-border/60 bg-white" />
          </div>
        </div>
      </div>
    </div>
  );
}
