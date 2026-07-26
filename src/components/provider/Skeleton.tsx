export function ProviderSkeleton() {
  return (
    <div className="min-h-screen animate-pulse bg-accent/[0.02]">
      {/* Nav skeleton */}
      <div className="border-b border-border/60 bg-white">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-4 px-4 sm:px-6 lg:px-8">
          <div className="h-9 w-9 rounded-xl bg-default" />
          <div className="h-7 w-24 rounded-lg bg-default" />
          <div className="ml-auto flex gap-2">
            <div className="h-9 w-9 rounded-xl bg-default" />
            <div className="h-9 w-9 rounded-xl bg-default" />
            <div className="h-9 w-9 rounded-xl bg-default" />
          </div>
        </div>
      </div>

      {/* Hero skeleton */}
      <div className="h-56 bg-default sm:h-72 lg:h-96" />

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-10 rounded-2xl border border-border/60 bg-white p-5 shadow-sm sm:p-7 lg:-mt-16">
          <div className="space-y-4">
            <div className="flex gap-2">
              <div className="h-6 w-20 rounded-full bg-default" />
              <div className="h-6 w-16 rounded-full bg-default" />
            </div>
            <div className="h-8 w-72 rounded bg-default" />
            <div className="h-4 w-48 rounded bg-default" />
            <div className="h-4 w-96 rounded bg-default" />
            <div className="flex gap-6">
              <div className="h-4 w-32 rounded bg-default" />
              <div className="h-4 w-40 rounded bg-default" />
              <div className="h-4 w-28 rounded bg-default" />
            </div>
          </div>
        </div>

        {/* Content columns skeleton */}
        <div className="mt-8 flex gap-8">
          <div className="flex-1 space-y-6">
            {Array.from({ length: 4 }).map((_, i) => (
              <div key={i} className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
                <div className="h-6 w-32 rounded bg-default" />
                <div className="mt-4 space-y-3">
                  <div className="h-4 w-full rounded bg-default" />
                  <div className="h-4 w-3/4 rounded bg-default" />
                  <div className="h-4 w-1/2 rounded bg-default" />
                </div>
              </div>
            ))}
          </div>
          <div className="hidden w-80 shrink-0 lg:block">
            <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-6">
              <div className="space-y-4">
                <div className="h-6 w-32 rounded bg-default" />
                <div className="h-8 w-24 rounded bg-default" />
                <div className="h-24 w-full rounded-xl bg-default" />
                <div className="h-10 w-full rounded-xl bg-default" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
