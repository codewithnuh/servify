import Link from "next/link";
import type { RelatedProvider } from "./types";
import { formatPrice } from "@/lib/format";
import ProviderImage from "@/components/ui/ProviderImage";
import StarRating from "@/components/ui/StarRating";

export default function RelatedProviders({
  providers,
}: {
  providers: RelatedProvider[];
}) {
  if (providers.length === 0) return null;

  return (
    <section className="scroll-mt-24" id="related">
      <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
        <h2 className="text-lg font-semibold text-foreground">
          Similar professionals
        </h2>
        <p className="mt-1 text-sm text-muted">
          Other trusted pros you might like.
        </p>

        <div className="mt-4 grid gap-4 sm:grid-cols-2">
          {providers.map((provider) => (
            <Link
              key={provider.id}
              href={`/provider/${provider.slug}`}
              className="group flex gap-3.5 rounded-xl border border-border/60 p-3 transition-all hover:-translate-y-0.5 hover:border-accent/30 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-accent"
            >
              <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl">
                <ProviderImage
                  src={provider.image}
                  alt={provider.businessName}
                  fill
                  sizes="80px"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
              </div>
              <div className="min-w-0 flex-1">
                <h3 className="truncate text-sm font-semibold text-foreground">
                  {provider.businessName}
                </h3>
                <p className="text-xs text-muted">{provider.category.name}</p>
                <div className="mt-1.5 flex items-center gap-1.5">
                  <StarRating rating={provider.rating} size="sm" />
                  <span className="text-xs font-medium tabular-nums text-foreground">
                    {provider.rating.toFixed(1)}
                  </span>
                  <span className="text-xs tabular-nums text-muted">
                    ({provider.reviewCount.toLocaleString()})
                  </span>
                </div>
                <p className="mt-1 text-xs font-semibold tabular-nums text-foreground">
                  {formatPrice(provider.price)}
                </p>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
