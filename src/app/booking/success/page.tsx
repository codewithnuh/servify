import type { Metadata } from "next";
import Link from "next/link";
import { db } from "@/server/db";
import { formatPrice, formatDate } from "@/lib/format";

export const metadata: Metadata = {
  title: "Booking confirmed | Servify",
  description: "Your booking request has been sent.",
};

interface SuccessPageProps {
  searchParams: Promise<{ id?: string }>;
}

export default async function BookingSuccessPage({ searchParams }: SuccessPageProps) {
  const { id } = await searchParams;

  const booking = id
    ? await db.booking.findUnique({
        where: { id },
        include: { provider: { include: { category: true } } },
      })
    : null;

  return (
    <div className="flex min-h-[70vh] items-center justify-center bg-background px-4 py-16">
      <div className="w-full max-w-lg text-center">
        {booking ? (
          <>
            {/* Success icon */}
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-success/10">
              <svg className="h-8 w-8 text-success" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12.75l6 6 9-13.5" />
              </svg>
            </div>

            <h1 className="mt-5 text-2xl font-bold text-foreground sm:text-3xl">
              Booking request sent!
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              Thanks, {booking.userName}. {booking.provider.businessName} has
              been notified and will contact you on{" "}
              <span className="font-medium text-foreground">{booking.userPhone}</span>{" "}
              to confirm the details.
            </p>

            {/* Summary card */}
            <div className="mt-8 rounded-2xl border border-border/60 bg-white p-5 text-left">
              <h2 className="text-sm font-semibold text-foreground">Booking summary</h2>
              <dl className="mt-4 space-y-3 text-sm">
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Professional</dt>
                  <dd className="font-medium text-foreground">
                    {booking.provider.businessName}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Service</dt>
                  <dd className="font-medium text-foreground">
                    {booking.serviceName ?? "General service"}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">When</dt>
                  <dd className="font-medium text-foreground">
                    {formatDate(booking.scheduledAt)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Estimated price</dt>
                  <dd className="font-medium tabular-nums text-foreground">
                    {formatPrice(booking.price)}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Address</dt>
                  <dd className="max-w-60 text-right font-medium text-foreground">
                    {booking.address}
                  </dd>
                </div>
                <div className="flex justify-between gap-4">
                  <dt className="text-muted">Status</dt>
                  <dd>
                    <span className="inline-flex items-center gap-1.5 rounded-full bg-warning/10 px-2.5 py-0.5 text-xs font-semibold capitalize text-warning">
                      <span className="h-1.5 w-1.5 rounded-full bg-warning" aria-hidden="true" />
                      {booking.status.replace("_", " ")}
                    </span>
                  </dd>
                </div>
              </dl>
            </div>

            <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
              <Link
                href={`/provider/${booking.provider.slug}`}
                className="inline-flex items-center justify-center rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.96]"
              >
                View professional
              </Link>
              <Link
                href="/search"
                className="inline-flex items-center justify-center rounded-xl border border-border px-6 py-2.5 text-sm font-semibold text-foreground transition-colors hover:border-accent/30 hover:text-accent"
              >
                Browse more pros
              </Link>
            </div>
          </>
        ) : (
          <>
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-muted/10">
              <svg className="h-8 w-8 text-muted" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={1.5} aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
              </svg>
            </div>
            <h1 className="mt-5 text-2xl font-bold text-foreground">
              Booking not found
            </h1>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted">
              We couldn&apos;t find that booking. It may have expired or the
              link is incorrect.
            </p>
            <Link
              href="/search"
              className="mt-8 inline-flex items-center justify-center rounded-xl bg-accent px-6 py-2.5 text-sm font-semibold text-white transition-all hover:bg-accent/90 hover:shadow-md active:scale-[0.96]"
            >
              Browse professionals
            </Link>
          </>
        )}
      </div>
    </div>
  );
}
