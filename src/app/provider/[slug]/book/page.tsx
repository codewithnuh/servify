import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProviderBySlug } from "@/app/actions/providers";
import { formatPrice, pricingTypeLabel } from "@/lib/format";
import BookingForm from "@/components/booking/BookingForm";
import ProviderImage from "@/components/ui/ProviderImage";
import StarRating from "@/components/ui/StarRating";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: BookPageProps): Promise<Metadata> {
  const { slug } = await params;
  const provider = await getProviderBySlug(slug);
  return {
    title: provider
      ? `Book ${provider.businessName} | Servify`
      : "Book a professional | Servify",
  };
}

export default async function BookPage({ params }: BookPageProps) {
  const { slug } = await params;
  const provider = await getProviderBySlug(slug);

  if (!provider) {
    notFound();
  }

  const serviceNames = provider.services.map((ps) => ps.service.name);

  return (
    <div className="min-h-screen bg-background pb-16">
      {/* Header */}
      <header className="border-b border-border/60 bg-background/95">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/provider/${provider.slug}`}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-muted transition-colors hover:text-accent"
          >
            <svg className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18" />
            </svg>
            Back to profile
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-base font-bold tracking-tight text-foreground">Servify</span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h1 className="text-2xl font-bold text-foreground sm:text-3xl">
          Request a booking
        </h1>
        <p className="mt-1 text-sm text-muted">
          Fill in your details and {provider.businessName} will confirm shortly.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          {/* Provider summary */}
          <aside className="lg:col-span-2">
            <div className="rounded-2xl border border-border/60 bg-white p-5">
              <div className="relative h-36 w-full overflow-hidden rounded-xl">
                <ProviderImage
                  src={provider.image}
                  alt={provider.businessName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              <h2 className="mt-4 text-base font-semibold text-foreground">
                {provider.businessName}
              </h2>
              <p className="text-sm text-muted">
                {provider.category.name} · {provider.area.name}, {provider.area.city.name}
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <StarRating rating={provider.rating} size="sm" />
                <span className="text-sm font-medium tabular-nums text-foreground">
                  {provider.rating.toFixed(1)}
                </span>
                <span className="text-xs tabular-nums text-muted">
                  ({provider.reviewCount.toLocaleString()} reviews)
                </span>
              </div>

              <div className="mt-4 rounded-xl bg-accent/[0.04] p-4">
                <span className="text-xs text-muted">Estimated price</span>
                <p className="text-xl font-bold tabular-nums text-foreground">
                  {formatPrice(provider.price)}
                </p>
                <p className="text-xs text-muted">{pricingTypeLabel(provider.pricingType)}</p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="rounded-2xl border border-border/60 bg-white p-5 sm:p-7">
              <h2 className="text-lg font-semibold text-foreground">Booking details</h2>
              <div className="mt-4">
                <BookingForm
                  providerId={provider.id}
                  price={provider.price}
                  serviceNames={serviceNames}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
