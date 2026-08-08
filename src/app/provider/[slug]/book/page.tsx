import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getProviderBySlug } from "@/app/actions/providers";
import { getSessionUser } from "@/lib/auth/session";
import { formatPrice, pricingTypeLabel } from "@/lib/format";
import BookingForm from "@/components/booking/BookingForm";
import ProviderImage from "@/components/ui/ProviderImage";
import StarRating from "@/components/ui/StarRating";

interface BookPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: BookPageProps): Promise<Metadata> {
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
  const session = await getSessionUser();

  return (
    <div className="bg-background min-h-screen pb-16">
      {/* Header */}
      <header className="border-border/60 bg-background/95 border-b">
        <div className="mx-auto flex h-16 max-w-4xl items-center justify-between px-4 sm:px-6">
          <Link
            href={`/provider/${provider.slug}`}
            className="text-muted hover:text-accent inline-flex items-center gap-1.5 text-sm font-medium transition-colors"
          >
            <svg
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={2}
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M10.5 19.5L3 12m0 0l7.5-7.5M3 12h18"
              />
            </svg>
            Back to profile
          </Link>
          <Link href="/" className="flex items-center gap-2">
            <span className="text-foreground text-base font-bold tracking-tight">
              Servify
            </span>
          </Link>
        </div>
      </header>

      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6">
        <h1 className="text-foreground text-2xl font-bold sm:text-3xl">
          Request a booking
        </h1>
        <p className="text-muted mt-1 text-sm">
          Fill in your details and {provider.businessName} will confirm shortly.
        </p>

        <div className="mt-6 grid gap-6 lg:grid-cols-5">
          {/* Provider summary */}
          <aside className="lg:col-span-2">
            <div className="border-border/60 rounded-2xl border bg-white p-5">
              <div className="relative h-36 w-full overflow-hidden rounded-xl">
                <ProviderImage
                  src={provider.image}
                  alt={provider.businessName}
                  fill
                  sizes="(max-width: 1024px) 100vw, 300px"
                  className="object-cover"
                />
              </div>
              <h2 className="text-foreground mt-4 text-base font-semibold">
                {provider.businessName}
              </h2>
              <p className="text-muted text-sm">
                {provider.category.name} · {provider.area.name},{" "}
                {provider.area.city.name}
              </p>
              <div className="mt-2 flex items-center gap-1.5">
                <StarRating rating={provider.rating} size="sm" />
                <span className="text-foreground text-sm font-medium tabular-nums">
                  {provider.rating.toFixed(1)}
                </span>
                <span className="text-muted text-xs tabular-nums">
                  ({provider.reviewCount.toLocaleString()} reviews)
                </span>
              </div>

              <div className="bg-accent/[0.04] mt-4 rounded-xl p-4">
                <span className="text-muted text-xs">Estimated price</span>
                <p className="text-foreground text-xl font-bold tabular-nums">
                  {formatPrice(provider.price)}
                </p>
                <p className="text-muted text-xs">
                  {pricingTypeLabel(provider.pricingType)}
                </p>
              </div>
            </div>
          </aside>

          {/* Form */}
          <div className="lg:col-span-3">
            <div className="border-border/60 rounded-2xl border bg-white p-5 sm:p-7">
              <h2 className="text-foreground text-lg font-semibold">
                Booking details
              </h2>
              <div className="mt-4">
                <BookingForm
                  providerId={provider.id}
                  price={provider.price}
                  serviceNames={serviceNames}
                  initialName={session?.name}
                />
                {!session && (
                  <p className="text-muted mt-4 text-xs leading-relaxed">
                    Tip:{" "}
                    <Link
                      href={`/login?next=${encodeURIComponent(
                        `/provider/${provider.slug}/book`,
                      )}`}
                      className="text-accent hover:text-accent/80 font-semibold transition-colors"
                    >
                      Log in
                    </Link>{" "}
                    before booking to track this request in your account page.
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
