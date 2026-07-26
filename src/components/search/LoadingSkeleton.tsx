export function ProviderCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-border/60 bg-white">
      <div className="flex flex-col sm:flex-row">
        <div className="h-48 w-full shrink-0 rounded-t-2xl bg-default sm:h-auto sm:w-52 sm:rounded-l-2xl sm:rounded-tr-none" />
        <div className="flex flex-1 flex-col gap-3 p-4 sm:p-5">
          <div className="flex items-start justify-between">
            <div className="space-y-2">
              <div className="h-5 w-44 rounded bg-default" />
              <div className="h-4 w-24 rounded bg-default" />
            </div>
            <div className="space-y-1.5 text-right">
              <div className="ml-auto h-6 w-16 rounded bg-default" />
              <div className="ml-auto h-3 w-10 rounded bg-default" />
            </div>
          </div>
          <div className="flex items-center gap-2">
            <div className="flex gap-0.5">
              {Array.from({ length: 5 }).map((_, i) => (
                <div key={i} className="h-3.5 w-3.5 rounded bg-default" />
              ))}
            </div>
            <div className="h-4 w-24 rounded bg-default" />
          </div>
          <div className="flex gap-4">
            <div className="h-3.5 w-20 rounded bg-default" />
            <div className="h-3.5 w-32 rounded bg-default" />
            <div className="h-3.5 w-20 rounded bg-default" />
          </div>
          <div className="flex gap-1.5">
            <div className="h-5 w-20 rounded-full bg-default" />
            <div className="h-5 w-24 rounded-full bg-default" />
            <div className="h-5 w-16 rounded-full bg-default" />
          </div>
          <div className="mt-auto flex items-center justify-between pt-1">
            <div className="h-4 w-16 rounded bg-default" />
            <div className="flex gap-1.5">
              <div className="h-8 w-16 rounded-lg bg-default" />
              <div className="h-8 w-20 rounded-lg bg-default" />
              <div className="h-8 w-28 rounded-lg bg-default" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function FilterSkeleton() {
  return (
    <div className="space-y-5 animate-pulse">
      {Array.from({ length: 5 }).map((_, i) => (
        <div key={i} className="border-b border-border/50 pb-4">
          <div className="mb-3 h-3.5 w-24 rounded bg-default" />
          <div className="space-y-2">
            {Array.from({ length: 4 }).map((_, j) => (
              <div key={j} className="h-8 w-full rounded-lg bg-default" />
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}

export function ResultsHeaderSkeleton() {
  return (
    <div className="mb-6 flex animate-pulse items-center justify-between">
      <div className="h-5 w-64 rounded bg-default" />
      <div className="h-9 w-36 rounded-xl bg-default" />
    </div>
  );
}
