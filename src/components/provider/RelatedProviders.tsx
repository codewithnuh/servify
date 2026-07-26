import Image from "next/image";
import Link from "next/link";
import type { RelatedProvider } from "./types";

interface RelatedProvidersProps {
  providers: RelatedProvider[];
}

export default function RelatedProviders({
  providers,
}: RelatedProvidersProps) {
  if (providers.length === 0) return null;

  return (
    <section>
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">
          Related Professionals
        </h2>
        <p className="mt-1 text-sm text-muted">
          You might also be interested in these top-rated pros.
        </p>

        <div className="mt-5 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {providers.map((provider) => (
            <Link
              key={provider.id}
              href={`/provider/${provider.slug}`}
              className="group relative overflow-hidden rounded-xl border border-border/60 transition-all hover:-translate-y-0.5 hover:border-accent/20 hover:shadow-md"
            >
              <div className="relative h-36 overflow-hidden">
                <Image
                  src={provider.image}
                  alt={provider.businessName}
                  fill
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                />
                {provider.featured && (
                  <span className="absolute left-3 top-3 rounded-full bg-accent px-2.5 py-0.5 text-[11px] font-semibold text-white shadow-sm">
                    Featured
                  </span>
                )}
              </div>
              <div className="p-4">
                <div className="flex items-center gap-1.5">
                  <h3 className="truncate text-sm font-semibold text-foreground">
                    {provider.businessName}
                  </h3>
                  {provider.verified && (
                    <svg
                      className="h-3.5 w-3.5 shrink-0 text-accent"
                      viewBox="0 0 20 20"
                      fill="currentColor"
                    >
                      <path
                        fillRule="evenodd"
                        d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.857-9.809a.75.75 0 00-1.214-.882l-3.483 4.79-1.88-1.88a.75.75 0 10-1.06 1.061l2.5 2.5a.75.75 0 001.137-.089l4-5.5z"
                        clipRule="evenodd"
                      />
                    </svg>
                  )}
                </div>
                <p className="text-xs text-muted">{provider.category}</p>
                <div className="mt-2 flex items-center justify-between">
                  <div className="flex items-center gap-1 text-xs">
                    <svg
                      className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400"
                      viewBox="0 0 20 20"
                    >
                      <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                    </svg>
                    <span className="font-medium text-foreground">
                      {provider.rating}
                    </span>
                    <span className="text-muted">
                      ({provider.reviewCount})
                    </span>
                  </div>
                  <span className="text-sm font-bold text-foreground">
                    {provider.priceLabel}
                  </span>
                </div>
                <p className="mt-1 text-xs text-muted">{provider.location}</p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
